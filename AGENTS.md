# AGENTS.md – notes for AI coding tools

This site is edited with several AI tools. Keep to these rules, whichever tool you are:

- **Credits:** "Made by BockwurstWilly using generative AI" – in the footer, the meta description and every project
  page. Never name a specific AI tool or vendor in the published pages; the commit history may.
- **No third-party distribution sites** are named on the site (no logos, no "presented by", no thanks).
- **Projects:** edit `projects.js`, then run `node tools/prerender.mjs` and check that `index.html` contains the new
  text. The release asset is matched by the `asset` regex – it must not match the `.sha256` file.
- **Cache counters:** raise `?v=N` in `index.html` whenever `projects.js`, `main.js` or `style.css` change.
- **Sub pages:** own folder with `index.html` (title, meta description, canonical, JSON-LD), add it to
  `sitemap.xml` and link it from the project card ("Project page"). Keep `google54250e183dcdfc5a.html`.
- **Images:** launcher screenshots in English, without the Windows frame, JPG.
- **Before editing:** `git pull` – other tools may have pushed. Texts on the site are English.
- **Publishing:** commit and push only with the owner's explicit OK; afterwards wait for the Pages run and check the
  live page. No working notes in this repository (they stay local).
