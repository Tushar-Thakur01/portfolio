"use client";

import { useState } from "react";

/** Mailto link that also copies the email to clipboard so it works even without a default mail app. */
export function EmailBarLink({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  function handleClick() {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(email).catch(() => {});
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }

  return (
    <div className="ml-2 flex min-w-0 flex-1 items-center gap-2">
      <a
        href={`mailto:${email}`}
        aria-label="Email Tushar"
        onClick={handleClick}
        className="inline-flex min-h-[44px] min-w-0 items-center truncate font-mono text-xs text-accent underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        <span className="truncate">{email}</span>
      </a>
      {copied && (
        <span className="shrink-0 font-mono text-[11px] text-accent-2" aria-live="polite">
          copied
        </span>
      )}
    </div>
  );
}

