import { copyFileSync } from "node:fs";

// Preserve the project's terms and original third-party notices in every static build.
for (const name of ["LICENSE", "NOTICE", "LICENSE_SCOPE.md", "THIRD_PARTY_LICENSES.md"]) {
  copyFileSync(
    new URL(`../${name}`, import.meta.url),
    new URL(`../dist/${name}`, import.meta.url),
  );
}
