# Adugna Necho Mulatu — Academic Website

Personal academic website for research, publications, professional experience, fellowships, training, and courses taught.

The top navigation opens one content page at a time (About, Experience, Research, Projects, Publications, or Contact). Browser Back and Forward work between pages; the site logo returns to Home.

## Run locally

Requirements: Node.js and npm.

```powershell
cd client
npm install
npm run dev
```

Vite prints the local development URL in the terminal.

## Validate and build

Run these commands from `client/`:

```powershell
npm run lint
npm run build
npm run preview
```

The production build is written to `client/dist/`.

## Deploy on Vercel

The project is connected to the private [GitHub repository](https://github.com/adugnaNecho/personal-website) and deploys from the `master` branch.

Vercel project settings:

- Root directory: `client`
- Framework preset: Vite
- Build command: `npm run build`
- Output directory: `dist`

Live deployment: [personal-website-rho-eight-14.vercel.app](https://personal-website-rho-eight-14.vercel.app)

The custom domain `www.aduce.com` is attached to the Vercel project, but requires DNS configuration before it will resolve. The current Vercel record is:

| Type | Host | Value |
| --- | --- | --- |
| CNAME | `www` | `c2d98007d6bf7c22.vercel-dns-017.com.` |

Replace existing `A`/`AAAA` records for `www` with this CNAME at the DNS provider. Leave apex and mail records unchanged. Check Vercel's domain settings for the latest DNS requirements.

## Manage website content

The site includes a Sanity content editor at `/admin`. The editor requires a Sanity project and sign-in; only members of that Sanity project can publish changes. Do not put a Sanity write token in the website or Vercel frontend environment variables.

### One-time setup

1. Create a Sanity project and a **public-read** `production` dataset in [Sanity Manage](https://www.sanity.io/manage). Add your account as a project member with an Editor or Administrator role; the public website needs anonymous read access to published content.
2. In the Sanity project API settings, allow these origins for the Studio:
   - `http://localhost:5173`
   - `https://personal-website-rho-eight-14.vercel.app`
   - `https://www.aduce.com` once its DNS is working
   Enable credentials for these origins if the settings provide that option.
3. In `client/`, copy `.env.example` to `.env.local` and set `VITE_SANITY_PROJECT_ID` to your project ID. Keep `VITE_SANITY_DATASET=production`.
4. Add the same variables under Vercel → Project Settings → Environment Variables, then redeploy:
   - `VITE_SANITY_PROJECT_ID` = your Sanity project ID
   - `VITE_SANITY_DATASET` = `production`
5. Open `/admin` on the deployed site, sign in with your Sanity member account, open **Portfolio**, and publish the prefilled initial content. The public website uses published content; drafts remain unpublished.

For local editing, run the site with `npm run dev` from `client/` and visit `http://localhost:5173/admin`. The editor lets you update the profile and portrait, education, experience, fellowships, courses, training, research areas, projects, and publications; list items can be added, reordered, or removed. Publishing updates the live site without editing source files.

## Content and assets

- `src/defaultPortfolio.js` provides the built-in content shown until Sanity is configured or if the live content API is unavailable.
- `sanity/schemas.js` defines fields and validation for the content editor.
- `src/index.css` contains the site styling and responsive layouts.
- `public/adu-pic.jpg` is the profile portrait.
- The full CV PDF is intentionally not included in the repository or public site.

## Full project guide

The repository-level [README](../README.md) contains the complete guide for:

- Running the website locally
- Editing every page and field in `/admin`
- Adding portraits and profile links
- Updating education, experience, training, research, projects, and publications
- Configuring Sanity
- Setting Vercel environment variables
- Building, validating, committing, pushing, and deploying
- Troubleshooting production and CMS issues
