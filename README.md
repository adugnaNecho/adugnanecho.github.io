# Adugna Necho Mulatu — Personal Academic Website

This repository contains the React/Vite academic website at
https://adugnanecho.github.io.

The website includes:

- Home
- About and education
- Professional experience
- Fellowships and visits
- Courses taught
- Professional training
- Research areas
- M.Sc. students and Ph.D. students
- Conference participation, submissions, and forums
- Projects and initiatives
- Publications
- An inline academic CV generated from the current published portfolio content
- Contact details and professional profile links
- A browser-based `/admin` content editor powered by Sanity

## Technology stack

- React 19
- Vite 8
- Tailwind CSS 4
- Sanity Studio
- Sanity hosted content
- GitHub Pages hosting through GitHub Actions
- GitHub source control

## Repository structure

```text
adugnanecho.github.io/
|-- client/
|   |-- public/                 # Public files, including adu-pic.jpg
|   |-- sanity/
|   |   `-- schemas.js          # Sanity content fields and validation
|   |-- src/
|   |   |-- App.jsx             # Website pages and layout
|   |   |-- Admin.jsx           # /admin route setup
|   |   |-- AdminStudio.jsx     # Sanity Studio integration
|   |   |-- Root.jsx            # Chooses the website or /admin route
|   |   |-- defaultPortfolio.js # Default/fallback content
|   |   |-- index.css           # Styling and responsive layouts
|   |   |-- sanityClient.js     # Fetches published Sanity content
|   |   `-- main.jsx
|   |-- .env.example
|   |-- sanity.config.js
|   |-- package.json
|   `-- README.md
|-- .gitignore
`-- README.md
```

## Prerequisites

Install:

- Node.js 20 or newer
- npm, included with Node.js
- Git
- A Sanity account for content editing

## Clone and run locally

```powershell
git clone https://github.com/adugnaNecho/adugnanecho.github.io.git
cd adugnanecho.github.io\client
npm install
npm run dev
```

Open the URL printed by Vite, normally:

- Website: http://localhost:5173
- Admin: http://localhost:5173/admin

Stop the development server with `Ctrl+C`.

## Local environment variables

From `client/`, create `.env.local`:

```text
VITE_SANITY_PROJECT_ID=your-sanity-project-id
VITE_SANITY_DATASET=production
```

Use [Sanity Manage](https://www.sanity.io/manage) to find the project ID.
Do not add a Sanity write token or secret credential to this file.
The frontend uses public read access to display published content.

If Sanity is not configured, the website displays the content in
`client/src/defaultPortfolio.js`.

## Edit website content in the Admin

Open:

- https://adugnanecho.github.io/admin
- or http://localhost:5173/admin locally

Sign in with a Sanity account that is a member of the configured Sanity project.
Open **Portfolio** in the left sidebar. There is normally one document named
**Portfolio**; edit and publish it rather than creating a second portfolio document.

### Profile and homepage

Use **Profile and homepage** to edit:

| Field | Public location |
| --- | --- |
| Name | Header, footer, contact card |
| Professional title | Metadata and fallback profile content |
| Institution | Contact card |
| Postdoctoral institution | Profile content |
| Location | Home location and contact card |
| Email | Contact email button |
| Portrait | Header and fallback portrait |
| Portrait URL (fallback) | Portrait fallback path or external URL |
| Portrait description | Accessible image description |
| Short introduction label | Text shown above the homepage headline |
| Homepage headline | Main homepage heading, first line |
| Headline highlight | Colored portion of the homepage heading |
| Homepage introduction | Homepage description |
| Hero caption | Fallback or supporting profile text |
| Hero caption detail | Fallback or supporting profile text |
| About introduction | First paragraph on the About page |
| About paragraphs | Additional paragraphs on the About page |
| Institution credential | Institution credential strip |
| Discipline credential | Discipline credential strip |
| Research-domain credential | Research-domain credential strip |
| Professional profile links | Contact-page list of external links |
| Google Scholar profile URL | Publications-page link |

### Curriculum vitae

Open **CV** from the website navigation or Home menu to read the academic CV
on the website. It is generated from the current published portfolio, so
changes made in Sanity appear on the CV page. It includes profile and contact
details, education, experience, fellowships, research areas, projects,
publications, teaching, training, awards, advisees, and academic activities.

For portrait uploads:

1. Open **Portrait**.
2. Upload the image.
3. Set the portrait description.
4. Publish.

The image should be a clear portrait with reasonable resolution. The
`public/adu-pic.jpg` file remains the fallback image.

### Award

Edit the **Award** title and description. This appears in the About page.

### Education

Use **Education** to add or reorder degrees. Each education item contains:

- Period
- Degree
- Institution

Example:

```text
Period:      2008-2013
Degree:      BSc in Computer Engineering
Institution: Adama Science and Technology University
```

Use the array's add and drag controls to add or reorder entries.
Put the most recent degree first for the intended display order.

### Professional experience

Use **Professional experience**. Each entry contains:

- Role
- Organization
- Period
- Description

Keep roles and organizations consistent and use plain text in descriptions.

### Fellowships and visits

Use **Fellowships and visits**. Each entry contains:

- Name
- Organization
- Period

### Courses taught

Use **Courses taught** to maintain a simple ordered list of course names.
Add one course per array item and remove outdated entries.

### Training and workshops

Use **Training and workshops**. Each entry contains:

- Name
- Period

### Research areas

Use **Research areas**. Each entry contains:

- Title
- Description
- Icon:
  - Wireless
  - Network
  - AI
  - Embedded systems
- Tags

To add a tag, add an item to the tags array. Tags are shown as labels under the
research card.

### Students and mentees

Use **M.Sc. students** and **Ph.D. students** to maintain separate graduate student
lists. **Students and mentees** remains available for other mentees or legacy
entries. Each entry can include a name, status, program or degree, period,
research area, project or research topic, description, and public
profile/project URL. The
Students page shows these groups even before entries are added. Only publish
student details and links that they have agreed to make public.

## Academic activities

Use **Conference participation**, **Conference and journal submissions**, and
**Forum participation** to add academic activities. Each item supports a title
or event, details, role/contribution, date or period, location, status, and a
public URL. These lists appear under **Academic Activities** in the site menu.

### Projects

Use **Projects**. Each entry contains:

- Name
- Subtitle
- Description
- Period
- Status

Status is also displayed as a label. Use a short value such as `Research`,
`Consultancy`, `Software project`, or `Proposal - pending funding`.

### Publications

Use **Publications**. Each entry contains:

- Title
- Journal or conference
- DOI
- Google Scholar citation ID

The site creates a DOI link when DOI is present. Otherwise, it creates a
Google Scholar citation link when the citation ID is present. The title remains
plain text if neither value is available.

Enter DOI without a leading `https://doi.org/` if possible.

### Professional profile links

In **Professional profile links**, each link contains:

- Label
- URL

Examples:

```text
Label: Bahir Dar University profile
URL:   https://www.bdu.edu.et/example-profile
```

Use full URLs beginning with `https://`.

## Publish and preview changes

Sanity distinguishes drafts from published content:

1. Edit fields in Sanity.
2. Use **Publish** to make the changes public.
3. Reload the website.
4. Verify the changed page.
5. If the browser uses a cached response, hard-refresh with `Ctrl+Shift+R`.

Publishing changes in Sanity does not require a GitHub commit or a GitHub Pages
redeploy because the website fetches published Sanity content at runtime.

The website falls back to `client/src/defaultPortfolio.js` only when no
Sanity document is configured or Sanity is unavailable.

## Edit content directly in source

Use this method only when changing default/fallback content or when Sanity is
not configured.

Edit `client/src/defaultPortfolio.js`.
The file mirrors the Sanity profile and content arrays.

Edit UI structure or labels in `client/src/App.jsx`.
Edit responsive styling in `client/src/index.css`.
Edit Sanity field names or validation in `client/sanity/schemas.js`.

After source edits:

```powershell
cd client
npm run lint
npm run build
npm run dev
```

Verify:

- Every navigation link
- Education and degree text
- Every external link
- Portrait
- Mobile layout
- Browser Back and Forward behavior

## Sanity setup

Complete this setup once.

1. Create a Sanity project at https://www.sanity.io/manage.
2. Create or select the `production` dataset.
3. Record the project ID.
4. Add `VITE_SANITY_PROJECT_ID` and `VITE_SANITY_DATASET=production`. The website also
includes the public project ID `4ml5e4pg` as a fallback, so `/admin` works
without requiring local environment variables.
5. Add project members who need editing access.
6. Ensure the production dataset is readable for published content.
7. Add allowed origins for each Studio host:
   - `http://localhost:5173`
   - `https://adugnanecho.github.io`
8. Open `/admin`.
9. Sign in.
10. Open **Portfolio**.
11. Add or confirm content and publish.

Do not expose a Sanity API write token in Vite variables or source code.
Only `VITE_SANITY_PROJECT_ID` and `VITE_SANITY_DATASET` are required by this
frontend.

## GitHub Pages setup

The GitHub Actions workflow in `.github/workflows/deploy-pages.yml` builds the
Vite app from `client/` and deploys it to GitHub Pages on pushes to `master`.
The repository is now named `adugnanecho.github.io`. To publish the requested
root URL, select **Settings → Pages → Build and deployment → Source → GitHub
Actions**. Public GitHub Pages on GitHub Free require a public repository;
publishing from a private repository requires a plan that supports private-repo
Pages. Choose the visibility or plan that fits before enabling Pages.

Optionally add the repository Actions variables
`VITE_SANITY_PROJECT_ID` and `VITE_SANITY_DATASET` under **Settings → Secrets
and variables → Actions → Variables**. Do not add a Sanity write token; only
public-read access is used by the website.

## Deploy source changes

After GitHub Pages is enabled, changes pushed to `master` are built and
deployed automatically by GitHub Actions.

```powershell
git switch master
git pull --ff-only origin master

git add client/src/defaultPortfolio.js
# Or stage all intentional source changes:
git add -A

git diff --cached --check
git diff --cached
git commit -m "Describe the website update"
git push origin master
```

Do not commit secrets or `.env.local`.
After pushing, verify the workflow in the repository's Actions tab and visit
the published site.

## Validation checklist

Run:

```powershell
cd client
npm run lint
npm run build
npm run preview
```

Before publishing source updates, verify:

- `npm run lint` passes.
- `npm run build` passes.
- Home content loads.
- About education is correct.
- Experience entries appear correctly.
- Fellowships and training display correctly.
- Research icons and tags display correctly.
- Project periods and statuses display correctly.
- DOI and Google Scholar links work.
- Email and profile links work.
- The portrait loads.
- Mobile navigation works.
- `/admin` loads and can publish.
- The GitHub Pages URL loads after deployment.

## Troubleshooting

### The `/admin` page says setup is required

- Confirm `VITE_SANITY_PROJECT_ID` exists.
- Restart Vite after creating `.env.local`.
- In GitHub repository Actions variables, verify the Sanity project settings
  and rerun the deployment workflow.

### The editor loads but cannot publish

- Confirm the user belongs to the Sanity project.
- Confirm the account has Editor or Administrator access.
- Confirm the Studio origin is allowed in Sanity project API settings.
- Sign out and sign back in.

### Published changes do not appear

- Confirm the **Portfolio** document is published, not only saved as a draft.
- Wait briefly and hard-refresh.
- Confirm the live dataset is `production`.
- Confirm `VITE_SANITY_PROJECT_ID` is the correct project.

### The website shows old fallback content

- Sanity may be unavailable or not configured.
- The website merges some fields with `defaultPortfolio.js`.
- Verify Sanity project variables and browser network requests.
- Check browser console errors.

### A build fails

Run these commands from `client/`:

```powershell
npm install
npm run lint
npm run build
```

Read the first error; a missing environment variable or malformed data is often
the cause.
