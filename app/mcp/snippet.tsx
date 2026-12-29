"use client";

import { useState } from "react";
import { Copy } from "lucide-react";

export function Snippet({ label, text }: { label: string; text: string }) {
  const [status, setStatus] = useState("Copy");

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("Copied");
    } catch {
      setStatus("Select and copy manually");
    }
    setTimeout(() => setStatus("Copy"), 3000);
  }

  return (
    <div className="mcp-snippet">
      <div><strong>{label}</strong>
        <button type="button" onClick={copy} aria-label={`Copy ${label}`}>
          <Copy size={14} /><span aria-live="polite">{status}</span>
        </button>
      </div>
      <pre><code>{text}</code></pre>
    </div>
  );
}
