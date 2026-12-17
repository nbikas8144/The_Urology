import assert from "node:assert/strict";

const base = new URL(process.argv[2] || "http://127.0.0.1:3000/");
const get = path => fetch(new URL(path, base), { redirect: "manual" });
const decode = value => value.replaceAll("&amp;", "&").replaceAll("&quot;", '"').replaceAll("&#x27;", "'").replaceAll("&lt;", "<").replaceAll("&gt;", ">");
const attr = (tag, name) => tag.match(new RegExp(`(?:^|\\s)${name}="([^"]*)"`))?.[1];
const elements = (html, name) => [...html.matchAll(new RegExp(`<${name}\\b[^>]*>`, "gi"))].map(match => match[0]);
const meta = (html, key) => elements(html, "meta").find(tag => attr(tag, "name") === key || attr(tag, "property") === key);

const sitemapResponse = await get("/sitemap.xml");
assert.equal(sitemapResponse.status, 200);
assert.match(sitemapResponse.headers.get("content-type"), /xml/);
const sitemap = await sitemapResponse.text();
const locations = Array.from(sitemap.matchAll(/<loc>(.*?)<\/loc>/g), match => decode(match[1]));
assert(locations.length > 40, "Expected the full set of service pages and blog guides");
const routes = new Map(locations.map(url => [new URL(url).pathname, url]));
assert.equal(routes.size, locations.length, "The sitemap contains duplicate paths");

const robotsResponse = await get("/robots.txt");
assert.equal(robotsResponse.status, 200);
const robots = await robotsResponse.text();
assert.match(robots, /User-Agent: \*/i);
assert(robots.includes("Sitemap: " + new URL("/sitemap.xml", locations[0]).href));

const pages = new Map();
const titles = new Set();
const descriptions = new Set();
const assets = new Set();

for (const [path, canonical] of routes) {
  const response = await get(path);
  assert.equal(response.status, 200, path);
  const html = await response.text();
  pages.set(path, html);
  assert.equal(elements(html, "h1").length, 1, path + " H1");
  assert.equal(elements(html, "main").length, 1, path + " landmark");
  assert.equal(elements(html, "html").map(tag => attr(tag, "lang"))[0], "en-IN", path + " language");
  const title = html.match(/<title>(.*?)<\/title>/)?.[1];
  assert(title && !titles.has(title), path + " unique title");
  titles.add(title);
  const description = attr(meta(html, "description") || "", "content");
  assert(description && !descriptions.has(description), path + " unique description");
  descriptions.add(description);
  const link = elements(html, "link").find(tag => attr(tag, "rel") === "canonical");
  assert.equal(decode(attr(link || "", "href") || ""), canonical, path + " canonical");
  for (const key of ["og:title", "og:description", "og:image", "og:url", "twitter:card", "twitter:title", "twitter:description", "twitter:image"]) {
    assert(attr(meta(html, key) || "", "content"), path + " " + key);
  }
  assert.equal(decode(attr(meta(html, "og:url"), "content")), canonical, path + " Open Graph URL");
  for (const key of ["og:image", "twitter:image"]) assets.add(new URL(decode(attr(meta(html, key), "content"))).pathname);
  const schema = Array.from(html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs), match => JSON.parse(match[1]));
  assert(schema.some(entry => entry["@graph"]?.some(node => node["@type"] === "WebSite")), path + " website schema");
  if (path !== "/") assert(schema.some(entry => entry["@type"] === "BreadcrumbList"), path + " breadcrumbs");
  for (const tag of elements(html, "img")) {
    assert.notEqual(attr(tag, "alt"), undefined, path + " image alt attribute");
    const src = attr(tag, "src");
    if (src?.startsWith("/")) assets.add(decode(src));
    for (const entry of (attr(tag, "srcSet") ?? attr(tag, "srcset") ?? "").split(",")) {
      const variant = entry.trim().split(/\s+/)[0];
      if (variant.startsWith("/reference-media/")) assets.add(decode(variant));
    }
  }
  for (const tag of elements(html, "source")) {
    for (const entry of (attr(tag, "srcSet") ?? attr(tag, "srcset") ?? "").split(",")) {
      const src = entry.trim().split(/\s+/)[0];
      if (src.startsWith("/")) assets.add(decode(src));
    }
  }
  for (const tag of elements(html, "link")) {
    const kind = attr(tag, "rel");
    if (kind === "icon" || kind === "dr-kishore-favicon") assets.add(decode(attr(tag, "href")));
  }
}

let internalLinks = 0;
for (const [path, html] of pages) {
  for (const href of new Set(elements(html, "a").map(tag => attr(tag, "href")).filter(Boolean))) {
    const url = new URL(decode(href), new URL(path, base));
    if (url.origin !== base.origin) continue;
    if (url.pathname.startsWith("/reference-media/")) {
      assets.add(url.pathname);
      continue;
    }
    const destination = pages.get(url.pathname);
    assert(destination, path + " links to missing page " + url.pathname);
    if (url.hash) {
      assert(destination.includes(`id="${decodeURIComponent(url.hash.slice(1))}"`), path + " links to missing anchor " + url);
    }
    internalLinks += 1;
  }
}

for (const path of assets) {
  const response = await fetch(new URL(path, base), { headers: { accept: "image/webp,image/*" } });
  assert.equal(response.status, 200, path);
  assert.match(response.headers.get("content-type"), /^image\//, path);
  await response.arrayBuffer();
}

const missing = await get("/nonexistent-test-page/");
assert.equal(missing.status, 404);
assert.match(await missing.text(), /<h1[^>]*>Page not found<\/h1>/);
for (const [from, to] of [
  ["/page/2/?et_blog", "/blogs/"],
  ["/blogs/category/blogs/", "/blogs/"],
  ["/robotic-kidney-cancer-surgery-in-bhubaneswar/", "/robotic-surgery/robotic-kidney-cancer-surgery-in-bhubaneswar/"],
]) {
  const response = await get(from);
  assert.equal(response.status, 308, from);
  assert.equal(new URL(response.headers.get("location"), base).pathname, to, from);
}
console.log(`PASS: ${pages.size} pages, ${internalLinks} internal links and anchors, ${assets.size} image responses, XML sitemap, robots.txt, metadata, schema, redirects and custom HTTP 404.`);
