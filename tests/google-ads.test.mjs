import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import vm from "node:vm";
import ts from "typescript";

function load(file, globals = {}) {
  const exports = {};
  const source = ts.transpileModule(readFileSync(new URL(file, import.meta.url), "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX },
  }).outputText;
  vm.runInNewContext(source, { exports, ...globals });
  return exports;
}

test("lead conversion uses the supplied action and fixed INR value, without customer data", () => {
  const calls = [];
  const { reportLeadConversion } = load("../src/lib/google-ads.ts", {
    window: { gtag: (...args) => calls.push(args) },
  });
  assert.equal(reportLeadConversion("MA-TEST-001"), true);
  const [command, event, payload] = calls[0];
  assert.equal(command, "event");
  assert.equal(event, "conversion");
  assert.deepEqual(JSON.parse(JSON.stringify(payload)), {
    send_to: "AW-18430311742/nmQeCPLzmMcdEL76oNRE",
    value: 1,
    currency: "INR",
    transaction_id: "MA-TEST-001",
  });
  assert.equal(reportLeadConversion("MA-TEST-001"), false);
  assert.equal(reportLeadConversion("MA-TEST-002"), true);
  assert.equal(calls.length, 2);
});

test("slow tags preserve the queue; absent browser, empty references and blocked tags are safe", () => {
  const browser = { dataLayer: [{ event: "existing" }] };
  const { reportLeadConversion } = load("../src/lib/google-ads.ts", { window: browser });
  assert.equal(reportLeadConversion(" "), false);
  assert.equal(reportLeadConversion("MA-QUEUED"), true);
  assert.equal(browser.dataLayer[0].event, "existing");
  assert.equal(browser.dataLayer[1][2].transaction_id, "MA-QUEUED");
  const blocked = load("../src/lib/google-ads.ts", {
    window: {
      gtag: () => {
        throw Error("Blocked");
      },
    },
  });
  assert.equal(blocked.reportLeadConversion("MA-BLOCKED"), false);
  assert.equal(load("../src/lib/google-ads.ts").reportLeadConversion("MA-SSR"), false);
});

function bookingFlow(result) {
  const conversions = [],
    navigations = [];
  let stateIndex = 0;
  const jsx = (type, props) => ({ type, props });
  const generic = new Proxy({}, { get: (_, name) => String(name) });
  const { default: PlanFlow } = load("../src/routes/plan.tsx", {
    window: { localStorage: { setItem() {} } },
    require(name) {
      if (name === "react/jsx-runtime") return { jsx, jsxs: jsx };
      if (name === "react")
        return {
          useState: () => [[7, false, null, { id: "customer" }][stateIndex++], () => {}],
          useEffect() {},
        };
      if (name === "@/lib/plan-navigation") return { planSteps: () => [0, 1, 2, 7] };
      if (name === "@/lib/plan-store")
        return {
          usePlan: () => ({
            plan: {
              packageId: "package",
              guests: 100,
              occasion: "nikah",
              contact: { name: "Test Customer", phone: "9999999999" },
              venue: {},
            },
            packages: [{ id: "package", name: "Test package" }],
            occasions: [],
            catalogLoading: false,
            recordBooking() {},
          }),
        };
      if (name === "@/lib/use-navigation-router")
        return { useRouter: () => ({ push: (url) => navigations.push(url) }) };
      if (name === "@/lib/data") return { packageTotalFor: () => 1000 };
      if (name === "@/lib/google-ads")
        return { reportLeadConversion: (ref) => conversions.push(ref) };
      if (name === "@/integrations/supabase/client")
        return { supabase: { rpc: async () => result, auth: { updateUser: async () => ({}) } } };
      return generic;
    },
  });
  const tree = PlanFlow();
  function find(node) {
    if (!node || typeof node !== "object") return;
    if (node.type === "Button" && node.props.full) return node;
    for (const child of [node.props?.children].flat(Infinity)) {
      const found = find(child);
      if (found) return found;
    }
  }
  return { button: find(tree), conversions, navigations };
}

test("form rendering and failed server submissions never report a lead", async () => {
  const flow = bookingFlow({ data: null, error: { message: "Rejected" } });
  assert.equal(flow.conversions.length, 0);
  flow.button.props.onClick();
  await new Promise((resolve) => setImmediate(resolve));
  assert.equal(flow.conversions.length, 0);
  assert.equal(flow.navigations.length, 0);
});

test("server-confirmed submissions report the booking reference and retain the confirmation redirect", async () => {
  const flow = bookingFlow({ data: [{ booking_reference: "MA-CONFIRMED" }], error: null });
  flow.button.props.onClick();
  await new Promise((resolve) => setImmediate(resolve));
  assert.deepEqual(flow.conversions, ["MA-CONFIRMED"]);
  assert.deepEqual(flow.navigations, ["/booking-confirmed?ref=MA-CONFIRMED"]);
});

function callTracker(browser = {}) {
  let fallback;
  const { reportCallConversion } = load("../src/lib/google-ads.ts", {
    window: browser,
    setTimeout: (callback, delay) => {
      assert.equal(delay, 800);
      fallback = callback;
      return 1;
    },
    clearTimeout() {},
  });
  return { reportCallConversion, fallback: () => fallback() };
}

test("call clicks use their own label and dial once after Google's callback", () => {
  let payload,
    dialed = 0;
  const tracker = callTracker({
    gtag: (command, event, data) => {
      assert.equal(command, "event");
      assert.equal(event, "conversion");
      payload = data;
    },
  });
  tracker.reportCallConversion(() => dialed++);
  assert.equal(payload.send_to, "AW-18430311742/NKv2CPXzmMcdEL76oNRE");
  assert.equal(payload.value, 1);
  assert.equal(payload.currency, "INR");
  assert.equal(payload.transaction_id, undefined);
  assert.equal(dialed, 0);
  payload.event_callback();
  payload.event_callback();
  tracker.fallback();
  assert.equal(dialed, 1);
});

test("slow or blocked Google tags cannot trap a call click", () => {
  let dialed = 0;
  const queued = callTracker();
  queued.reportCallConversion(() => dialed++);
  queued.fallback();
  assert.equal(dialed, 1);
  const blocked = callTracker({
    gtag() {
      throw Error("Blocked");
    },
  });
  blocked.reportCallConversion(() => dialed++);
  blocked.fallback();
  assert.equal(dialed, 2);
});

test("delegated call tracking covers nested icons and ignores unrelated, modified and cancelled clicks", () => {
  let listener,
    tracked = 0,
    prevented = 0;
  const dialed = [];
  class Element {
    constructor(anchor) {
      this.anchor = anchor;
    }
    closest() {
      return this.anchor;
    }
  }
  const anchor = { target: "", hasAttribute: () => false, getAttribute: () => "tel:+919886285028" };
  const { CallConversionTracking } = load("../src/components/CallConversionTracking.tsx", {
    Element,
    window: { location: { assign: (href) => dialed.push(href) } },
    document: {
      addEventListener: (_, handler) => {
        listener = handler;
      },
      removeEventListener() {},
    },
    require(name) {
      if (name === "react")
        return {
          useEffect: (effect) => {
            effect();
          },
        };
      if (name === "@/lib/business") return { business: { phone: "+919886285028" } };
      if (name === "@/lib/google-ads")
        return {
          reportCallConversion: (callback) => {
            tracked++;
            callback();
          },
        };
      throw Error(name);
    },
  });
  CallConversionTracking();
  const event = {
    button: 0,
    target: new Element(anchor),
    preventDefault() {
      prevented++;
    },
  };
  listener(event);
  assert.equal(tracked, 1);
  assert.equal(prevented, 1);
  assert.deepEqual(dialed, ["tel:+919886285028"]);
  listener({ ...event, ctrlKey: true });
  listener({ ...event, defaultPrevented: true });
  listener({ ...event, button: 1 });
  listener({ ...event, target: new Element(null) });
  listener({
    ...event,
    target: new Element({ ...anchor, getAttribute: () => "tel:+910000000000" }),
  });
  assert.equal(tracked, 1);
});
