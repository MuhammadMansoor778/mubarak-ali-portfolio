# Mubarak Ali — Portfolio Site

A single-page portfolio built with plain HTML/CSS/JS (no build step, no
dependencies except two Google Fonts). Open `index.html` in a browser and
it works — no server required.

## File map

```
index.html      All page content/structure
css/styles.css  All styling (colors/fonts are CSS variables at the top)
js/main.js      Work-grid data, filters, lightbox, animations, form
assets/         Put images/photos here (empty for now)
```

## Things to swap in before this goes live

1. **His photo** — drop a headshot into `assets/` (e.g. `assets/mubarak.jpg`),
   then in `index.html` find the `.about-photo` placeholder (search for
   "Add photo") and replace it with `<img src="assets/mubarak.jpg" alt="Mubarak Ali">`.

2. **Real project videos** — open `js/main.js` and edit the `PROJECTS` array
   near the top. For each project, set `videoId` to the ID from a YouTube URL
   (the part after `v=`), e.g. `videoId: "dQw4w9WgXcQ"`. Cards without a
   `videoId` show a "Video coming soon" badge and a friendly placeholder
   when clicked — nothing is broken, it just needs real links. You can also
   add/remove/rename entries in that array; the grid re-renders automatically.
   If you'd rather use real thumbnail *images* instead of the gradient
   placeholders, replace `<div class="work-thumb thumb-N">` in the generated
   card (in `main.js`) with an `<img>` tag.

3. **Tools list** — the scrolling strip (Premiere Pro, After Effects,
   Photoshop, Illustrator, DaVinci Resolve, CapCut) is a reasonable guess for
   a video editor's toolkit. Confirm with Mubarak and edit the `.marquee-track`
   list in `index.html` (it's listed twice, back-to-back, so the scroll loops
   seamlessly — edit both).

4. **Testimonials** — the three reviews (Emily Johnson, Adam Carter, Jessica
   Moore) came from his draft and read like generic template placeholders,
   not confirmed real clients. Replace them with real quotes in the
   `#testimonials` section of `index.html`, or delete the section if there
   aren't any yet.

5. **Social links** — the Instagram/Facebook/Upwork icons in the contact
   section currently link to `#`. Add his real profile URLs in `index.html`
   (search for "social links are placeholders").

6. **Contact info** — his email and phone from the draft are already wired
   in (`mobiali960@gmail.com`, `+92 314 4947644`). Double check these are
   current and OK to publish before the site goes live.

## Running it locally

Just double-click `index.html`, or for a local dev server (recommended, so
relative paths behave exactly like they will online):

```bash
npx serve .
```

## Deploying (free options)

- **Netlify Drop**: go to https://app.netlify.com/drop and drag the whole
  project folder in. Instant live URL.
- **GitHub Pages**: push this folder to a GitHub repo, then enable Pages in
  the repo settings (Settings → Pages → deploy from the `main` branch).
- **Vercel**: `npx vercel` from inside this folder.

Any of these give a free `*.netlify.app` / `*.github.io` / `*.vercel.app`
URL; a custom domain can be pointed at any of them later.
