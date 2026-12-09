import { useEffect, useState } from "react";
import { RotateCcw } from "lucide-react";
import { CopyButton } from "./copy-button";
import {
  KEEL_BRIEF,
  KIND_OPTIONS,
  loadBrief,
  sameBrief,
  saveBrief,
  writePack,
  type Brief,
  type Kind,
} from "./keel";

const TABS = [
  { id: "plan", label: "Plan prompt" },
  { id: "prove", label: "Prove list" },
  { id: "publish", label: "Publish note" },
  { id: "full", label: "Full pack" },
] as const;

type TabId = (typeof TABS)[number]["id"];

const FIELDS: { key: keyof Brief; label: string; hint: string; rows?: number }[] = [
  { key: "name", label: "App name", hint: "What a stranger will call it" },
  {
    key: "promise",
    label: "One sentence",
    hint: "What it does, with no tour attached",
    rows: 3,
  },
  { key: "audience", label: "Who it’s for", hint: "A person, not “users”", rows: 2 },
  { key: "action", label: "First action", hint: "The one thing on the first screen", rows: 2 },
  {
    key: "outOfScope",
    label: "Leave out",
    hint: "What this pass will not build",
    rows: 2,
  },
  { key: "doneWhen", label: "Done when", hint: "A stranger can finish this", rows: 2 },
];

export function Slip() {
  const [brief, setBrief] = useState<Brief>(KEEL_BRIEF);
  const [ready, setReady] = useState(false);
  const [saveFailed, setSaveFailed] = useState(false);
  const [tab, setTab] = useState<TabId>("plan");

  useEffect(() => {
    const saved = loadBrief();
    if (saved) setBrief(saved);
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    setSaveFailed(!saveBrief(brief));
  }, [brief, ready]);

  const pack = writePack(brief);
  const text = pack ? pack[tab] : "";
  const usingKeel = sameBrief(brief, KEEL_BRIEF);

  function set<K extends keyof Brief>(key: K, value: Brief[K]) {
    setBrief((prev) => ({ ...prev, [key]: value }));
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2 lg:items-start">
      <form
        className="flex flex-col gap-4 rounded-xl border border-line bg-surface p-4 sm:p-6"
        onSubmit={(e) => e.preventDefault()}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="font-mono text-xs tracking-wide text-copper">The slip</p>
            <h2 className="font-display text-3xl font-semibold">Print a pack</h2>
          </div>
          <button
            type="button"
            onClick={() => setBrief(KEEL_BRIEF)}
            className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-line px-3 text-sm text-ink"
          >
            <RotateCcw className="size-4" aria-hidden />
            Keel brief
          </button>
        </div>
        <p className="text-sm text-muted text-pretty">
          {usingKeel
            ? "Keel’s own brief is loaded as an editable example. Change any line to print yours."
            : "Your brief stays in this page and is saved in this browser when storage is available. Nothing is sent anywhere."}
        </p>
        {saveFailed ? (
          <p role="status" className="text-sm text-copper">
            This browser could not save your brief. You can still edit, copy, or download it;
            keep a copy before closing this page.
          </p>
        ) : null}

        {FIELDS.map((field) => (
          <label key={field.key} className="flex flex-col gap-1.5">
            <span className="text-sm font-medium">{field.label}</span>
            {field.rows ? (
              <textarea
                value={String(brief[field.key])}
                rows={field.rows}
                onChange={(e) => set(field.key, e.target.value)}
                className="min-h-11 w-full resize-y rounded-lg border border-line bg-paper px-3 py-2 text-base text-ink outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-copper"
              />
            ) : (
              <input
                value={String(brief[field.key])}
                onChange={(e) => set(field.key, e.target.value)}
                className="min-h-11 w-full rounded-lg border border-line bg-paper px-3 text-base text-ink outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-copper"
              />
            )}
            <span className="text-sm text-muted">{field.hint}</span>
          </label>
        ))}

        <fieldset className="flex flex-col gap-2">
          <legend className="text-sm font-medium">Kind</legend>
          <div role="radiogroup" aria-label="Kind of app" className="flex flex-wrap gap-2">
            {KIND_OPTIONS.map((option) => {
              const on = brief.kind === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  onClick={() => set("kind", option.id as Kind)}
                  className={`min-h-11 rounded-lg border px-4 text-sm font-medium ${
                    on
                      ? "border-copper bg-copper text-copper-ink"
                      : "border-line bg-paper text-ink"
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </fieldset>
      </form>

      <div className="flex flex-col gap-3 lg:sticky lg:top-4">
        <div className="flex gap-2 overflow-x-auto" role="tablist" aria-label="Pack sections">
          {TABS.map((item) => {
            const on = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => setTab(item.id)}
                className={`min-h-11 shrink-0 rounded-lg px-3 text-sm font-medium ${
                  on ? "bg-ink text-paper" : "border border-line bg-surface text-ink"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <CopyButton text={text} label={tab === "full" ? "Copy full pack" : "Copy this block"} />
          <DownloadPack text={pack?.full ?? ""} name={brief.name} />
        </div>
        {pack ? (
          <pre className="max-h-[32rem] overflow-auto rounded-xl border border-line bg-ink p-4 font-mono text-sm leading-relaxed whitespace-pre-wrap break-words text-paper">
            {text}
          </pre>
        ) : (
          <div className="rounded-xl border border-dashed border-line bg-surface p-6">
            <p className="font-display text-2xl font-semibold">The slip is blank</p>
            <p className="mt-2 text-sm text-muted text-pretty">
              Name the app and write the one sentence. The pack stays empty until both are filled,
              so you don’t paste a half brief.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

function DownloadPack({ text, name }: { text: string; name: string }) {
  const empty = text.trim().length === 0;
  return (
    <button
      type="button"
      disabled={empty}
      onClick={() => {
        const blob = new Blob([text], { type: "text/markdown" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        const slug = name.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
        a.href = url;
        a.download = `${slug || "keel"}-pack.md`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
      }}
      className="inline-flex min-h-11 items-center rounded-lg border border-line bg-surface px-4 text-sm font-medium text-ink disabled:cursor-not-allowed disabled:opacity-40"
    >
      Download .md
    </button>
  );
}
