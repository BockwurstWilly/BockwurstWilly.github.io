# BockwurstWilly Labs

Landing page for all of BockwurstWilly's game projects: https://bockwurstwilly.github.io/

Plain HTML/CSS with a little JavaScript, no build step.

- **Add or change a project:** edit `projects.js` (one block per project, with screenshots in `img/`), then run
  `node tools/prerender.mjs`. It writes the project list into `index.html` as plain HTML, so search engines and
  visitors without JavaScript see every project. `main.js` reuses that markup; if it is out of date, `main.js` builds
  the list from `projects.js` instead.
- **Search:** `sitemap.xml` lists the pages; add new subpages there. Google Search Console is verified with
  `google54250e183dcdfc5a.html` – keep that file.
- **Downloads:** each Download button reads the latest GitHub release when the page loads. If the API can't be reached, the button links to the project's releases page.
- **Fonts:** Inter and Newsreader, served from this repo (SIL Open Font License, `fonts/OFL.txt`).

Made by BockwurstWilly using generative AI
