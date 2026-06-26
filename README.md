# GitHub Dashboard

A developer portfolio dashboard built with Nuxt 4 and Vue 3, consuming the GitHub API. Displays profile, repositories, stats, and language breakdown with a terminal-style hero animation.

## Live Demo

[github-dashboard-weld.vercel.app](https://github-dashboard-weld.vercel.app)

## Features

- Terminal hero animation on load
- Profile, bio, location from GitHub API
- Stats: repositories, stars, followers, following
- Language breakdown with visual bar
- Recent repositories with language, stars, forks, and last updated
- Skeleton loading states
- Responsive layout

## Tech Stack

- **Framework:** Nuxt 4 (App Router)
- **Language:** TypeScript + Vue 3.5
- **Styling:** Tailwind CSS 4
- **API:** GitHub REST API v3
- **Deploy:** Vercel

## Getting Started

```bash
git clone https://github.com/DavidESotoV/github-dashboard
cd github-dashboard
pnpm install
```

Create `.env`:

```env
GITHUB_TOKEN=ghp_your_token
GITHUB_USERNAME=your_github_username
```

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000)

## Architecture

- `/server/api/github/profile.get.ts` — GitHub user profile
- `/server/api/github/repos.get.ts` — Public repositories
- `/server/api/github/stats.get.ts` — Aggregated stats and language breakdown
- `/components/TerminalHero.vue` — Animated terminal intro
- `/components/StatCard.vue` — Stat display cards
- `/components/RepoCard.vue` — Repository cards
- `/components/LanguageBar.vue` — Language distribution bar