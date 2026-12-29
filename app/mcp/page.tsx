import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import { MCP_REPO, SITE_URL, pagePath, productPages } from "../product-config";
import { SiteShell } from "../site-shell";
import { Snippet } from "./snippet";
import "./mcp.css";

const title = "Image Compression MCP Server \u2013 SquooshFit | Compress100";
const description = "Compress images to a specific file size with SquooshFit MCP. Open-source local image compression for AI agents. No uploads or API keys required.";
const url = `${SITE_URL}/mcp`;
const pkg = "squooshfit-mcp@1.0.0";
const license = `${MCP_REPO}/blob/dev/LICENSE`;

export const metadata: Metadata = {
  title: { absolute: title }, description, alternates: { canonical: url },
  openGraph: { title, description, url, type: "website", images: ["/og.png"] },
  twitter: { title, description, card: "summary_large_image", images: ["/og.png"] },
};

const faq = [
  ["What is an image compression MCP server?", "It gives AI assistants a tool for compressing images through the Model Context Protocol. SquooshFit runs as a local process and communicates over stdio."],
  ["How do I install SquooshFit MCP in Codex?", "With Node.js 22.12+ and npm installed, run the Codex command above once. Start a new session and ask Codex to use compress_image with an absolute file path."],
  ["Is SquooshFit MCP free and open source?", "Yes. SquooshFit is available under Apache 2.0. Your AI client may have its own fees."],
  ["Can I compress an image to exactly 100 KB?", "Set targetBytes to 100000 for a ceiling, not an exact size. If no quality setting fits, the server returns an error without writing a file. Raise the limit or specify maxWidth or maxHeight."],
  ["Can I compress multiple images at once?", "Ask your agent to call compress_image once per file. A single call accepts one absolute local input path, not a folder."],
  ["Does SquooshFit upload my images?", "No. Encoding is local. Your client receives paths and result statistics, so check its own privacy settings."],
  ["Why can't I set a target size for PNG?", "OxiPNG optimizes decoded pixels losslessly. Omit quality and targetBytes for PNG output, or choose WebP, JPEG or AVIF for a byte limit."],
  ["How is SquooshFit MCP different from Compress100?", "Compress100 runs in your browser without installation. SquooshFit lets your AI assistant work with local files and save new images directly in your project."],
];

const schema = [
  {
    "@context": "https://schema.org", "@type": "SoftwareApplication", name: "SquooshFit MCP", url, description, license,
    applicationCategory: "DeveloperApplication", operatingSystem: "Windows, macOS, Linux", softwareRequirements: "Node.js 22.12+ and npm",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  },
  { "@context": "https://schema.org", "@type": "SoftwareSourceCode", name: "SquooshFit MCP", codeRepository: MCP_REPO, programmingLanguage: "TypeScript", license },
  { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })) },
];

export default function McpPage() {
  return (
    <SiteShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <main className="product-main mcp-page">
        <div className="mcp-feature">
          <header className="tool-intro">
            <span className="section-label">SQUOOSHFIT MCP &middot; OPEN SOURCE</span>
            <h1>Image Compression MCP Server for AI Agents</h1>
            <p>Give your AI assistant a file size limit. SquooshFit compresses the image locally, measures the result and saves a new file. Your original stays untouched.</p>
            <div className="mcp-actions">
              <a href="#quick-start">Get started <ArrowDown size={16} /></a>
              <a href={MCP_REPO}>View on GitHub &#8599;</a>
            </div>
          </header>
          <figure className="mcp-terminal">
            <strong>REAL EXAMPLE / compress_image</strong>
            <p>&gt; Make this screenshot fit under 100 KB. Keep the dimensions and save it as WebP.</p>
            <a href={`${MCP_REPO}/blob/dev/src/shared/prerendered-app/Intro/imgs/demos/demo-device-screen.png`}>Original PNG &#8599;</a> &middot; 1,622,142 bytes
            <div className="mcp-size" />
            <a href={`${MCP_REPO}/blob/dev/mcp/examples/screen.webp`}>WebP &#8599;</a> &middot; 99,570 bytes
            <div className="mcp-size" style={{ width: "6.14%" }} />
            <figcaption><b>93.86% smaller</b>706 &times; 1442 px unchanged &middot; Quality 51</figcaption>
          </figure>
        </div>

        <section className="content-section" id="quick-start">
          <header><span className="section-label">QUICK START</span><h2>Connect your assistant</h2></header>
          <p>Use Node.js 22.12+ and npm. The first run downloads the <a href="https://www.npmjs.com/package/squooshfit-mcp">npm package</a> and dependencies. No API key is required.</p>
          <Snippet label="Codex" text={`codex mcp add squooshfit -- npx -y ${pkg}`} />
          <p>Run once, then start a new Codex session. Give your agent an absolute image path and ask it to use <code>compress_image</code>.</p>
          <Snippet label="Other stdio clients" text={`{
  "mcpServers": {
    "squooshfit": {
      "command": "npx",
      "args": ["-y", "${pkg}"]
    }
  }
}`} />
          <p>Merge the entry into your existing configuration. If Windows cannot launch <code>npx</code>, use <code>cmd</code> with args <code>{`["/c", "npx", "-y", "${pkg}"]`}</code>. A quiet terminal is normal while the server waits for a request.</p>
        </section>

        <section className="content-section">
          <header><span className="section-label">PROMPTS</span><h2>Try it on your own files</h2></header>
          <div className="mcp-prompts">
            <Snippet label="Website hero" text="Compress this hero image to under 200 KB, limit its width to 1600 pixels and save it as WebP." />
            <Snippet label="Blog screenshots" text="Convert each screenshot in this folder to WebP under 100 KB. Call compress_image once per file and save results in a new folder." />
            <Snippet label="Lossless PNG" text="Optimize this PNG losslessly and save it as a new file without modifying the original." />
          </div>
        </section>

        <section className="privacy-section">
          <div><span className="section-label">SUPPORTED FORMATS</span><h2>Choose a size limit or lossless PNG</h2></div>
          <div className="privacy-copy">
            <p><b>WebP, JPEG and AVIF:</b> set <code>targetBytes</code> to limit the encoded size. The server lowers quality without resizing unless you specify dimension limits.</p>
            <p><b>PNG:</b> lossless optimization only. JPEG output turns transparent areas white.</p>
            <p>Use still images in these four formats, up to 100 MiB and 40 million pixels each. Animated and multi-page files are not supported.</p>
          </div>
        </section>
        <section className="privacy-section">
          <div><span className="section-label">PRIVACY &amp; PERMISSIONS</span><h2>Local processing, local file access</h2></div>
          <div className="privacy-copy">
            <p>The MCP server has no upload or analytics step. Your assistant receives file paths and compression statistics.</p>
            <p>Use a trusted client. The server can read and create files wherever its operating system account has access. Choose a new output path: existing files are never overwritten.</p>
          </div>
        </section>
        <section className="faq-section">
          <header><span className="section-label">FAQ</span><h2>About SquooshFit MCP</h2></header>
          <div>{faq.map(([question, answer]) => <details key={question}><summary>{question}<span>+</span></summary><p>{answer}</p></details>)}</div>
        </section>
        <section className="related-section">
          <header><span className="section-label">RELATED TOOLS</span><h2>Prefer to work in your browser?</h2></header>
          <div className="related-links">
            {Object.values(productPages).map(page => (
              <Link href={pagePath(page)} key={page.slug}><strong>{page.heading}</strong><ArrowRight size={18} /></Link>
            ))}
          </div>
          <p>SquooshFit MCP is an <a href={license}>Apache 2.0</a> open-source project by Compress100. It is an independent fork of <a href="https://github.com/GoogleChromeLabs/squoosh">GoogleChromeLabs/Squoosh</a>, not an official Google product.</p>
        </section>
      </main>
    </SiteShell>
  );
}
