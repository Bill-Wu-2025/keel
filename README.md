# Keel

What would a stranger have to do to prove your app works? Keel turns a short brief into a plan for Grok Build, a hands-on test, and a launch draft you can edit.

[Try Keel](https://river-pepper-forge-brick.grok.me/) · [Live verification notes (Chinese)](docs/PUBLISHED_VERIFICATION.md)

**Try this example.** For a tool that copies a prompt, “the page loads” tells you very little. Ask someone to press **Copy**, paste into a blank document, and compare the text with the prompt on screen. Put that test in the brief before you build.

Keel runs in the browser. It makes no model calls and uses none of the creator's model credits. You decide what to paste into your own Grok session, run the tests yourself, and choose what to publish.

## Plan, prove, publish

1. **Write the brief.** Open the site to start with Keel's own example. Change the name and one-line description to update the output. Fill in the audience, first action, project type, exclusions, and success criteria. Keel waits for both the name and description before generating the pack.
2. **Plan.** Copy the plan into Grok Build as the first instruction in a new session. Leave other feature requests for later. You can paste the text directly in the web app without installing skills.
3. **Prove.** Once the interface is ready, perform the first action and check the result. For a game, the template includes a specific example in both the plan and the test. Pressing A while moving forward should turn left. Replace it if your controls differ.
4. **Publish.** After the test passes, fill in the public link, the first line of your README, and one post. If you use the optional application draft, replace the bracketed link and feedback with real evidence. Keel does not submit an application for you.

Copy one section or download the whole pack. Keel tries to save all seven brief fields in this browser's local storage under `keel-brief-v1`. If storage fails, a warning appears and you can still edit, copy, and download. Keel has no accounts or brief uploads.

The **Copied** message appears only after a successful copy. If both clipboard methods fail, select and copy the text that appears below the button.

## Using Keel with Shipcast

You can plan [Shipcast](https://berry-eagle-hazel-raven.grok.me/) in Keel, then use Shipcast to prepare an X thread about Keel. Give Shipcast the project URL. Its reply field expects a specially formatted five-post Grok response, so a Keel brief will not parse there.

[Shipcast source](https://github.com/Bill-Wu-2025/shipcast) and Keel have separate repositories and deployments. A push here does not redeploy either site or overwrite Shipcast. This repository contains Keel's source without the Grok preview shell. Keel was built with Grok Build. `KEEL_REVIEW.md` records the original handoff and is historical.

## Source and skills

- `src/App.tsx`, `src/slip.tsx`, and `src/copy-button.tsx` implement the brief form, output, and copy controls.
- `src/keel.ts` generates the pack.
- `.grok/skills/keel-plan/SKILL.md` contains Plan.
- `.grok/skills/keel-prove/SKILL.md` contains Prove.
- `.grok/skills/keel-publish/SKILL.md` contains Publish.

The three skills have no separate version numbers. `npm test` checks that the full skill text copied from the page matches these files. **The Slip** uses the same three stages to generate a shorter, tailored pack. It does not substitute values into the three full skill files.

[Grok's Terminal UI documentation](https://docs.grok.com/build/features/skills-plugins-marketplaces) describes one file per skill at `.grok/skills/<name>/SKILL.md`, with YAML front matter. Keel supplies both `name` and `description` in each file.

The checks covered file presence and text parity. Discovery, loading, and compliance in the terminal were not tested. Automatic loading in the web builder was not tested either. Do not assume that ordinary Grok chats will pick up these files. You can always paste the full instructions or the shorter pack yourself. Keel has no integration with the xAI API or any other model service.

## Run locally

Use Node.js 22.12 or later. The tests rely on Node's TypeScript type stripping and do not support Node.js 20. See the relevant verification records for the actual environments and results.

```bash
npm ci
npm test
npm run dev
```

Open http://127.0.0.1:5173. The preview builds the static site first. After editing, run the command again and refresh. This keeps the production content security policy (CSP) in place during preview without a hot-reload connection.

Build the static files with the following command.

```bash
npm run build
```

The build checks the source HTML's CSP, runs TypeScript checks, and verifies the CSP in every HTML file in `dist/`. A missing, misplaced, or weakened policy, inline scripts, or scripts from other origins will fail the build. These file checks do not verify browser behavior after deployment.

Serve `dist/` over HTTP or HTTPS at the root of a site or in a subdirectory. Asset paths are relative. There is no application backend. Opening the HTML directly from disk is unsupported. The build copies `LICENSE`, `NOTICE`, `LICENSE_SCOPE.md`, and `THIRD_PARTY_LICENSES.md` into the output so that notices for the project, libraries, and fonts travel with it.

## Browser connection policy

The source and dependencies contain no model SDK, keys, or application backend. Fonts ship with the site. The first element in each HTML file's `<head>` sets the following policy.

```html
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; connect-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; frame-src 'none'; worker-src 'none'; object-src 'none'; form-action 'none'; base-uri 'none'">
```

- Keel has no need for the GitHub API. `connect-src 'none'` blocks programmatic connections to both external sites and same-origin proxies. There is no switch to enable AI or loosen the policy.
- Local scripts, styles, fonts, and icons can still load. Text processing, local storage, clipboard access, and text downloads via Blob need no connection exception. Browser permissions still govern the clipboard.
- While this policy is in place, it also restricts newly added fetch, XHR, and WebSocket connections. Anyone who can change and redeploy the HTML can remove it. Recheck it after every release.

### After each deployment

1. Verify the CSP is still the first element in the public page's `<head>`.
2. In the deployed page's browser console, test an external connection and a same-origin proxy path, such as `fetch("https://api.x.ai/v1/models")` and `fetch("/api/test")`. Look for an explicit CSP rejection for each. A 404, offline error, or generic fetch failure does not establish that the policy blocked the request.
3. Test brief generation, automatic and manual copying, text downloads, and the mobile layout. Keep the CSP intact when fixing functionality.

The [December 9, 2026 verification record in Chinese](docs/PUBLISHED_VERIFICATION.md) covers the published HTML, CSP placement in the browser, editing, normal copying, downloading, and restoration after reload. That independent check did not verify the two negative console tests or the 375 px layout. File checks and local tests should not be counted as deployed-site results.

[MDN reference for connect-src](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/connect-src)

## License and contributions

The maintainer's own materials, to the extent the maintainer has the right to license them, are available under [PolyForm Noncommercial 1.0.0](LICENSE). You may use, modify, and distribute them for permitted purposes, subject to the terms of the license. Keep the license and [required notices](NOTICE). The license also permits uses by the charitable, educational, public research, public safety or health, environmental protection, and government organizations it specifies. Those permissions remain in effect.

See the [scope and exceptions in Chinese](LICENSE_SCOPE.md) and [original third-party licenses](THIRD_PARTY_LICENSES.md). This is source-available software with use restrictions. [Contributing (Chinese)](CONTRIBUTING.md) explains how changes are proposed, reviewed, and released. External copies do not update the maintainer's live site.
