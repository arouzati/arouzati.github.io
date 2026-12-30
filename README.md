# arouzati.github.io

My personal site: the apps I'm building, selected GitHub projects, what I'm working on now, and how to reach me.

Plain HTML, CSS and a little JavaScript. No build step, no framework, no tracking.

## What's in here

| File | What it is | Edit it? |
| --- | --- | --- |
| `content.js` | **All the content**: apps, projects, the Now list, email and social links | **Yes, this is the one** |
| `index.html` | Page layout, plus the hero, "How I build" and About text | Only to change those three sections |
| `styles.css` | Colors, fonts, spacing. The palette is a Persian rug: madder red, indigo, saffron, undyed wool | Only to change the look |
| `main.js` | Turns `content.js` into the cards on the page | No |
| `motion.js` | Small interactions: header on scroll, nav marker, phone tilt, copy email | No |
| `rug.js` | Weaves the little rug in the hero, knot by knot. Click it for a new one | No |
| `themes.css` | Three more palettes, after three classic rugs: Nain (teal and ivory), Isfahan red, Isfahan star (ivory and sky blue) | Only to change the look |
| `theme.js` | Keeps track of the site's look. It opens as Isfahan; clicking the hero rug moves to the next look. To give each visit a different starting look, change START to "rotate" at the top of the file. Preview one with `?theme=isfahan`, `nain`, `crimson` or `star` | No |
| `apps/<name>/index.html` | Each app's own page. The words come from `content.js` | No, edit `content.js` |
| `app-page.js` | Builds those app pages from `content.js` | No |
| `404.html` | The "page not found" page | Rarely |
| `images/` | Screenshots, the share image (`og.png`), the phone icon | Add screenshots here |
| `favicon.svg` | Browser tab icon | Rarely |
| `.nojekyll` | Tells GitHub Pages to serve the files as they are | Don't delete |

## See it on your computer

Double-click `index.html`. It opens in your browser, and that's all you need for checking content.

To test the 404 page as well, run a tiny local server from this folder:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000 (press Ctrl+C in the terminal to stop it). The app pages (`/apps/zoor/` and so on) also need this server, because they use paths from the site's root.

## Update the content

Open `content.js`, change the text between the quotes, save and refresh the browser.

**Update "Now" (do this monthly).** Change `updated` and the lines in `items`.

**Add an app or project.** Copy a whole `{ ... },` block inside `apps`, `extensions` or `projects`, paste it after the last one and edit it. Every card should answer four things: what it is, who it's for, its status and one honest next step.

**Give an app its own page.** Add `slug: "name"` to it in `content.js`, plus `features`, `timeline` and `nextLong` (see Zoor for the shape). Then copy the folder `apps/zoor/` to `apps/name/` and, in its `index.html`, change `data-app="zoor"`, the title, the description and the address. `nameFa` and `meaning` are optional: a Persian name shown in calligraphy, and a line on what it means.

**Status** must be one of `"Live"`, `"In development"`, `"Beta"`, `"Experiment"` or `"Archived"`.

**Add a screenshot.**
1. Put the image in `images/`. A phone screenshot works best. Keep it under about 200 KB; on a Mac, Preview > Tools > Adjust Size, around 640 px wide, does it.
2. Set `screenshot: "images/your-file.jpg"`.
3. Set `screenshotAlt` to one sentence describing what's on screen.

With `screenshot: ""` the card shows a "Screenshot coming" placeholder. Never use a mock-up in its place.

**Live totals card.** QuietSync's card draws itself from the real totals at `liveStats`, and stays hidden until they reach `liveStatsFrom` ad breaks (50). To preview it with sample numbers, open `http://localhost:8765/?stats=sample`.

**Add a picture to a project card.** Projects can have an optional square image (`image` and `imageAlt`), shown at the top of the card. Use `image: ""` for none. If the file is missing, the card simply shows no picture.

**Common mistake.** If the cards disappear, a comma or quote is missing in `content.js`. Open the page, right-click > Inspect > Console, and the error names the line.

## Publish on GitHub Pages (first time)

1. On GitHub, click **New repository**, name it exactly **`arouzati.github.io`**, make it **Public** and create it.
2. Upload the files. Either:
   - **In the browser:** click **uploading an existing file**, drag in everything in this folder (including the `images` folder) and click **Commit changes**. `.nojekyll` is hidden in Finder: press Cmd+Shift+. to show it, or create it on GitHub with **Add file > Create new file**, named `.nojekyll` and left empty.
   - **Or with git, from this folder:**
     ```bash
     git init && git add . && git commit -m "First version of my site"
     git branch -M main
     git remote add origin https://github.com/arouzati/arouzati.github.io.git
     git push -u origin main
     ```
3. In the repo, go to **Settings > Pages**. Under "Build and deployment", choose **Deploy from a branch**, then **main** and **/ (root)**, and click Save.
4. Wait a minute or two and open **https://arouzati.github.io**.

Zoor is at https://arouzati.github.io/lift-log/, served from the `lift-log` folder here, because its own repo is private. After changing Zoor, run `./update-zoor.sh`, then commit and push this repo. Keep that address: people's workouts are saved in their browser under it.

## Publish changes later

Edit `content.js` right on GitHub (open the file, click the pencil icon, edit, **Commit changes**), or edit locally and run:

```bash
git add . && git commit -m "Update Now" && git push
```

The live site updates in about a minute. Browsers can keep the old CSS and JS files for up to 10 minutes. To make everyone get the new ones right away, raise the `?v=3` number on the file links in each page (`index.html`, `404.html` and the three `apps/<name>/index.html` pages).

## Custom domain (later)

Buy the domain, then in **Settings > Pages > Custom domain** enter it and follow GitHub's DNS instructions. Nothing in the site needs rebuilding. Afterwards, update the `https://arouzati.github.io/` URLs in the `<head>` of `index.html` (canonical, `og:url`, `og:image`).

## Before launch checklist

- [x] Zoor screenshot (captured from the live app)
- [x] Email and social links
- [x] Photo decision: none for v1
- [x] Domain decision: arouzati.github.io for now
- [x] Goftegoo screenshot (Translate tab)
- [ ] Instagram: the account is private and its bio mentions banking. Fine if intended.
- [ ] After publishing, paste the URL into a message to yourself to check the share preview

## Ideas for v2

1. **Build log.** Short dated posts ("shipped X, learned Y") once you've posted a few updates elsewhere.
2. **Goftegoo waitlist.** Once there's a demo, replace "Follow the build" with a simple signup.
3. **One page per app.** A page per app with more screenshots, a changelog and the next milestones, so each can be shared on its own.

Also on the later list: a "uses" page, a press kit, testimonials (only real ones).
