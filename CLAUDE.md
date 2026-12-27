# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this repo is

A plugin repository for the vBook reader app (not an application). There is no build, lint or test tooling. The repo is a set of published plugin zips plus two index files that vBook downloads over raw.githubusercontent.com.

- `plugin.json`: index of normal-content plugins. `plugin18.json`: index of 18+ plugins. `repository.json` lists both for vBook.
- Each index is `{ metadata, data: [ {name, author, path, version, source, icon, description, type, locale, tag?} ] }`. `path` and `icon` are absolute `https://raw.githubusercontent.com/TheVinhLy/vbook/main/...` URLs, so moving or renaming a plugin directory breaks installed users unless the index is updated too.
- Plugins live at `plugins/<type>/<slug>/` (normal) or `18/<type>/<slug>/` (18+). A directory holds `plugin.zip` and `icon.png`. `<type>` is novel, chinese_novel, comic, video, audio, news, forum, tts or translate.
- Most plugins were merged from community repos (duongden, Darkrai9x, seyah24, and others listed in README.md), deduplicated by source domain keeping the highest version. Only `plugin.zip` is stored for them, not the source. Some are encrypted (`"encrypt": true`) and cannot be edited.
- Only four plugins have readable source checked in next to the zip: `plugins/novel/{vivutruyen,webnovelvn,truyenhh,monkeydd}/` (`plugin.json` + `src/*.js`).

## Working on plugins

`plugin.zip` is a build output of the source files, and nothing regenerates it automatically. After editing `src/*.js` or `plugin.json` in one of the four source-bearing plugins, rebuild the zip with `plugin.json`, `icon.png` and `src/*` at the zip root-relative paths `plugin.json`, `icon.png`, `src/<file>.js`. Then bump `version` in both the plugin's `plugin.json` and its entry in `plugin.json`/`plugin18.json` at the repo root, or vBook will not offer the update.

Adding a plugin: put the zip and icon in the right directory, add an entry to the matching index, and use the 18+ index when the site is adult content (tag `nsfw`). Check the domain is not already present in either index.

Plugin script conventions (vBook JS runtime, not Node):
- `plugin.json` has `metadata` (name, author, version, source, regexp, locale, type, language) and `script` mapping roles (home, genre, detail, search, page, toc, chap) to files in `src/`.
- Each script defines `execute(...)` and returns `Response.success(data, next)`. `home` and `genre` return `{title, input, script}` entries that route to a list script (here `gen.js`) with `input` as url and `next` as the page cursor. Empty `next` stops paging.
- Helpers available: `fetch(url, {queries, method, headers, body})`, `.html()/.text()/.json()`, `Html.parse`, jsoup selectors, `load("file.js")` to share code (each plugin keeps a `config.js` with `BASE_URL`).
- `page` returns the list of TOC page URLs when the TOC is paginated, and `toc` is then called per page URL.

Per-site notes for the four plugins:
- Avoid `.parent()`, `.clone()` and `nextElementSibling` in scripts: no other plugin in the repo uses them and vBook rejected search scripts that did. Iterate a container selector and call `.select()` inside it instead. `gen.js`/`search.js` wrap their logic in try/catch and return `Response.error`.
- All four plugins fetch through `get()` in `config.js` (browser User-Agent; truyenhh returns HTTP 429 to the okhttp UA) and strip affiliate ads (Shopee, Lazada, TikTok) in `chap.js` via `cleanAds`. List parsing shared by `gen.js` and `search.js` lives in `list.js`. Local test harness is not in the repo.
- truyenhh: chapter list is paginated with `?tc=N`, page count read from `.chuong-nav .cn-info`.
- webnovel.vn: chapter list pages are `<story>/<n>/`, content is `#chapter-c`.
- monkeydd: from chapter 2 the page shows a Shopee gate (`.actcl`) and keeps the real text hidden in `.actac`; `chap.js` drops the gate and reads `.actac`. Chapter text is obfuscated with empty `<span class="hash">` elements whose words come from `.hash:before { content: "..." }` rules in the page CSS. `chap.js` rebuilds the text from those rules.
- vivutruyen: TOC is on the story page and listed newest first, so `toc.js` reverses it.

Testing a plugin means running it inside vBook (developer mode, see duongden/vbook README) or the VS Code vbook-extension-maker. The only checks available locally are `node --check src/<file>.js` for syntax and `fetch`ing the target site to confirm selectors.

## Git

Default branch is `main`. Commit messages are free-form English.
