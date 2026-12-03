# Adugna Necho Mulatu — Academic Website

Personal academic website for research, publications, professional experience, fellowships, training, and courses taught.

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

## Content and assets

- `src/App.jsx` contains the profile, education, work history, courses, fellowships, training, and selected publications.
- `src/index.css` contains the site styling and responsive layouts.
- `public/adu-pic.jpg` is the profile portrait.
- The full CV PDF is intentionally not included in the repository or public site.
