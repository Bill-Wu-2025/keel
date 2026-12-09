import assert from "node:assert/strict";
import { test } from "node:test";
import { writeClipboard, type ClipboardEnvironment } from "./clipboard.ts";

function makeEnvironment(options: {
  primary?: "success" | "reject" | "throw" | "missing";
  legacy?: "success" | "false" | "throw";
  throwAt?: "append" | "select";
} = {}) {
  const state = {
    primaryTexts: [] as string[],
    created: 0,
    appended: 0,
    selected: 0,
    commands: [] as string[],
    removed: 0,
    attributes: new Map<string, string>(),
  };
  const area = {
    value: "",
    style: { position: "", left: "" },
    setAttribute(name: string, value: string) { state.attributes.set(name, value); },
    select() {
      state.selected += 1;
      if (options.throwAt === "select") throw new Error("selection denied");
    },
    remove() { state.removed += 1; },
  };
  const fakeDocument = {
    createElement(tag: string) {
      assert.equal(tag, "textarea");
      state.created += 1;
      return area;
    },
    body: {
      appendChild(node: unknown) {
        assert.equal(node, area);
        state.appended += 1;
        if (options.throwAt === "append") throw new Error("append denied");
      },
    },
    execCommand(command: string) {
      state.commands.push(command);
      if (options.legacy === "throw") throw new Error("legacy copy denied");
      return options.legacy !== "false";
    },
  };
  const environment: ClipboardEnvironment = {
    document: fakeDocument as unknown as ClipboardEnvironment["document"],
  };
  if (options.primary !== "missing") {
    environment.clipboard = {
      writeText(text: string) {
        state.primaryTexts.push(text);
        if (options.primary === "throw") throw new Error("clipboard access denied");
        return options.primary === "success"
          ? Promise.resolve()
          : Promise.reject(new Error("clipboard denied"));
      },
    };
  }
  return { environment, state, area };
}

test("a successful modern write reports success without creating a fallback", async () => {
  const { environment, state } = makeEnvironment({ primary: "success" });
  await writeClipboard("Current text\n第二行", environment);
  assert.deepEqual(state.primaryTexts, ["Current text\n第二行"]);
  assert.equal(state.created, 0);
  assert.deepEqual(state.commands, []);
});

test("a rejected modern write succeeds only when the legacy copy returns true", async () => {
  const { environment, state, area } = makeEnvironment({ primary: "reject", legacy: "success" });
  await writeClipboard("Current text\n第二行", environment);
  assert.equal(area.value, "Current text\n第二行");
  assert.equal(state.attributes.get("readonly"), "");
  assert.equal(area.style.position, "fixed");
  assert.equal(area.style.left, "-9999px");
  assert.equal(state.appended, 1);
  assert.equal(state.selected, 1);
  assert.deepEqual(state.commands, ["copy"]);
  assert.equal(state.removed, 1);
});

test("an unavailable modern clipboard can use the legacy copy", async () => {
  const { environment, state } = makeEnvironment({ primary: "missing" });
  await writeClipboard("Manual fallback text", environment);
  assert.deepEqual(state.commands, ["copy"]);
  assert.equal(state.removed, 1);
});

test("synchronous modern API errors also reach the legacy copy", async () => {
  const { environment, state } = makeEnvironment({ primary: "throw" });
  await writeClipboard("Current text", environment);
  assert.deepEqual(state.commands, ["copy"]);
  assert.equal(state.removed, 1);
});

test("two denied copy methods reject instead of falsely reporting success", async () => {
  const { environment, state } = makeEnvironment({ primary: "reject", legacy: "false" });
  await assert.rejects(writeClipboard("Uncopied text", environment), /Automatic copy failed/);
  assert.deepEqual(state.commands, ["copy"]);
  assert.equal(state.removed, 1);
});

test("a throwing legacy copy rejects and still removes the temporary textarea", async () => {
  const { environment, state } = makeEnvironment({ primary: "reject", legacy: "throw" });
  await assert.rejects(writeClipboard("Uncopied text", environment), /legacy copy denied/);
  assert.equal(state.removed, 1);
});

for (const throwAt of ["append", "select"] as const) {
  test(`an error during ${throwAt} cleans up the textarea and does not claim a copy`, async () => {
    const { environment, state } = makeEnvironment({ primary: "reject", throwAt });
    await assert.rejects(writeClipboard("Uncopied text", environment), new RegExp(`${throwAt === "select" ? "selection" : throwAt} denied`));
    assert.deepEqual(state.commands, []);
    assert.equal(state.removed, 1);
  });
}
