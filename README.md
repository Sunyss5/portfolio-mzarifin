# Portfolio — M. Zainul Arifin

Personal portfolio website built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4**, and **lucide-react**.

## Features
- Light / dark theme toggle with `localStorage` persistence
- Responsive hero with portrait, verified metrics, and downloadable ATS CV (`public/CV_ATS_M_Zainul_Arifin.pdf`)
- Interactive project filter (`All`, `Web / Full-Stack`, `AI & Mobile`, `Systems & IoT`)
- Image switcher for SmartTrafficWatch architecture & mobile UI screenshots
- Case study modal with problem, solution, engineering highlights, and metrics
- Experience, education, IEEE ICOSNIKOM 2026 publication, certifications, and copy-to-clipboard email

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Build & Verify

```bash
npm run lint
npm run build
```

## Deploy to Vercel
1. Push this `portfolio/` folder to a new GitHub repository (e.g. `portfolio-mzarifin`).
2. Import the repository at [vercel.com/new](https://vercel.com/new) (Framework Preset: **Next.js**).
3. Click **Deploy** — zero environment variables required.
