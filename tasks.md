# Tasks: Portfolio Build Checklist (Astro)

Work top to bottom. Tick `[x]` each item when done. Full context is in `instructions.md`. Git and deployment are excluded; the owner handles those manually.

---

## Phase 0: Setup

- [x] Verify Node 20+ (`node -v`) and npm (`npm -v`)
- [x] Run `npm create astro@latest rakib-portfolio-astro -- --template minimal --typescript strict --install --no-git`
- [x] `cd rakib-portfolio-astro`
- [x] Run `npx astro add tailwind`, `npx astro add sitemap`, `npx astro add astro-icon`
- [x] Install: `npm install @fontsource-variable/inter @fontsource-variable/jetbrains-mono` and `npm install -D @iconify-json/tabler`
- [x] Create `.env` with `PUBLIC_FORMSPREE_ID` and `GITHUB_USERNAME`
- [x] Set `site` in `astro.config.mjs` (see `instructions.md`)
- [x] Create folders: `src/layouts`, `src/components/{layout,sections,ui}`, `src/data`, `src/lib`, `src/scripts`, `src/styles`, `src/types`, `public/images/projects`
- [x] Add `instructions.md` and `tasks.md` to the project root
- [x] Run `npm run dev` and confirm the default page loads at http://localhost:4321

## Phase 1: Foundation
- [x] `src/types/index.ts`: define `Project`, `SkillGroup`, `Repo`, `TimelineItem`
- [x] `src/lib/utils.ts`: small helpers (e.g. class joiner, date formatter)
- [x] `src/data/profile.ts`: name, title, bio, email, social links
- [x] `src/data/skills.ts`: grouped skills (Mobile, Backend, Database/Cloud, Tools)
- [x] `src/data/projects.ts`: Chat App, Bongo Cart, Node.js API Backend (placeholder links)
- [x] `src/data/experience.ts`: education timeline (DIU CSE)
- [x] `src/styles/global.css`: Tailwind import, base styles, accent colour variables, smooth scroll, `.reveal` classes with reduced-motion support
- [x] `src/layouts/BaseLayout.astro`: Fontsource imports, SEO meta (title, description, canonical, OG, Twitter), inline theme-init script (dark default), `<slot />`
- [x] `src/scripts/theme.ts`, `reveal.ts`, `navbar.ts`

## Phase 2: UI Components
- [x] `ui/Container.astro`: max-width wrapper
- [x] `ui/Button.astro`: primary, outline, ghost variants
- [x] `ui/SectionHeading.astro`: title + subtitle
- [x] `ui/ThemeToggle.astro`: sun/moon icons, wired to `theme.ts`
- [x] `ui/SkillBadge.astro`
- [x] `ui/ProjectCard.astro`: image, description, tags, Live and GitHub links
- [x] `layout/Navbar.astro`: sticky, anchor links, mobile hamburger menu, Resume button
- [x] `layout/Footer.astro`

## Phase 3: Sections
- [x] `sections/Hero.astro`: name, tagline, CTAs, social icons, profile image
- [x] `sections/About.astro`: bio, education, current focus
- [x] `sections/Skills.astro`: grouped badges from `data/skills.ts`
- [x] `sections/Projects.astro`: grid of `ProjectCard` from `data/projects.ts`
- [x] `src/lib/github.ts`: fetch public repos at build time (exclude forks, sort by updated, return `[]` on failure)
- [x] `sections/GithubRepos.astro`: repo cards (name, description, language, stars)
- [x] `sections/Experience.astro`: timeline
- [x] `src/scripts/contact.ts`: Formspree submit with loading, success and error states
- [x] `sections/Contact.astro`: form + email and social links
- [x] `src/pages/index.astro`: compose all sections in order inside `BaseLayout`
- [x] `src/pages/404.astro`: friendly 404 with a link home
- [x] `src/pages/robots.txt.ts`: robots endpoint pointing to the sitemap

## Phase 4: Assets & Content
- [x] Add `public/images/profile.jpg` (square, under 200 KB)
- [x] Add project screenshots to `public/images/projects/` (WebP)
- [x] Add `public/resume.pdf`
- [x] Add `public/og-image.png` (1200x630)
- [x] Add `public/favicon.svg`
- [x] Write final project descriptions (problem, solution, tech) for each project

## Phase 5: Polish
- [x] Test at 360px, 768px, 1280px, 1920px
- [x] Test dark and light themes; confirm no flash on reload
- [x] Check keyboard navigation and focus states
- [x] Add `alt` text to all images
- [x] Run `npx astro check` and fix all type errors
- [x] Run `npm run build` and fix all errors and warnings
- [ ] Preview with `npm run preview` and run Lighthouse; aim for 95+ in all categories

## Phase 6: Nice-to-Have (later)

- [ ] Blog section using Astro content collections (Markdown/MDX)
- [ ] Rotating typing animation in the Hero
- [x] Project detail pages (`/projects/[slug]`) via `getStaticPaths`
- [ ] Astro View Transitions for smooth page changes
- [ ] Flutter web demo embeds or APK download links for mobile projects
- [ ] Testimonials / certificates section
