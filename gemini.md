# Portfolio Architecture & Documentation

## Overview
This portfolio is designed to position a Senior SDE/AI Engineer effectively for roles at top-tier tech companies. It focuses on technical depth, production readiness, and measurable impact, moving beyond a simple "about me" site into an engineering showcase.

## Design Philosophy
- **Modern Minimalism**: A clean, dark-themed aesthetic that uses whitespace and typography to emphasize experience.
- **Micro-Animations**: Uses `framer-motion` for smooth section entries and interactive hover states without compromising performance.
- **Recruiter-Centric**: Clear headlines, categorized skills, and a "Projects" section that frames work as "Problem → Contribution → Impact".
- **Responsive**: Fully optimized for mobile, tablet, and desktop viewing.

## Content Structure
- **Landing Page**: High-impact intro focusing on specialization (Backend & AI).
- **About Me**: Blends academic excellence (4.0 GPA) with professional versatility.
- **Projects**: Deep dives into systems like AJAS (Agentic AI) and enterprise MLOps (Universal Robotics).
- **Experience**: A clean vertical timeline highlighting enterprise-scale contributions.
- **Skills**: Categorized into Backend, AI, Cloud, and Frontend to show a balanced full-stack profile.

## Tech Stack
- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Language**: TypeScript

## How to Extend
- **Adding Projects**: Edit the `projects` array in `components/Projects.tsx`.
- **Updating Experience**: Modify the `experiences` array in `components/Experience.tsx`.
- **Modifying Colors**: Update the CSS variables in `app/globals.css` under the `:root` and `.dark` classes.

## Deployment Summary
1. **GitHub**: Push this repository to a new GitHub repo.
2. **Vercel/Netlify**: Link the repo to Vercel. It will automatically detect the Next.js project.
3. **Environment**: No environment variables are strictly required for the UI, but you can add Google Analytics IDs or form endpoints later.
4. **Optimization**: Run `npm run build` locally to verify the production bundle.
