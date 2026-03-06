# Supriya Portfolio

Modern personal portfolio built with Next.js App Router, Tailwind CSS v4, reusable components, responsive layouts, accessible HTML, and scroll-reveal interactions.

## Tech Stack

- Next.js 16 (App Router)
- React 19
- Tailwind CSS v4
- TypeScript
- ESLint

## 1) Project Setup (Folder Structure + Installation)

This project was initialized with:

```bash
npx create-next-app@latest . --typescript --tailwind --eslint --app --use-npm --import-alias "@/*" --yes
```

Then a clean architecture was added:

```text
app/
components/
	navbar/
	footer/
	sections/
		hero/
		about/
		education/
		projects/
		contact/
	ui/
assets/
	images/
styles/
lib/
```

## 2) Tailwind CSS Setup

Tailwind CSS v4 is already configured by `create-next-app`.

- `app/globals.css` imports Tailwind using `@import "tailwindcss";`
- Design tokens and custom theme variables are defined in `styles/theme.css`
- `app/globals.css` imports `styles/theme.css`

## 3) Run Locally

Install and run:

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

Production checks:

```bash
npm run lint
npm run build
npm run start
```

## 4) Key Features Implemented

- Sticky navbar with active section highlighting on scroll
- Smooth scrolling navigation
- Scroll-reveal animation via reusable `Reveal` component
- Responsive hero split layout (info panel + content)
- About section with summary cards, skills badges, and highlights
- Education vertical timeline style
- Projects responsive grid (1/2/3 columns)
- Contact form with client-side validation and accessible fields
- Semantic and accessible structure
- SEO metadata in App Router layout

## 5) Deploy on Vercel

1. Push the project to GitHub.
2. Go to `https://vercel.com/new`.
3. Import the repository.
4. Framework preset: `Next.js` (auto-detected).
5. Keep default build settings and click `Deploy`.

Default Vercel settings:

- Build Command: `next build` (or `npm run build`)
- Output: Next.js managed output

## 6) Deploy on Netlify

Next.js App Router works on Netlify using the Next.js runtime.

1. Push project to GitHub.
2. In Netlify, choose `Add new site` -> `Import an existing project`.
3. Select repository.
4. Use these build settings:

- Build command: `npm run build`
- Publish directory: `.next`

5. Deploy.

If Netlify asks for plugin/runtime setup, enable the official Next.js runtime (usually auto-enabled).

## Personalization Notes

- Replace `assets/images/profile-placeholder.svg` with your real profile image.
- Add your resume at `public/resume.pdf` so the download button works.
- Update project card links in `lib/site-data.ts`.
