# Denys Ntwaritaganzwa, portfolio website

Next.js static site. All text lives in `content/`, so you rarely touch code.

## Add a new project

**In the browser (no setup):** on GitHub open `content/projects`, choose *Add file*, copy the text of `_TEMPLATE.md`, name the file like `my-project.md`, fill it in, set `draft: false`, and commit. If GitHub Pages deployment is on, the site updates by itself.

**On your computer:** `npm run new-project -- "My project"`, edit the new file, set `draft: false`.

| Field | What it does |
|---|---|
| `title`, `summary`, `year`, `areas`, `tech` | Required |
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
- **CV:** `pip install reportlab pyyaml`, then `python3 scripts/make-cv.py`, then commit `public/cv.pdf`. It does not update on its own.

## Run it

Needs Node 20.9 or newer.

    npm install
    npm run dev        # http://localhost:3000
    npm run build      # static site in out/

## Deploy (GitHub Pages, free)

0. First time only, put the deploy workflow in place (it is kept in `docs/` until you move it):

       mkdir -p .github/workflows && mv docs/github-pages-workflow.yml .github/workflows/deploy.yml

1. The repository must be **public**. Naming it `dntwaritag.github.io` gives the address https://dntwaritag.github.io; any other name gives https://dntwaritag.github.io/name/.
2. Commit and push to `main`.
3. On GitHub: **Settings > Pages > Source: GitHub Actions**.
4. **Actions** tab: open "Deploy site" and use *Run workflow* if it has not already run.

Every later push to `main` updates the site. The address and link previews are set automatically.

**Custom domain:** Settings > Pages > Custom domain, add the DNS records GitHub shows at your registrar, then tick *Enforce HTTPS* and run the workflow once more.
