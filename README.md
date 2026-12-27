# PROJECT NAME
(more shield badges here for completion of projects for the most part)

Chrome Web Store: [link]() | Firefox Add-ons: [link]() | Edge Add-ons: [link]()

## Overview

## Pick Up Where You Left Off

```bash
npm install
npm run dev            # opens Chrome with the extension loaded; saves reload it
npm run dev:firefox    # same in Firefox
```

* **Status:**
* **Next steps:**
* **Known problems:**
* **Released version:** (Chrome / Firefox / Edge)
* **Store logins and keys live in:** (password manager)

## Utilization
(mostly explaining the package.json as well)

* Framework: [WXT](https://wxt.dev) 0.21 + React 19 + TypeScript. WXT writes the `manifest.json` for each browser and reloads the extension while you code.
* Notable libraries used
  * @webext-core/messaging - typed messages between popup, page and background
  * ...
* Services
  * ? - backend / sync (none by default: everything is stored in the browser)

## What the Template Does

A small "save text from web pages" extension, so each common extension feature has a working example to copy:

| Feature | Where |
| ------- | ----- |
| Toolbar that appears next to selected text (Save, Copy, Highlight) | `components/selection-toolbar/`, mounted by `entrypoints/content/index.tsx` |
| Read the selection and the page (title, URL, text) | `utils/selection.util.ts`, `utils/page.util.ts` |
| Highlight text on the page | `SelectionUtil.highlight()` |
| Popup | `entrypoints/popup/` |
| Side panel (Chrome, Edge) / sidebar (Firefox) | `entrypoints/sidepanel/` |
| Settings page with saved options | `entrypoints/options/` |
| Right-click menu on selected text | `entrypoints/background.ts` |
| Keyboard shortcut (Alt+Shift+S saves the selection) | `commands` in `wxt.config.ts`, handled in `background.ts` |
| Saved data that updates every open window live | `storage/`, `hooks/use-storage-item.ts` |
| Typed messaging | `messaging/index.ts` |
| Light / dark / follow the browser | `styles/root.css`, `hooks/use-theme.ts` |

## Scripts

| Command | Does |
| ------- | ---- |
| `npm run dev` / `dev:firefox` / `dev:edge` | Open that browser with the extension and live reload |
| `npm run build` / `build:firefox` / `build:edge` | Build into `.output/<browser>-mv3/` |
| `npm run zip` / `zip:firefox` / `zip:edge` | Build and make the file you upload to a store |
| `npm run typecheck` | Check the types |
| `npm run lint:firefox` | Check the Firefox build the way Mozilla's reviewers do (build it first) |

## Project Structure

```text
src/
├── entrypoints/         # each file or folder here becomes part of the extension
│   ├── background.ts    # runs in the background: menus, shortcuts, browser events
│   ├── content/         # runs inside web pages
│   ├── popup/           # toolbar button window
│   ├── sidepanel/       # side panel / sidebar
│   └── options/         # settings page
├── components/
│   ├── primitives/      # button/
│   ├── selection-toolbar/
│   └── snippet-list/
├── messaging/           # the typed message list
├── storage/             # saved values: *.storage.ts
├── hooks/               # use-*.ts
├── utils/               # *.util.ts
├── styles/root.css      # colors and spacing for extension pages
└── types/
public/icon/             # 16, 32, 48, 96, 128 px icons (replace the placeholders)
wxt.config.ts            # name, permissions, shortcuts, per-browser settings
web-ext.config.ts        # how `npm run dev` opens the browser
.output/                 # built extensions (not committed)
```

WXT reads `entrypoints/` itself: adding `entrypoints/newtab/index.html` gives you a new-tab page, no manifest editing. See the [entrypoints list](https://wxt.dev/guide/essentials/entrypoints.html).

## How the Parts Talk

An extension is several programs that cannot share variables:

```text
popup / side panel / options ──sendMessage(name, data, tabId)──▶ content script (in the page)
background ─────────────────────sendMessage(name, data, tabId)──▶ content script
all of them ◀── storage: read, write and watch the same saved values ──▶ all of them
```

* **Messages** are for asking a page something (`getSelection`). Add the name to `messaging/index.ts` and TypeScript checks every call.
* **Storage** is for anything that must survive or be shared. Do not keep state in a variable in `background.ts`: the browser shuts it down when idle.

## Where Do I Put...

| I want to... | Do this |
| ------------ | ------- |
| Run something on certain sites | `matches` in `entrypoints/content/index.tsx`, and in `permissions` only what you need |
| Show UI on a page without style clashes | Follow the shadow root pattern in `entrypoints/content/index.tsx` |
| Call my own API | `fetch` from the background or popup, and add the site to `host_permissions` in `wxt.config.ts`. Keep secrets on your server: anything in the extension can be read |
| Change a setting | Add the field to `Settings` in `types/`, the default in `storage/settings.storage.ts`, a control in `entrypoints/options/App.tsx` |
| Act when a tab changes | `browser.tabs.onUpdated` in `background.ts` |
| Use something Chrome-only | `if (import.meta.env.CHROME)` (also `FIREFOX`, `EDGE`, `SAFARI`) |

## Cross-Browser Notes

* **Manifest V3 everywhere.** WXT would build Firefox as V2 by default; `wxt.config.ts` sets V3 for all.
* **Side panel:** Chrome and Edge show a side panel, Firefox a sidebar. WXT writes the right manifest entry and `BrowserUtil.openSidePanel()` calls the right function. Both only open from a click.
* **Firefox needs an ID** (`browser_specific_settings` in `wxt.config.ts`). It cannot change after you publish.
* **Browser pages** (`chrome://`, the web stores, Firefox's `about:`) never run content scripts. The popup tells people when that happens.
* **Safari** works on a Mac only: `npx wxt build -b safari`, then Apple's `xcrun safari-web-extension-packager` (see WXT's [publishing guide](https://wxt.dev/guide/essentials/publishing.html)). It is the least tested here: no part of this template has been run in Safari.
* Use `browser` from `wxt/browser`, never `chrome`: it works the same everywhere and returns promises.

## Trying It

`npm run dev` opens a separate Chrome profile, so your own browser is untouched. To keep logins between runs, set `chromiumProfile` in `web-ext.config.ts`.

To load a build by hand: Chrome `chrome://extensions` > Developer mode > **Load unpacked** > `.output/chrome-mv3`. Firefox: `about:debugging` > This Firefox > **Load Temporary Add-on** > any file in `.output/firefox-mv3`.

## Publishing

1. Replace `public/icon/*`, set the real `name` and `description` in `wxt.config.ts`, and **narrow `permissions` and the content script `matches`**. Reviewers ask why each one is needed.
2. Bump `version` in `package.json` for every release.
3. `npm run zip`, `npm run zip:firefox`, `npm run zip:edge`. Files appear in `.output/`.
4. Upload each to its store's developer dashboard:

| Store | Upload | Notes |
| ----- | ------ | ----- |
| [Chrome Web Store](https://chrome.google.com/webstore/devconsole) | `*-chrome.zip` | Developer registration fee. Asks for a privacy policy, a reason for each permission, screenshots |
| [Firefox Add-ons](https://addons.mozilla.org/developers/) | `*-firefox.zip` **and** `*-sources.zip` | Reviewers rebuild the bundled code from the sources zip |
| [Edge Add-ons](https://partner.microsoft.com/dashboard/microsoftedge) | `*-edge.zip` | Asks for similar listing details |

Check each store's current fees and rules before you start; they change.

To upload from the command line instead: `npx wxt submit init` (creates `.env.submit`, which is git-ignored and holds your store keys), then `npx wxt submit`.

## Conventions

* Files and folders: lowercase kebab-case with a role suffix: `selection.util.ts`, `settings.storage.ts`, `use-storage-item.ts`
* Each component gets its own folder with a `styles.css`
* Components and types: `PascalCase`; functions and variables: `camelCase`
* Utilities are exported as one object: `SelectionUtil.getText()`
* `@/` means `src/`
* WXT auto-imports `defineBackground`, `defineContentScript` and similar; everything else is imported explicitly

---

# Template Guide
_Delete this section once the project is set up._

## New Project Setup

1. Edit `package.json` (`name`, `description`) and `wxt.config.ts` (`name`, `description`, Firefox `id`) **before** installing.
2. `npm install` (Node 22 or newer), then `npm run dev`.
3. In `.gitignore`, uncomment `.env*` **before the first commit**.
4. Delete the sample feature you do not need (below).

## Trimming Checklist

- [ ] `entrypoints/sidepanel/` and `snippet-list/` (no side panel needed)
- [ ] `entrypoints/options/` and `settings.storage.ts` (no settings)
- [ ] `selection-toolbar/`, `selection.util.ts` and the `selection-toolbar` code in `entrypoints/content/index.tsx` (no text selection)
- [ ] The `contextMenus` permission, `commands` block and their code in `background.ts`
- [ ] `@webext-core/messaging` and `messaging/` if nothing talks to pages
- [ ] Unused `host_permissions` / `permissions` in `wxt.config.ts`
- [ ] `notes.txt`

## Changelog
See [CHANGELOG.md](CHANGELOG.md).
