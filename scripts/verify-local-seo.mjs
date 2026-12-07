import assert from "node:assert/strict";

const base = process.env.SEO_BASE_URL || "http://localhost:3000";
const read = async (path) => {
  const response = await fetch(base + path);
  assert.equal(response.status, 200, path);
  return response.text();
};
const schemas = (html) =>
  [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap(
    (match) => JSON.parse(match[1])["@graph"] || [],
  );
const bodyText = (html) =>
  html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "")
    .replace(/<[^>]*>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&#x27;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, " ");
const home = await read("/");
const sitemap = await read("/sitemap.xml");
const paths = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(
  (match) => new URL(match[1]).pathname,
);
const areaPaths = paths.filter((path) => path.startsWith("/catering-in/"));
assert(areaPaths.length >= 16, "Every published area has a sitemap entry");
assert(areaPaths.includes("/catering-in/kalyan-nagar"), "Kalyan Nagar has its own landing page");
assert(home.includes('href="/best-catering-services-in-bangalore"'));
assert(paths.includes("/catering-areas"));
assert(paths.includes("/best-catering-services-in-bangalore"));
for (const path of [
  "/",
  "/contact",
  "/about",
  "/nikah",
  "/walima",
  "/aqiqah",
  "/corporate-events",
  "/best-catering-services-in-bangalore",
  "/catering-areas",
  ...areaPaths,
]) {
  const html = path === "/" ? home : await read(path);
  const graph = schemas(html);
  const business = graph.find((node) => node["@type"] === "FoodEstablishment");
  assert(business, `${path}: recognized local-business markup`);
  assert.equal(
    business.address.streetAddress,
    "575, 8th Main Rd, HBR Layout 5th Block, HRBR Layout, Nagavara",
  );
  assert.equal(business.address.postalCode, "560043");
  assert.equal(business["@id"], "https://www.majliseaala.com/#business");
  assert(!html.includes("Shampura"), `${path}: no outdated address`);
  assert.equal([...html.matchAll(/<h1\b/g)].length, 1, `${path}: one H1`);
  if (path === "/best-catering-services-in-bangalore" || path.startsWith("/catering-in/")) {
    const renderedHtml = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "");
    const chapters = ["your-event", "choose-package", "venue-and-quote", "booking"];
    let previous = -1;
    for (const id of chapters) {
      const position = renderedHtml.indexOf(`id="${id}"`);
      assert(position > previous, `${path}: ${id} follows the preceding chapter`);
      assert(renderedHtml.includes(`href="#${id}"`), `${path}: ${id} has jump navigation`);
      previous = position;
    }
  }
  if (path.startsWith("/catering-in/")) {
    assert(home.includes(`href="${path}"`), `${path}: homepage has a crawlable area link`);
    assert(graph.some((node) => node["@type"] === "Service"));
    assert(graph.some((node) => node["@type"] === "BreadcrumbList"));
    const faq = graph.find((node) => node["@type"] === "FAQPage");
    assert(faq && faq.mainEntity.length > 0, `${path}: FAQs in markup`);
    const visibleText = bodyText(html);
    for (const item of faq.mainEntity) {
      assert(visibleText.includes(item.name), `${path}: FAQ question visible`);
      assert(visibleText.includes(item.acceptedAnswer.text), `${path}: FAQ answer in HTML`);
    }
    assert(visibleText.split(/\s+/).length > 450, `${path}: substantive page content`);
  }
}
assert.equal((await fetch(base + "/catering-in/not-a-real-area")).status, 404);
console.log(
  `PASS: ${areaPaths.length} area pages, address consistency, visible FAQ markup, city guide, discovery links and invalid-area 404.`,
);
