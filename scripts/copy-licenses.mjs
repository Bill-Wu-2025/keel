import { copyFileSync } from "node:fs";

// Keep third-party copyright and font notices with every static build.
copyFileSync(
  new URL("../THIRD_PARTY_LICENSES.md", import.meta.url),
  new URL("../dist/THIRD_PARTY_LICENSES.md", import.meta.url),
);
