# CLAUDE.md

Personal portfolio website for Vishnu Bindiganavile, hosted free on GitHub Pages (repo: `vibindi.github.io`, served at the site root).

This file is a living document. Add to it as the site grows: new pages, conventions, decisions.

## Hard constraints

- **Static only.** Plain HTML, CSS, and JavaScript. No server, no backend, no database.
- **No build step.** Files in the repo are exactly what gets served. Nothing to compile, bundle, or deploy beyond `git push` to `main`.
- **No frameworks or npm dependencies** unless there is a strong reason. If one is truly needed, vendor it into the repo (no CDN dependency for core functionality) and note it under "Decisions" below.
- **Relative paths only** for links and assets, so the site works both locally and on GitHub Pages.
- Works without JavaScript for core content (text should be readable with JS disabled). JS is for enhancement (typing effects, keyboard nav, etc.).

## Design: terminal / AI-CLI aesthetic

The site looks like a session in an AI coding CLI (think Claude Code), to signal AI experience.

- Monospace font throughout, dark background, one accent color.
- **All colors live in `:root` / `[data-theme]` in `css/style.css`.** Never hard-code colors elsewhere. Themes: green (default), amber, orange, purple, blue, red (add a theme in both the CSS and the `themes` array in `js/main.js`); switched from the status bar and remembered in `localStorage`. Semantic colors: `--ok --warn --info --err`. Spacing scale: `--s1`..`--s5`.
- Every page is a `.window` (title bar with dots + `user@portfolio: ~/route`) containing:
  1. a typed prompt line (`> show education`) with a blinking cursor (`h1.prompt`, text in `data-typed`),
  2. a `.thinking` spinner (shown by JS briefly),
  3. a `.reveal` block with tool-call lines (`● Read(file)` / `⎿ result`, classes `.tool` / `.tool-out`) followed by the content.
- Bottom `.statusbar` shows decorative metrics (model name, ctx, latency; these are fake and playful) and the theme button.
- **Top menu bar:** centered, on every page, one entry per route, current page marked with `aria-current="page"` (no JS needed). Press 1-N to jump to a route.
- **GitHub icon** (`.gh-link`, inline SVG) centered in the bottom `.statusbar` on every page (the status bar is a 3-column grid: left | icon | right), outside the `<nav>` so it isn't counted by the 1-N shortcuts. Links to https://github.com/vibindi in a new tab. Duplicated per page like the menu.
- Respect `prefers-reduced-motion` (no typing, no blinking, no transitions). Keep responsive, keyboard accessible, good contrast.

## Component classes (in `css/style.css`)

Use these instead of writing new one-off styles:
`.window` `.card` `.grid` `.tag` `.badge` (`.ok .warn .info .err`) `.callout` (`.ok .warn .err`) `.table` `.code-block` `.entry` (timeline item) `.tool` / `.tool-out` `.dim` `h3.sub` (sub-heading inside an `h2` section; used on the Skills page, where each `h2` category is split into `h3.sub` groups of `.tag`s; an item may appear in more than one group).

If a new element is needed, add a component class here and list it above.

## Routes

| Menu label      | File              |
| --------------- | ----------------- |
| About Me        | `index.html`      |
| Work Experience | `experience.html` |
| Education       | `education.html`  |
| Skills          | `skills.html`     |
| Dev Tools       | `dev-tools.html`  |

Content is placeholder for now. Each new route needs a new HTML file **and** a menu entry on every page.

## Adding skills (`skills.html`)

When the user says "add X, Y, Z" without saying where, categorize each item yourself and tell them where each went (and flag judgment calls). Don't ask first unless an item is truly ambiguous.

Structure: four `h2` categories, each split into `h3.sub` groups, each group a `<div>` of `<span class="tag">` items.

| Category (`h2`)       | What belongs                                                        | Current sub-groups (`h3.sub`)                                              |
| --------------------- | ------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| Programming Languages | Languages, including query languages like SQL                       | Backend, Data Science, Frontend                                            |
| Tools                 | Software, platforms, runtimes, databases, infra you use             | AI & LLM, MLOps & DevOps, Big Data, Databases, Development, Analytics & Simulation |
| Libraries             | Code libraries and frameworks you import or build on                | Data Science, Deep Learning, AI & LLM, Visualization, Backend, Frontend    |
| Concepts              | Techniques and ideas, not products (RAG, fine-tuning, simulation)   | Generative AI, Statistics & Modeling, Data & Engineering                   |

Rules:
- Put each item in the best-fitting `h2` category and sub-group. An item may appear in more than one group when it genuinely fits (Python is under Backend and Data Science).
- Don't duplicate an item inside the same group; check whether it already exists before adding.
- Reuse an existing sub-group where it fits. Add a new `h3.sub` group only when nothing fits, and then add it to the table above.
- Keep the order in a group sensible (related items together). Microsoft Excel stays last in Tools.
- Use official spellings and capitalization (scikit-learn, NumPy, Node.js, PostgreSQL, matplotlib).
- If the category count on the page changes, update the `loaded N categories` tool-call line.

## Structure

```
index.html  experience.html  education.html  skills.html  dev-tools.html
css/style.css      # tokens, themes, base, components
js/main.js         # typing + spinner + reveal, theme toggle, 1-N shortcuts
favicon.ico        # 32x32 fallback of the favicon (also served at site root for browsers that request /favicon.ico)
assets/            # favicon.svg (Luffy straw hat; linked in every page head), images, resume PDF (not created yet)
CLAUDE.md
```

Each page is its own HTML file sharing `css/style.css` and `js/main.js`. The menu, window frame, and status bar markup are duplicated per page (no build step means no includes); when changing any of them, update every page.

## Conventions

- Semantic HTML, one `<h1>` per page (the prompt line), each page sets its own `<title>` and meta description.
- Each page's `<head>` has the small inline script that sets the `js` class and the saved theme before first paint. Keep it identical across pages.
- Vanilla JS, small, `defer`red. No inline styles or inline event handlers.
- Test locally by opening the files directly or with `python3 -m http.server` (use the server for anything that loads other files).

## Decisions

- Multi-page static site rather than a client-side-routed SPA: simplest on GitHub Pages (no 404 fallback tricks), works without JS, and each page is directly linkable.
- Content stays in HTML (not JSON rendered by JS) so it works without JS and needs no `fetch()`.
- Status-bar metrics are decorative, not real. A live LLM "ask" prompt is deferred: it would need an API key, which can't live in a static site.
