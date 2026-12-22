# 6869677a.github.io — Higinio Ochoa (w0rmer)

Static GitHub Pages site. No build step: what is in this folder is what gets served.
`.nojekyll` is included so every file ships exactly as written.

## Structure

- `/` — landing page (`index.html`). On deploy this takes the place of the press
  kit that currently sits at https://6869677a.github.io/
- `/pr/` — press kit (`pr/index.html`), restyled to match the landing page:
  dark indigo and pink sakura, dropping petals, same nav and glass panels.
  All press-kit content, links, and photos preserved; photos live in `pr/img/`,
  press-kit styles in `assets/css/pr.css`
- `/blog/` — blog index, reads `blog/posts.json`. Header art:
  `assets/img/blog-header.webp`
- `/blog/<slug>.html` — one file per post
- `/blog/images/` — post images
- `/_posts/<date>-<slug>.md` — markdown source for each post
- `/sosdojo/` — Shadow of Sakura dojo landing page
- `/sosdojo/library/` — the library, where the tomes are stored. Field-manual
  PDFs in `sosdojo/library/books/` (SOS FM 00-26 through 04-26 in place).
  The sixth slot is reserved for SOS FM 05-26, Field Manual: Securing Your
  Secrets: cover at `assets/img/covers/sos-fm-05-26-securing-your-secrets.webp`,
  PDF pending drop-in at
  `sosdojo/library/books/SOS-FM-05-26-Securing-Your-Secrets.pdf` (swap the
  "PDF in the works" spans for Read/Download links when it lands). The shelf
  is meant to expand: add new tomes here as the series grows
- `/assets/` — shared CSS, JS, and cover art

## Posting to the blog

Higinio tells Wally the new blog post, and Wally adds
the post HTML (`blog/<slug>.html`), the markdown source
(`_posts/<date>-<slug>.md`), the image if there is one (under `blog/images/`
or `assets/img/`), and the new entry at the top of `blog/posts.json`, then
commits after Higinio approves. GitHub Pages is static hosting, so publishing
is just committing those files to this repo.

## Deploying

Copy this folder's contents into the root of `6869677a/6869677a.github.io` and push.
That replaces the root `index.html` (currently the press kit at
https://6869677a.github.io/) with the new landing page, and the press kit moves
to https://6869677a.github.io/pr/ in the matching sakura theme. Canonical and
OG URLs already point at the new structure (`/` landing, `/pr/` press kit,
`/blog/`, `/sosdojo/`, `/sosdojo/library/`). Nothing else in the repo needs to
change. Do not push until Higinio approves the deploy.
