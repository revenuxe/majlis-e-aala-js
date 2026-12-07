import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import test from "node:test";
import vm from "node:vm";
import ts from "typescript";

const runtimeRequire = createRequire(import.meta.url);
const modules = new Map();
function load(file) {
  if (modules.has(file.href)) return modules.get(file.href);
  const module = { exports: {} };
  modules.set(file.href, module.exports);
  const source = ts.transpileModule(readFileSync(file, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX },
  }).outputText;
  vm.runInNewContext(source, {
    module,
    exports: module.exports,
    process: { env: { NODE_ENV: "test", NEXT_PUBLIC_SITE_URL: "https://www.majliseaala.com" } },
    require(name) {
      return name.startsWith(".") ? load(new URL(`${name}.ts`, file)) : runtimeRequire(name);
    },
  });
  return module.exports;
}

const { cateringAreas, areaFAQs, areaPath } = load(
  new URL("../src/lib/catering-areas.ts", import.meta.url),
);
const { business } = load(new URL("../src/lib/business.ts", import.meta.url));
const { cateringPageSchema } = load(new URL("../src/lib/business-schema.ts", import.meta.url));
const { StructuredData } = load(new URL("../src/components/StructuredData.tsx", import.meta.url));

test("every service area has a unique URL and links to real area guides", () => {
  const slugs = new Set(cateringAreas.map((area) => area.slug));
  assert.equal(slugs.size, cateringAreas.length);
  assert.equal(new Set(cateringAreas.map((area) => area.planning)).size, cateringAreas.length);
  for (const area of cateringAreas) {
    assert.match(areaPath(area), /^\/catering-in\/[a-z]+(?:-[a-z]+)*$/);
    for (const slug of area.nearby) assert(slugs.has(slug), `${area.name} links to ${slug}`);
  }
});

test("all location schemas identify one real business address, with distinct service areas", () => {
  for (const area of cateringAreas) {
    const schema = cateringPageSchema({
      title: area.name,
      description: area.intro,
      path: areaPath(area),
      area: `${area.name}, Bengaluru`,
      service: "Catering",
      faqs: areaFAQs(area),
    });
    const graph = schema["@graph"];
    const provider = graph.find((node) => node["@type"] === "FoodEstablishment");
    const service = graph.find((node) => node["@type"] === "Service");
    assert.equal(provider.address.streetAddress, business.streetAddress);
    assert.equal(provider.address.postalCode, "560043");
    assert.equal(provider["@id"], "https://www.majliseaala.com/#business");
    assert.equal(service.provider["@id"], provider["@id"]);
    assert.equal(service.areaServed.name, `${area.name}, Bengaluru`);
    assert.equal(graph.filter((node) => node["@type"] === "FoodEstablishment").length, 1);
    assert(!("aggregateRating" in provider));
    assert(!("openingHoursSpecification" in provider));
  }
});

test("FAQ markup uses the exact questions and answers rendered on the area page", () => {
  const area = cateringAreas[0];
  const faqs = areaFAQs(area);
  const graph = cateringPageSchema({
    title: area.name,
    description: area.intro,
    path: areaPath(area),
    faqs,
  })["@graph"];
  const faq = graph.find((node) => node["@type"] === "FAQPage");
  for (const [index, [question, answer]] of faqs.entries()) {
    assert.equal(faq.mainEntity[index].name, question);
    assert.equal(faq.mainEntity[index].acceptedAnswer.text, answer);
  }
});

test("JSON-LD safely escapes script delimiters without changing the data", () => {
  const data = { description: "</script><script>alert('test')</script>" };
  const result = StructuredData({ data });
  const html = result.props.dangerouslySetInnerHTML.__html;
  assert(!html.includes("</script>"));
  assert.deepEqual(JSON.parse(html), data);
});
