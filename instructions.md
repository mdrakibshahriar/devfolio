# Portfolio Site: Md. Rakib Shahriar (Astro Version)

Personal portfolio built with **Astro + TypeScript + Tailwind CSS** as a fully static, near-zero-JavaScript site. Scope: the project code only. Git and deployment are handled manually by the owner.

> Note for the AI coding assistant: read this file fully, then work through `tasks.md` in order. Tick each task off as you finish it.

---

## 1. Goals

- Fast, clean, mobile-first developer portfolio with a Lighthouse score of 95+ across the board.
- Positioning: **Full-stack Developer** (Flutter, Node.js, Express, Firebase) and CSE student at Daffodil International University.
- Showcase real projects with live links, screenshots and tech stacks.
- Static output only. No custom backend. Dynamic bits use build-time fetching or third-party services.
- Ship as little client JavaScript as possible. Only use small vanilla scripts where interaction is needed.

## 2. Tech Stack

| Layer | Choice |
|---|---|
| Framework | Astro (latest, static output) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS (via `npx astro add tailwind`) |
| Animation | CSS transitions + a tiny `IntersectionObserver` script (no animation library) |
| Icons | `astro-icon` with the Tabler icon set (`@iconify-json/tabler`) |
| Fonts | `@fontsource-variable/inter` and `@fontsource-variable/jetbrains-mono` (self-hosted) |
| Theme | Vanilla JS + `localStorage` (dark default, light toggle) |
| Contact form | Formspree (no backend needed) |
| SEO | `@astrojs/sitemap` + meta tags in the base layout |

No React/Vue/Svelte is needed. Everything is `.astro` components.

## 3. Personal Content (source of truth)

- **Name:** Md. Rakib Shahriar
- **Title:** Full-stack Developer | Problem Solver | Lifelong Learner
- **Education:** B.Sc. in Computer Science and Engineering, Daffodil International University
- **Email:** rakibshahriar9@gmail.com
- **GitHub:** https://github.com/mdrakibshahriar
- **LinkedIn:** https://www.linkedin.com/in/md-rakib-shahriar-7514a8301/
- **Skills:** JavaScript, Node.js, Express.js, Flutter, Dart, Firebase (Realtime DB), GetX, Provider, Hive, REST APIs, PHP (basic), HTML/CSS, Git, VS Code
- **Currently working on:** Real-time chat app (Firebase), MVVM architecture in Flutter (Hive + Provider/GetX), full-stack apps with Node.js + Express + Firebase
- **Featured projects** (placeholders, update links later):
  1. Chat App: real-time messaging, Firebase Realtime DB, Flutter
  2. Bongo Cart: e-commerce app (in development)
  3. Node.js API Backend: REST API with Express (testing)
  4. Other GitHub repos: `blogapp`, `RESTapi`, `wsdatabase`, `covid-19`, `Login-and-registration`

All of the above lives in `src/data/*.ts`. Components must read from there. **Never hardcode content inside components.**

## 4. Setup Commands

Run these in order. (Git and deployment are intentionally excluded.)

```bash
# 1. Create the project (Node 20+ required)
npm create astro@latest rakib-portfolio-astro -- \
  --template minimal --typescript strict --install --no-git

cd rakib-portfolio-astro

# 2. Add integrations (answer "yes" to the prompts)
npx astro add tailwind
npx astro add sitemap
npx astro add astro-icon

# 3. Install extra dependencies
npm install @fontsource-variable/inter @fontsource-variable/jetbrains-mono
npm install -D @iconify-json/tabler

# 4. Run the dev server
npm run dev          # http://localhost:4321

# 5. Production build check
npm run build        # outputs static files to ./dist
npm run preview      # preview the static build locally
```

### Environment variables (`.env`)

```env
PUBLIC_FORMSPREE_ID=your_formspree_form_id
GITHUB_USERNAME=mdrakibshahriar
```

Only variables prefixed `PUBLIC_` are exposed to the browser. `GITHUB_USERNAME` is used at build time only.

## 5. `astro.config.mjs`

Keep the integrations added by the CLI and make sure `site` is set (required for the sitemap):

```js
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";
import icon from "astro-icon";

export default defineConfig({
  site: "http://localhost:4321", // change to the real domain later
  integrations: [sitemap(), icon()],
  vite: { plugins: [tailwindcss()] },
});
```

If the CLI generated a different Tailwind setup, keep what it generated and only add what's missing.

## 6. Folder & File Architecture

```
rakib-portfolio-astro/
├── public/
│   ├── images/
│   │   ├── profile.jpg
│   │   └── projects/            # project screenshots (webp/jpg)
│   ├── resume.pdf
│   ├── favicon.svg
│   └── og-image.png             # social share preview (1200x630)
│
├── src/
│   ├── pages/
│   │   ├── index.astro          # single page: composes all sections
│   │   ├── 404.astro            # custom 404
│   │   └── robots.txt.ts        # robots.txt endpoint
│   │
│   ├── layouts/
│   │   └── BaseLayout.astro     # <head>, SEO meta, fonts, theme init script, Navbar + Footer slots
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.astro     # sticky nav, mobile menu, theme toggle
│   │   │   └── Footer.astro
│   │   ├── sections/
│   │   │   ├── Hero.astro
│   │   │   ├── About.astro
│   │   │   ├── Skills.astro
│   │   │   ├── Projects.astro
│   │   │   ├── GithubRepos.astro  # repos fetched at build time
│   │   │   ├── Experience.astro
│   │   │   └── Contact.astro
│   │   └── ui/
│   │       ├── Button.astro
│   │       ├── Container.astro
│   │       ├── SectionHeading.astro
│   │       ├── ProjectCard.astro
│   │       ├── SkillBadge.astro
│   │       └── ThemeToggle.astro
│   │
│   ├── data/
│   │   ├── profile.ts
│   │   ├── skills.ts
│   │   ├── projects.ts
│   │   └── experience.ts
│   │
│   ├── lib/
│   │   ├── github.ts            # fetch repos from GitHub API (build time)
│   │   └── utils.ts             # small helpers
│   │
│   ├── scripts/
│   │   ├── theme.ts             # dark/light toggle logic
│   │   ├── reveal.ts            # IntersectionObserver scroll-reveal
│   │   ├── navbar.ts            # mobile menu toggle
│   │   └── contact.ts           # Formspree submit via fetch
│   │
│   ├── styles/
│   │   └── global.css           # Tailwind import, CSS variables, reveal classes
│   │
│   └── types/
│       └── index.ts             # Project, SkillGroup, Repo, TimelineItem
│
├── .env
├── astro.config.mjs
├── tsconfig.json
├── package.json
├── instructions.md
└── tasks.md
```

## 7. Page Sections (in order)

1. **Navbar:** logo/name, anchor links (About, Skills, Projects, Contact), theme toggle, Resume button.
2. **Hero:** name, tagline, short intro, CTA buttons (View Projects, Contact Me), social icons.
3. **About:** short bio, education, what you're currently building.
4. **Skills:** grouped badges: Mobile (Flutter, Dart, GetX, Provider, Hive), Backend (Node.js, Express, REST, PHP), Database/Cloud (Firebase), Tools (Git, GitHub, VS Code).
5. **Projects:** card grid with image, title, description, tech tags, Live and GitHub links.
6. **GitHub Repos:** auto-pulled public repos (name, description, language, stars).
7. **Experience / Education:** simple timeline.
8. **Contact:** Formspree form (name, email, message) + direct email and social links.
9. **Footer:** copyright, social links.

## 8. Design Guidelines

- **Theme:** dark by default, light supported. Toggle adds/removes the `dark` class on `<html>`; an inline script in `<head>` applies the saved theme before paint to avoid a flash.
- **Look:** minimal, lots of whitespace, one accent colour (e.g. indigo or emerald), rounded-xl cards, subtle borders, soft shadows.
- **Typography:** Inter for body, JetBrains Mono for small code-style accents, both self-hosted via Fontsource and imported in `BaseLayout.astro`.
- **Layout:** max width ~`max-w-6xl`, centered, `px-4 sm:px-6`. Mobile-first.
- **Motion:** gentle fade/slide-in on scroll using a `.reveal` class toggled by `IntersectionObserver`. Disable under `prefers-reduced-motion`.
- **Accessibility:** semantic HTML, alt text on images, visible focus states, AA colour contrast, keyboard-navigable menu.

## 9. Coding Rules

- TypeScript strict. No `any`.
- Prefer pure `.astro` components with zero client JS. Add a `<script>` only when interaction is required (theme, mobile menu, reveal, contact form).
- Use Astro's `<Image />` from `astro:assets` for local images in `src/`, or plain `<img>` with `width`, `height` and `loading="lazy"` for files in `public/`.
- Keep components small (under ~150 lines). Extract repeated UI into `components/ui`.
- Components take typed `Props` via `interface Props` in the frontmatter.
- All content comes from `src/data`. No magic strings in markup.
- The GitHub fetch in `lib/github.ts` runs at build time and must fail gracefully (return `[]` on error so the build never breaks).
- Don't expose secrets: only `PUBLIC_*` env vars may reach the browser.

## 10. SEO & Performance Checklist

- `BaseLayout.astro` sets: title, description, canonical URL, Open Graph, Twitter card, theme-color.
- Sitemap generated by `@astrojs/sitemap`; `robots.txt.ts` points to it.
- Compress all images (WebP preferred); always set dimensions.
- Lighthouse target: **95+** on Performance, Accessibility, Best Practices, SEO.

## 11. Definition of Done

- `npm run build` passes with no errors or warnings.
- Looks correct at 360px, 768px and 1280px+ widths.
- No theme flash on load; theme preference persists after refresh.
- Contact form delivers an email to rakibshahriar9@gmail.com.
- All project links and images are in place (placeholders replaced).
