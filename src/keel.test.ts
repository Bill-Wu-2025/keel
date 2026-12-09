import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { KEEL_BRIEF, SKILLS, writePack } from "./keel.ts";

test("a blank name does not print a pack", () => {
  assert.equal(writePack({ ...KEEL_BRIEF, name: "  " }), null);
});

test("publishing drafts accept sentences with or without terminal punctuation", () => {
  for (const ending of ["", ".", "!", "?"]) {
    const pack = writePack({ ...KEEL_BRIEF, promise: `Make a plan${ending}`, action: `Copy the pack${ending}`, audience: `Small teams${ending}` });
    assert.ok(pack);
    assert.doesNotMatch(pack.publish, /\.\.|!\.|\?\./);
    assert.match(pack.publish, /Make a plan[.!?] Try this first: Copy the pack[.!?] Link:/);
    assert.match(pack.publish, /Audience: Small teams[.!?] Link:/);
  }
});

test("a game brief adds the left-turn check and does not keep the tool wording", () => {
  const pack = writePack({ ...KEEL_BRIEF, kind: "game", name: "Turn" });
  assert.ok(pack);
  assert.match(pack.plan, /A turns left/);
  assert.match(pack.prove, /turned left, not right/);
  assert.doesNotMatch(pack.plan, /Kind: a tool/);
});

test("skill files on disk match the text the page copies", () => {
  assert.deepEqual(
    SKILLS.map((s) => s.path),
    [
      ".grok/skills/keel-plan/SKILL.md",
      ".grok/skills/keel-prove/SKILL.md",
      ".grok/skills/keel-publish/SKILL.md",
    ],
  );
  for (const skill of SKILLS) {
    const disk = readFileSync(new URL("../" + skill.path, import.meta.url), "utf8");
    assert.equal(disk, skill.body.endsWith("\n") ? skill.body : skill.body + "\n");
    assert.match(disk, /^---\nname: keel-/);
  }
});
