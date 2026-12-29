import { Coffee, ImageDown } from "lucide-react";
import Link from "next/link";

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <header className="site-header">
        <Link className="wordmark" href="/" aria-label="Compress100 home">
          <span className="wordmark-icon"><ImageDown size={19} /></span>
          <strong>Compress100</strong>
        </Link>
        <nav aria-label="Image compression tools">
          <Link href="/">100KB</Link>
          <Link href="/compress-to-50kb">50KB</Link>
          <Link href="/compress-to-200kb">200KB</Link>
          <Link href="/gif-compressor">GIF</Link>
          <Link href="/image-resizer">Resize</Link>
          <Link href="/mcp">MCP</Link>
        </nav>
        <a className="source-link" href="https://buymeacoffee.com/jalsmidaw" target="_blank" rel="noreferrer"><Coffee size={16} /> Buy me a coffee</a>
      </header>
      {children}
      <footer className="site-footer">
        <div><strong>Compress100</strong><span>Private image compression in your browser.</span></div>
        <Link href="/mcp">MCP Server</Link>
        <p>Based on <a href="https://github.com/amiaoapp/PicLite">PicLite</a>. Licensed under <a href="https://www.gnu.org/licenses/gpl-3.0.html">GPL-3.0-or-later</a>. <a href="https://github.com/amiaoapp/PicLite">Source code</a>.</p>
      </footer>
    </>
  );
}
