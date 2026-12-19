# Rashmi Rathnayaka - Portfolio

Personal portfolio website of Rashmi Rathnayaka, full-stack developer.

**Live:** https://spiffy-macaron-24053d.netlify.app/

## Tech

- React 19, TypeScript, Vite
- React Router (a case study page for every project at `/projects/:slug`)
- Framer Motion for scroll animations
- Plain CSS with custom properties
- Hosted on Netlify

## Structure

```
src/
├─ components/   # page sections and shared components
├─ pages/        # Home, CaseStudy, NotFound
├─ data/         # site content: profile, skills, projects, experience
├─ hooks/        # useTypewriter
└─ styles/       # global.css
public/          # profile photo, CV, certificates, favicon
```

Projects are listed in `src/data/projects.ts`.

## Run locally

```bash
npm install
npm run dev
npm run build
```
