export const KIND_OPTIONS = [
  { id: "tool", label: "Tool" },
  { id: "site", label: "Site" },
  { id: "game", label: "Game" },
] as const;

export type Kind = (typeof KIND_OPTIONS)[number]["id"];

export type Brief = {
  name: string;
  promise: string;
  audience: string;
  action: string;
  kind: Kind;
  outOfScope: string;
  doneWhen: string;
};

export const KEEL_BRIEF: Brief = {
  name: "Keel",
  promise:
    "A copy-paste workflow so a Grok Build session starts from a plan, a proof list, and a publish note.",
  audience:
    "Developers shipping with Grok Build, including people applying to Grok for Builders",
  action: "Type an app idea and copy the pack",
  kind: "tool",
  outOfScope: "Accounts, a database, and a second product on the page",
  doneWhen:
    "I can copy a plan prompt, a prove checklist, and a publish note for my own app",
};

const STORAGE_KEY = "keel-brief-v1";

export function loadBrief(): Brief | null {
  try {
    // Some browsers throw even when the storage property is accessed.
    if (typeof localStorage === "undefined") return null;
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const v = JSON.parse(raw) as Partial<Brief>;
    if (!v || typeof v.name !== "string") return null;
    const kind: Kind =
      v.kind === "site" || v.kind === "game" || v.kind === "tool" ? v.kind : "tool";
    return {
      name: v.name,
      promise: typeof v.promise === "string" ? v.promise : "",
      audience: typeof v.audience === "string" ? v.audience : "",
      action: typeof v.action === "string" ? v.action : "",
      kind,
      outOfScope: typeof v.outOfScope === "string" ? v.outOfScope : "",
      doneWhen: typeof v.doneWhen === "string" ? v.doneWhen : "",
    };
  } catch {
    return null;
  }
}

export function saveBrief(brief: Brief): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(brief));
    return true;
  } catch {
    return false;
  }
}

export function sameBrief(a: Brief, b: Brief) {
  return (Object.keys(KEEL_BRIEF) as (keyof Brief)[]).every((k) => a[k] === b[k]);
}

function line(value: string, fallback: string) {
  const t = value.trim();
  return t.length > 0 ? t : fallback;
}

function sentence(value: string) {
  const text = value.trim();
  return /[.!?。！？]["'”’)]?$/.test(text) ? text : `${text}.`;
}

export function briefReady(brief: Brief) {
  return brief.name.trim().length > 0 && brief.promise.trim().length > 0;
}

export type Pack = {
  plan: string;
  prove: string;
  publish: string;
  full: string;
};

export function writePack(brief: Brief): Pack | null {
  if (!briefReady(brief)) return null;
  const name = brief.name.trim();
  const promise = brief.promise.trim();
  const audience = line(brief.audience, "someone who opens this once and decides in a minute");
  const action = line(brief.action, "use the main control on the first screen");
  const outOfScope = line(brief.outOfScope, "accounts, a database, and anything past the first action");
  const doneWhen = line(brief.doneWhen, "a stranger can finish the first action without a tour");
  const kind =
    brief.kind === "game" ? "a game" : brief.kind === "site" ? "a site" : "a tool";
  const gameLine =
    brief.kind === "game"
      ? "\n- If it moves: A turns left and D turns right while moving forward. Do not invert that.\n"
      : "\n";

  const plan = `# Plan — ${name}

Paste this into Grok Build before any other instruction.

---

Build ${name}. ${promise}

Who it's for: ${audience}
First thing they do: ${action}
Kind: ${kind}

Constraints:
- No accounts and no database unless the promise above cannot be true without them. Keep state in the browser.
- One primary action on the first screen.
- Phone layout: no sideways scroll, controls at least 44px tall.
- Do not build: ${outOfScope}
${gameLine}
Done when: ${doneWhen}

Build that first screen and stop. Do not add a second feature in the same pass.`;

  const steer =
    brief.kind === "game"
      ? "\n- [ ] Held forward and pressed A: it turned left, not right"
      : "";

  const prove = `# Prove — ${name}

Do these yourself. A page that loads is not done.

- [ ] The first screen shows ${name}, not a blank page
- [ ] I performed the primary action: ${action}
- [ ] Empty or nonsense input has a visible state, not a crash
- [ ] At phone width the page does not scroll sideways
- [ ] A stranger can understand this sentence: ${promise}${steer}
- [ ] What I would publish matches what I just used`;

  const publish = `# Publish — ${name}

Public link:
(paste the URL a stranger can open)

README, first line:
${promise}

Share post:
I built ${name} with Grok Build. ${sentence(promise)} Try this first: ${sentence(action)} Link: [your public URL]

Builders application:
I built ${name} with Grok Build. Audience: ${sentence(audience)} Link: [your public URL]. Feedback: [add one specific thing you actually observed while building].

Replace the bracketed placeholders and check every claim against your actual experience before sharing or applying.`;

  const full = `# Keel pack — ${name}

Three blocks. Paste Plan into Grok Build first. Run Prove before you call it done. Fill Publish when you have a public link.

${plan}

${prove}

${publish}
`;

  return { plan, prove, publish, full };
}

export type SkillFile = {
  id: string;
  path: string;
  title: string;
  summary: string;
  body: string;
};

export const SKILLS: SkillFile[] = [
  {
    id: "plan",
    path: ".grok/skills/keel-plan/SKILL.md",
    title: "Plan",
    summary: "Six decisions, then one prompt. The session starts from a brief.",
    body: `---
name: keel-plan
description: Write the brief before Grok Build scaffolds. One audience, one first action, an explicit out-of-scope list.
---

# Plan

Use this before the first build instruction. A vague wish becomes a second product you did not ask for.

## Decide these six things

1. One sentence: who it is for, and what they do in the first minute.
2. Data. No accounts and no database unless that sentence is false without them. A score stored in the browser is not a reason to add sign-in.
3. The one primary action on the first screen. If you have two, pick one.
4. Three things you will not build in this pass.
5. A name. One accent color. Two fonts. Do not default to purple.
6. "Done" as something a stranger can finish, not "the page looks good."

## Paste this shape

Replace the braces. Send it alone. Do not attach a feature list.

Build {name}. {one sentence}

Who it's for: {audience}
First thing they do: {action}
Kind: {tool, site, or game}

Constraints:
- No accounts and no database unless the sentence cannot be true without them.
- One primary action on the first screen.
- Phone layout: no sideways scroll, controls at least 44px.
- Do not build: {out of scope}
- If it moves: A turns left, D turns right.

Done when: {a stranger can …}

Build that first screen and stop.

## Refuse

- A second feature in the same pass.
- "Make it cooler" with no decision changed.
- Auth, because a template offered it.
`,
  },
  {
    id: "prove",
    path: ".grok/skills/keel-prove/SKILL.md",
    title: "Prove",
    summary: "You do the action. A loaded page is not evidence.",
    body: `---
name: keel-prove
description: Prove the first screen by doing the primary action, on a phone width, including the empty state.
---

# Prove

Run this after a build, before you publish or apply with the link.

## Do the action

Open the first screen. Perform the primary action from the plan, with your hands, once. Watching it render is not the test.

Then:

- Clear the inputs. The empty state must say what to do, not crash and not sit blank.
- Type nonsense. It must fail in the interface, not in a stack trace.
- Narrow the window to a phone. The page must not scroll sideways. Controls must be easy to hit.
- If something moves with A and D, hold forward and press A. It must turn left.

## The sentence test

Say the plan's one sentence out loud to someone who was not in the session. If you have to explain the screen first, the screen is wrong. Fix the screen. Do not add a tour.

## Not evidence

- The dev preview loaded.
- There are no red boxes on your machine.
- You intend to test after you add one more feature.
`,
  },
  {
    id: "publish",
    path: ".grok/skills/keel-publish/SKILL.md",
    title: "Publish",
    summary: "A link, a first line, one post, one application sentence.",
    body: `---
name: keel-publish
description: Publish only after the prove list. Write the link, the README line, the share post, and the Builders sentence.
---

# Publish

Do this only after the prove list is true. A private preview is not a submission.

## Four lines

1. Public link. A stranger opens it and lands on the first action. No install notes.
2. README, first line. The same sentence as the plan. Not a biography.
3. Share post. What it is, the link, and the first action to try. One post.
4. Application sentence, if you are applying to Grok for Builders:

I built {name} with Grok Build for {audience}. Link: {url}. Next I will keep shipping this brief. Feedback: {one specific thing the tool did wrong or right}.

## Leave out

- A request to open a local address.
- A promise that you will test later.
- Ten half-finished projects instead of one proved screen.
- "I want the free tier" with nothing linked.

## Where the skills live

Copy the three files into the repo:

- .grok/skills/keel-plan/SKILL.md
- .grok/skills/keel-prove/SKILL.md
- .grok/skills/keel-publish/SKILL.md

Or paste a pack from The Slip. The Slip is the same three blocks, filled in for one app.
`,
  },
];

export const APPLICATION_LINE =
  "I built Keel with Grok Build: three reusable workflow templates (plan, prove, publish) and The Slip, a browser tool that turns a short brief into a matching plan, checklist, and publishing draft. Link: [your public Keel URL]. Feedback: [add one specific thing you actually observed while building].";
