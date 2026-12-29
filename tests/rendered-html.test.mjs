import assert from "node:assert/strict";
import test from "node:test";

async function render(pathname = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);
  return worker.fetch(
    new Request(`http://localhost${pathname}`, { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("renders the Compress100 SEO product shell", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /<title>Compress Image to 100KB Online/);
  assert.match(html, /<h1>Compress Image to 100KB<\/h1>/);
  assert.match(html, /RELATED TOOLS[\s\S]*?href="\/mcp"[^>]*>Explore MCP Server[\s\S]*?>FAQ</);
  assert.match(html, /Compress an image to 100KB/);
  assert.match(html, /PRIVATE BY DESIGN/);
  assert.match(html, /WebApplication/);
  assert.match(html, /No upload/);
  assert.match(html, /GPL-3\.0-or-later/);
  assert.doesNotMatch(html, /codex-preview|Your site is taking shape/);
});

test("renders the MCP landing page without the web compressor", async () => {
  const response = await render("/mcp");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /<title>Image Compression MCP Server \u2013 SquooshFit \| Compress100<\/title>/);
  assert.match(html, /<h1>Image Compression MCP Server for AI Agents<\/h1>/);
  assert.match(html, /rel="canonical" href="https:\/\/compress100\.com\/mcp"/);
  assert.match(html, /codex mcp add squooshfit -- npx -y squooshfit-mcp@1\.0\.0/);
  const schema = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1]);
  assert.deepEqual(schema.map(item => item["@type"]), ["SoftwareApplication", "SoftwareSourceCode", "FAQPage"]);
  assert.doesNotMatch(html, /Drop images here/);
});

test("sitemap includes MCP alongside the five browser tools", async () => {
  const xml = await (await render("/sitemap.xml")).text();
  assert.equal(xml.match(/<loc>/g)?.length, 6);
  assert.match(xml, /<loc>https:\/\/compress100\.com\/mcp<\/loc>/);
});

for (const pathname of ["/gif-compressor", "/compress-to-50kb", "/compress-to-200kb", "/image-resizer"]) {
  test(`renders SEO route ${pathname}`, async () => {
    const response = await render(pathname);
    assert.equal(response.status, 200);
    const html = await response.text();
    assert.match(html, /<h1>/);
    assert.match(html, /href="\/mcp">MCP Server/);
    assert.doesNotMatch(html, /Explore MCP Server/);
    assert.match(html, /application\/ld\+json/);
    assert.match(html, new RegExp(pathname.slice(1).replaceAll("-", "\\-")));
  });
}
