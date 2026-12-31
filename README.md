# Studio Ritzy Portfolio

A custom portfolio website for Studio Ritzy, showcasing social media design and academic and professional design work.

**Live:** https://studio-ritzy.vercel.app

**Status:** Shipped. Developed and delivered as a client project for Studio Ritzy, and deployed to production.

## About the project

The client needed a creative portfolio to present their design work. I built it from their visual references, with responsive layouts, service showcases, project galleries and contact sections, then deployed it on Vercel.

## Pages

| Page | What it shows |
|---|---|
| Home | Introduction, about and education |
| Services | Service cards with buttons that jump to the matching project section |
| Projects | Social media, academic and professional work |
| Contact | Email and LinkedIn |

## Features

- Responsive layout for mobile and desktop
- Deep links to project sections, such as `/projects#reels`
- Loading screen and media preloading for the Projects page
- Scroll reveal animations, image hover effects and wave dividers
- Heart cursor trail and back to top button

## Tech stack

React 18, React Router 6, Vite 6, Tailwind CSS 3 and Lucide icons. Deployed on Vercel.

## Run locally

Requires Node.js 18 or newer.

```bash
git clone https://github.com/lunaticsash/Studio-Ritzy-Project.git
cd Studio-Ritzy-Project
npm install
npm run dev
```

| Command | Purpose |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create the production build |
| `npm run preview` | Preview the production build |

## Project structure

```
src/
├── components/   Reusable UI and effects
├── data/         Site content (portfolioData.js)
├── hooks/        Scroll and preload logic
└── pages/        Home, Services, Projects, Contact
```

To update text, links or media, start with `src/data/portfolioData.js`.

## Deployment

Pushing to `main` deploys through Vercel. `vercel.json` rewrites all routes to `index.html` so that refreshing a page works.

File names are case sensitive on Vercel, so import paths must match exactly.

## Developer

Built by [Pranjal Kumar](https://www.linkedin.com/in/pranjal29/) · [GitHub](https://github.com/lunaticsash) · [Portfolio](https://portfolio-2fv6.vercel.app/)

## Rights

Designs, content and media belong to Studio Ritzy. All rights reserved.