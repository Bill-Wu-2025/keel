import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { writeClipboard } from "./clipboard";

type CopyStatus = "idle" | "copying" | "copied" | "failed";

export function CopyButton({
  text,
  label = "Copy",
  tone = "copper",
}: {
  text: string;
  label?: string;
  tone?: "copper" | "ink";
}) {
  const [status, setStatus] = useState<CopyStatus>("idle");
  const attempt = useRef(0);
  const resetTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const empty = text.trim().length === 0;
  const face =
    tone === "copper"
      ? "bg-copper text-copper-ink hover:opacity-90"
      : "bg-surface text-ink border border-line hover:bg-paper";

  useEffect(() => {
    setStatus("idle");
    return () => {
      // A response for old text must not claim that the new text was copied.
      attempt.current += 1;
      clearTimeout(resetTimer.current);
    };
  }, [text]);

  async function handleCopy() {
    if (empty || status === "copying") return;
    clearTimeout(resetTimer.current);
    const currentAttempt = ++attempt.current;
    setStatus("copying");
    try {
      await writeClipboard(text);
      if (currentAttempt !== attempt.current) return;
      setStatus("copied");
      resetTimer.current = setTimeout(() => setStatus("idle"), 1600);
    } catch {
      if (currentAttempt !== attempt.current) return;
      setStatus("failed");
    }
  }

  return (
    <div className={`inline-flex min-w-0 max-w-full flex-col items-start gap-2 ${status === "failed" ? "w-full sm:max-w-sm" : ""}`}>
      <button
        type="button"
        disabled={empty || status === "copying"}
        aria-busy={status === "copying"}
        onClick={() => { void handleCopy(); }}
        className={`inline-flex min-h-11 items-center gap-2 rounded-lg px-4 text-sm font-medium transition-opacity duration-200 disabled:cursor-not-allowed disabled:opacity-40 ${face}`}
      >
        {status === "copied" ? <Check className="size-4" aria-hidden /> : <Copy className="size-4" aria-hidden />}
        {status === "copied" ? "Copied" : status === "copying" ? "Copying…" : label}
      </button>
      {status === "failed" && (
        <div className="w-full min-w-0 space-y-2">
          <p role="status" className="text-sm leading-relaxed text-copper">
            Automatic copy failed. Select the text below and copy it manually.
          </p>
          <textarea
            aria-label="Text to copy manually"
            readOnly
            value={text}
            rows={6}
            onFocus={(event) => event.currentTarget.select()}
            className="w-full min-w-0 resize-y rounded-lg border border-line bg-paper p-3 font-mono text-xs leading-relaxed text-ink focus:border-copper focus:outline-none"
          />
        </div>
      )}
    </div>
  );
}
