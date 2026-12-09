import { useState } from "react";
import { CopyButton } from "./copy-button";
import { Slip } from "./slip";
import { APPLICATION_LINE, SKILLS } from "./keel";

const PHASES = [
  { n: "01", title: "Plan", line: "Six decisions. One prompt. Then stop." },
  { n: "02", title: "Prove", line: "Do the action. A loaded page is not proof." },
  { n: "03", title: "Publish", line: "A link, a first line, one post." },
];

export function Home() {
  return (
    <div className="min-h-screen">
      <div className="h-1 bg-copper" />
      <header className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6">
        <a href="#top" className="font-display text-2xl font-semibold tracking-tight">
          Keel
        </a>
        <nav className="flex flex-wrap gap-2 text-sm" aria-label="On this page">
          <a className="inline-flex min-h-11 items-center px-2" href="#slip">
            The slip
          </a>
          <a className="inline-flex min-h-11 items-center px-2" href="#skills">
            Skills
          </a>
          <a className="inline-flex min-h-11 items-center px-2" href="#case">
            This build
          </a>
        </nav>
      </header>

      <main id="top" className="mx-auto flex max-w-6xl flex-col gap-16 px-4 pb-20 sm:px-6">
        <section className="grid gap-10 pt-6 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <div>
            <p className="font-mono text-sm text-copper">For Grok Build</p>
            <h1 className="mt-3 font-display text-5xl font-semibold leading-none tracking-tight sm:text-6xl">
              Plan it.
              <br />
              Prove it.
              <br />
              Then publish.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted text-pretty">
              Three workflow templates and a tool that adapts the same method for your app.
              Paste the pack before Grok Build writes anything.
            </p>
          </div>
          <ol className="flex flex-col border-t border-line">
            {PHASES.map((phase) => (
              <li key={phase.n} className="grid grid-cols-[3rem_1fr] gap-3 border-b border-line py-4">
                <span className="font-mono text-sm text-copper">{phase.n}</span>
                <span>
                  <span className="font-display text-2xl font-semibold">{phase.title}</span>
                  <span className="mt-1 block text-sm text-muted">{phase.line}</span>
                </span>
              </li>
            ))}
          </ol>
        </section>

        <section id="slip" className="scroll-mt-6">
          <Slip />
        </section>

        <section id="skills" className="scroll-mt-6 flex flex-col gap-6">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-wide text-copper">The skills</p>
            <h2 className="font-display text-4xl font-semibold">Copy the files</h2>
            <p className="mt-3 text-muted text-pretty">
              In the Grok Build terminal, put each file at the path on its card. In a web build
              session, copy and paste the text. Automatic loading in the web interface has not
              been verified. The slip above adapts the same method for one brief.
            </p>
          </div>
          <div className="flex flex-col gap-4">
            {SKILLS.map((skill) => (
              <SkillCard key={skill.id} skill={skill} />
            ))}
          </div>
        </section>

        <section id="case" className="scroll-mt-6 grid gap-6 border-t border-line pt-10 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="font-mono text-xs tracking-wide text-copper">This build</p>
            <h2 className="font-display text-4xl font-semibold">The workflow, demonstrated</h2>
            <ul className="mt-6 flex flex-col gap-4 text-pretty">
              <li>
                <span className="font-medium">Plan. </span>
                <span className="text-muted">
                  One screen. No accounts. The primary action is copying a pack. Left out: a second
                  product, a database, sign-in.
                </span>
              </li>
              <li>
                <span className="font-medium">Prove. </span>
                <span className="text-muted">
                  Edit the brief and inspect the new pack. Clear the name or one-sentence
                  description to check the empty state. Try copying, downloading, and opening
                  the page on a phone before calling a release done.
                </span>
              </li>
              <li>
                <span className="font-medium">Publish. </span>
                <span className="text-muted">
                  Link this page. The first line of the description is the promise. The application
                  sentence is the block on the right.
                </span>
              </li>
            </ul>
          </div>
          <div className="flex flex-col gap-4 rounded-xl border border-line bg-surface p-4 sm:p-6">
            <h3 className="font-display text-2xl font-semibold">Application sentence</h3>
            <p className="text-sm leading-relaxed text-pretty">{APPLICATION_LINE}</p>
            <p className="text-sm text-muted">
              Draft: replace the brackets with your public Keel link and your own observed
              feedback before applying.
            </p>
            <CopyButton text={APPLICATION_LINE} label="Copy sentence" />
          </div>
        </section>
      </main>
    </div>
  );
}

function SkillCard({ skill }: { skill: (typeof SKILLS)[number] }) {
  const [open, setOpen] = useState(skill.id === "plan");
  return (
    <article className="rounded-xl border border-line bg-surface">
      <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-start sm:justify-between sm:p-6">
        <div>
          <p className="font-mono text-xs text-copper">{skill.path}</p>
          <h3 className="font-display text-3xl font-semibold">{skill.title}</h3>
          <p className="mt-1 max-w-xl text-sm text-muted text-pretty">{skill.summary}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <CopyButton text={skill.body} label="Copy file" />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            className="inline-flex min-h-11 items-center rounded-lg border border-line px-4 text-sm font-medium"
          >
            {open ? "Hide" : "Read"}
          </button>
        </div>
      </div>
      {open ? (
        <pre className="max-h-96 overflow-auto border-t border-line p-4 font-mono text-sm leading-relaxed whitespace-pre-wrap break-words text-ink sm:p-6">
          {skill.body}
        </pre>
      ) : null}
    </article>
  );
}
