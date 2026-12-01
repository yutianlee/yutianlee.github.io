# Yutian Li’s research website

A static site for mathematics research and AI4Math. Each of the six research areas has its own page, with introductory notes and links to papers. The home-page annulus figure is computed from a Dirichlet eigenfunction.

The site is published at [yutianlee.github.io](https://yutianlee.github.io/). GitHub Actions builds and publishes the static pages on pushes to `main`.

## Preview and edit

Install Node.js 22 or later to rebuild the site. From this folder, run:

```sh
npm ci
npm run build
npm run preview
```

Open [http://127.0.0.1:4173/](http://127.0.0.1:4173/). Refresh the browser after rebuilding.

| To change | Edit |
| --- | --- |
| Name, affiliation, email, or academic profiles | `content/profile.json` |
| Research area introductions and themes | `content/areas.json` |
| Paper titles, coauthors, venues, and URLs | `content/publications.json` |
| Research project pages and their GitHub repositories | `content/projects.json` |
| Paths to manuscript PDFs, LaTeX and supporting files in the paper repositories | `content/paper-assets.json` |
| Research and AI4Math notes | `content/notes/` |
| Typography, colors, and layout | `source/assets/site.css` |

`dist/` is rebuilt from source. Keep your edits in `content/`, `source/`, or `scripts/`.

## Add a research note

Create a Markdown file such as `content/notes/weyl-law-on-a-rectangle.md` with a unique, hyphenated filename. The filename becomes the URL.

```markdown
---
title: "Weyl’s law on a rectangle"
area: spectral-theory
summary: "How lattice points count the Dirichlet modes of a rectangle."
references: [polya-shells]
---

On the unit square, the Dirichlet eigenvalues are $\pi^2(m^2+n^2)$
for positive integers $m$ and $n$.
```

Use an area ID from `content/areas.json`, or use `ai4math` for an AI4Math note. Add `date: YYYY-MM-DD` to order a dated note, or `featured: true` to make it eligible for the home page. `references` is optional and uses IDs from `content/publications.json`. For inline formulas, use single dollar signs. Put a display formula between two lines containing double dollar signs. The build renders formulas with locally served KaTeX assets.

For a new paper, append a record in `content/publications.json`. Set `type` to `Journal article` or `Preprint`. Put all applicable area IDs in `areas`, use a `project` ID from `content/projects.json`, and add short paragraphs to `results` explaining the main findings. An optional `arxiv` or `openText` link appears alongside the main publication URL. Related papers can use the same project ID.

Place the paper PDF and its source package in that project's GitHub repository, then add their repository-relative paths to `content/paper-assets.json` under the paper ID. The supported fields are `pdf`, `latex`, `code`, and `version`. After checking the site with `npm run build`, commit and push the source changes to `main` to publish them. New notes and papers appear on their area pages automatically.

## Host on a Linux VPS with Caddy

1. Point your domain’s A record to the VPS. Add an AAAA record if you are serving the domain over IPv6. Allow inbound TCP on ports 80 and 443.
2. Install [Caddy](https://caddyserver.com/docs/install) for your distribution. Create a dedicated document root, for example `/var/www/yutian-li`, and give the Caddy service read access.
3. Upload the **contents** of `dist/` to that directory. The file `index.html` should be directly inside the document root. You can upload through SFTP or use `rsync -a dist/ login@vps:/var/www/yutian-li/` from an rsync-capable shell with write access to the destination.
4. Replace `math.example.org` in `Caddyfile.example` with your domain. Add the resulting block to `/etc/caddy/Caddyfile`, then validate and reload the service.

   ```sh
   sudo caddy validate --config /etc/caddy/Caddyfile --adapter caddyfile
   sudo systemctl reload caddy
   ```

5. Visit your domain over HTTPS. With public DNS and the ports above configured, [Caddy manages the TLS certificate](https://caddyserver.com/docs/automatic-https).

For later updates, rebuild locally and sync `dist/` to the same document root. If you retire a page, remove its old file from the document root as part of the update. The VPS serves the finished HTML, CSS, fonts, and images. Node.js runs when you build locally.

## Annulus illustration

The radius ratio is 0.36 and the angular index is 3. The supplied image uses the first radial Dirichlet mode with those parameters. To recreate it and the favicon, run `python scripts/render-eigenmode.py` with NumPy and SciPy installed. The website build uses the supplied PNG files.
