"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

/**
 * Site 1-inspired one-click Copy Email pill with instant Copied ✓ feedback.
 */
export function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard permission denied
    }
  }

  return (
    <button
      type="button"
      onClick={() => void handleCopy()}
      aria-label={`Copy ${email}`}
      className="bento-btn-secondary inline-flex h-8 items-center gap-1.5 px-2.5 font-mono text-[11px] cursor-pointer"
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-accent" strokeWidth={1.75} aria-hidden="true" />
          <span className="text-accent">Copied</span>
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5 text-muted" strokeWidth={1.5} aria-hidden="true" />
          <span>Copy</span>
        </>
      )}
    </button>
  );
}
