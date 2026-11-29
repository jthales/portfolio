"use client";

import { useEffect, useState } from "react";
import { CheckIcon, CopyIcon } from "@/components/icons";

export function CopyEmailButton({ email }: { email: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    if (status === "idle") return;
    const timer = window.setTimeout(() => setStatus("idle"), 2000);
    return () => window.clearTimeout(timer);
  }, [status]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={copy}
        className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg border border-line-strong px-3 text-sm text-muted transition-colors hover:border-accent/60 hover:text-fg"
      >
        {status === "copied" ? (
          <CheckIcon className="h-4 w-4 text-accent" />
        ) : (
          <CopyIcon className="h-4 w-4" />
        )}
        <span>{status === "copied" ? "Copied" : "Copy"}</span> <span className="sr-only">email address</span>
      </button>
      <span role="status" aria-live="polite" className="sr-only">
        {status === "copied" ? "Email address copied to clipboard" : ""}
        {status === "failed" ? "Could not copy. Select the address to copy it manually." : ""}
      </span>
    </>
  );
}
