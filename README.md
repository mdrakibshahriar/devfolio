# Developer Guide

## Requirements

- Node.js `>=22.23.4`
- npm

## Setup

```sh
npm ci
npm run dev
```

The development server runs at `http://localhost:4321`.

Optionally, add `GITHUB_USERNAME` to a local `.env` file to override the GitHub username used during development.

## Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run astro -- check` | Check Astro and TypeScript diagnostics |
| `npm run build` | Create the production build in `dist/` |
| `npm run preview` | Preview the production build locally |
