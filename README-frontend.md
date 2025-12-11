# GrokMemeHub Frontend

Vite + React + Tailwind CSS frontend for GrokMemeHub.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Configure Environment:
   Copy `.env.example` to `.env`.
   ```bash
   cp .env.example .env
   ```
   Set `VITE_API_BASE_URL` to your backend URL (default `http://localhost:5000/api`).

## Run

- Development:
  ```bash
  npm run dev
  ```
- Build:
  ```bash
  npm run build
  ```

## Features

- **Auth**: JWT based auth with local storage persistence.
- **Meme Feed**: Infinite scroll pagination, trending sort.
- **Upload**: Image upload via Multer or Unsplash search.
- **Dashboard**: User specific management, stats, drag and drop reordering.
- **Offline**: Service Worker caching.
- **Theme**: Dark/Light mode toggle.
