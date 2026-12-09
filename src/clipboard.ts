export interface ClipboardEnvironment {
  clipboard?: Pick<Clipboard, "writeText">;
  document: Pick<Document, "createElement" | "body" | "execCommand">;
}

/** Resolve only after a clipboard API reports success; reject for manual copying. */
export async function writeClipboard(
  text: string,
  environment?: ClipboardEnvironment,
): Promise<void> {
  try {
    const clipboard = environment ? environment.clipboard : navigator.clipboard;
    if (clipboard?.writeText) {
      await clipboard.writeText(text);
      return;
    }
  } catch {
    // Some browsers deny the modern API but still allow a user-initiated copy.
  }

  const copyDocument = environment?.document ?? document;
  const area = copyDocument.createElement("textarea");
  try {
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.left = "-9999px";
    copyDocument.body.appendChild(area);
    area.select();
    if (copyDocument.execCommand("copy") !== true) {
      throw new Error("Automatic copy failed. Select the text and copy it manually.");
    }
  } finally {
    // Also runs when appending, selecting, or the legacy copy command throws.
    area.remove();
  }
}
