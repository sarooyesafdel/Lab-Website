# Lab Website

A simple static website (plain HTML + CSS, no build step). Open `index.html` in a browser to view it.

## Files

| File | What it is |
|---|---|
| `index.html` | Home: hero, about, research areas, latest news, funders |
| `research.html` | Research themes, methods, tools & data |
| `people.html` | PI, postdocs, students, staff, alumni |
| `publications.html` | Papers grouped by year |
| `news.html` | News feed |
| `join.html` | Open positions and how to apply |
| `contact.html` | Address, email, map |
| `assets/style.css` | All styling; colors are at the top |
| `assets/site.js` | Shared header, menu and footer (lab name, address, email) |

## Filling in content

1. **Lab name, address, email:** edit the `LAB` block at the top of `assets/site.js`. It updates the header and footer on every page.
2. **Page text:** replace everything in `[square brackets]`. Also update the `<title>` line at the top of each page.
3. **Images:** create an `images/` folder, then replace each `<div class="placeholder-img">…</div>` with
   `<img src="images/your-photo.jpg" alt="Description">`.
4. **Add a person, paper, or news item:** copy an existing block (there are comments marking them) and edit it.
5. **Colors:** change `--primary` and `--accent` at the top of `assets/style.css`.
6. **Add/remove a menu page:** edit the `NAV` list in `assets/site.js`.

Tip: search all files for `[` to find any placeholders you haven't replaced yet.

## Hosting

- **GitHub Pages (free):** create a repository, upload these files, then go to Settings → Pages → Deploy from branch `main` / root. The site appears at `https://<username>.github.io/<repo>/`.
- **University web server:** upload the whole folder (keeping `assets/` next to the HTML files).
- **Netlify:** drag-and-drop the folder at app.netlify.com/drop.
