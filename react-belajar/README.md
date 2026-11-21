# Hilmy Zaky — Portfolio

Personal portfolio website for **Hilmy Zaky**, a student developer building modern, animated web interfaces from scratch.

> Built with React, Vite, React Router, Framer Motion, and hand-written CSS.

---

## Tech Stack

- **React 19** + **Vite 8** — fast dev server & optimized builds
- **React Router 7** — client-side routing (SPA)
- **Framer Motion** — page transitions, scroll progress, magnetic buttons, micro-interactions
- **Vanilla CSS** — custom properties, bento grid, dark theme with cyan accent
- **Netlify** — hosting + Forms for the contact section

## Features

- Animated preloader with progress counter
- Custom cursor (desktop only, with resize handling)
- Scroll progress bar
- Hero section with magnetic buttons
- Infinite marquee
- Skills bento grid
- Live GitHub stats (with graceful error fallback)
- Project gallery with search & category filter
- Journey timeline
- Contact form via Netlify Forms
- **Playground** — Habit Tracker with `localStorage` persistence

## Getting Started

```bash
npm install
npm run dev      # start dev server
npm run build    # production build
npm run preview  # preview the build
npm run lint     # run ESLint
```

## Project Structure

```
src/
├── components/   # Reusable UI pieces (Navbar, Hero, ProjectCard, ...)
├── data/         # Static data (projects list)
├── pages/        # Route-level pages (Home, Projects, Journey, Contact, HabitTracker)
├── App.jsx       # Routes + layout shell
└── main.jsx      # Entry point
```

## Routes

| Path | Page |
|------|------|
| `/` | Home |
| `/projects` | Selected Projects |
| `/journey` | My Journey |
| `/contact` | Let's Connect |
| `/playground` | Habit Tracker |

---

© 2026 Hilmy Zaky. Built with React & Framer Motion.
