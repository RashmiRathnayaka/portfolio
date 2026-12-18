# Rashmi Rathnayaka — Portfolio

Personal portfolio of Rashmi Rathnayaka, full-stack developer and Software Engineer Intern at Sri Lanka Telecom.

**Live:** https://spiffy-macaron-24053d.netlify.app/

## Stack

- React 19 + TypeScript, built with Vite
- React Router — a case study page for every project (`/projects/:slug`)
- Framer Motion — subtle, reduced-motion-aware scroll animations
- Light / dark theme with the choice saved in `localStorage`
- Plain CSS with custom properties (no UI framework)
- Deployed on Netlify (`netlify.toml` sets the build and the SPA fallback)

## Project structure

```
src/
├─ components/   # Navbar, Hero, About, Skills, Projects, Experience, Contact, Footer
├─ pages/        # Home, CaseStudy, NotFound
├─ data/         # profile, skills, projects, experience — all site content lives here
├─ hooks/        # useTheme, useTypewriter
└─ styles/       # global.css (theme variables + layout)
public/          # Profile photo, CV, certificates, favicon
```

To add or edit a project, change `src/data/projects.ts` — the card, filter and case study page are generated from it.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build into dist/
```
