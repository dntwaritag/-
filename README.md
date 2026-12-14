# Denys Ntwaritaganzwa, portfolio website

**Live site: https://dntwaritag.github.io/-/**

Next.js static site. All text lives in `content/`, so you rarely touch code.

## Add a new project

**In the browser (no setup):** on GitHub open `content/projects`, choose *Add file*, copy the text of `_TEMPLATE.md`, name the file like `my-project.md`, fill it in, set `draft: false`, and commit. If GitHub Pages deployment is on, the site updates by itself.

**On your computer:** `npm run new-project -- "My project"`, edit the new file, set `draft: false`.

| Field | What it does |
|---|---|
| `title`, `summary`, `areas`, `tech` | Required (`year` is optional) |
| `featured: true` | Large entry with its own case study page, built from the text below the header |
| `order` | Lower numbers appear first |
| `repo`, `demo` | Links, leave `""` to hide |
| `image`, `imageAlt` | Put the file in `public/figures/`, write `/figures/name.webp` |
| `highlights` | List of `value` and `label` pairs (see the malaria file) |
| `draft: true` | Hidden |

New `areas` become filter buttons automatically. If a required field is missing, the build stops and names the file.

## Other updates

- **Research:** add a file in `content/research/`. `status` is `published`, `preprint`, `submitted` or `ongoing`.
- **Profile, experience, education, skills, contact:** `content/profile.yaml`.
- **CV:** edit `cv/cv.tex`, run `python3 scripts/make-cv.py` (needs LaTeX, or compile it on overleaf.com), then commit `public/cv.pdf` (US letter) and `public/cv-a4.pdf` (Europe). It does not update from `profile.yaml`.

## Run it

Needs Node 20.9 or newer.

    npm install
    npm run dev        # http://localhost:3000
    npm run build      # static site in out/

## Deploy

Hosted free on GitHub Pages from this repository. Every push to `main` rebuilds and publishes it (`.github/workflows/deploy.yml`).

**Custom domain:** Settings > Pages > Custom domain, add the DNS records GitHub shows at your registrar, then tick *Enforce HTTPS* and run the workflow once more.

## This repository is public

Do not commit phone numbers, ID numbers, passwords, tokens or unpublished research details.
