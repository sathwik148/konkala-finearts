# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Contains the Konkala Fine Arts website as the primary artifact.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5 (api-server, not used by primary artifact)
- **Database**: PostgreSQL + Drizzle ORM (available, not used by primary artifact)

## Primary Artifact: Konkala Fine Arts Website

A complete 7-page React + Vite website for Konkala Fine Arts, a creative art academy in Madhapur, Hyderabad.

### Features
- **7 Pages**: Home, About, Programs, Gallery, Workshops, Admissions, Contact
- **Logo**: Custom logo at `public/images/logo.png` used in Navbar and Footer
- **Animations**: Framer Motion scroll reveals, particle canvas on hero, animated stats
- **Gallery**: Masonry grid with 18 images, category filters, lightbox
- **Forms**: Enrollment form (Admissions), Contact form with validation (react-hook-form + zod)
- **Responsive**: Mobile-first, hamburger menu
- **Color Palette**: Background #F8F5F0, Primary #C56A3B, Secondary #1B2A41, Accent #D4A373

### Key Pages Content
- **Home**: Hero, Stats band, About preview, Programs overview (with chips), Artwork marquee, Why Konkala, Testimonials, Workshop preview, CTA
- **About**: Hero, Achievements band, Mission/Vision/Philosophy, Core Values (6), Faculty team (4), Community Impact — NO Journey section
- **Programs**: 5 programs (Drawing, Painting, Music, Dance, Pottery) each with detailed curriculum, learning outcomes, levels, duration
- **Gallery**: 18 images, 7 categories, masonry layout, lightbox
- **Workshops**: 6 upcoming workshops with full details + 3 past events + private events CTA
- **Admissions**: Why Join, Who Can Join, Learning Levels (4), Admission Process (4 steps), Full enrollment form
- **Contact**: Quick contact cards, Google Maps embed, Contact form, FAQ section, Social links

### Tech Stack (Artifact)
- React 18 + Vite
- Tailwind CSS v4
- React Router DOM
- Framer Motion
- react-hook-form + zod + @hookform/resolvers
- Lucide React icons

## Structure

```text
artifacts-monorepo/
├── artifacts/
│   ├── api-server/         # Express API server (not used by main artifact)
│   ├── konkala-fine-arts/  # PRIMARY: Konkala Fine Arts website
│   └── mockup-sandbox/     # Design sandbox
├── lib/                    # Shared libraries
├── scripts/                # Utility scripts
├── pnpm-workspace.yaml
├── tsconfig.base.json
├── tsconfig.json
└── package.json
```
