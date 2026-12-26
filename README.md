# Kindred

A donation campaign demo, rebuilt from a React assignment. All campaigns are sample data; no payments are taken.

## Features

Search by name or category, budget slider, category filter, sorting, saved campaigns, demo donations with confirmation and duplicate protection, giving history with "See all", statistics, dark mode, loading/empty/error/404 states.

## Stack

React, React Router, Vite, plain CSS.

- Tailwind and DaisyUI removed: one small stylesheet gives a custom look.
- Recharts replaced by a CSS donut, SweetAlert by the native `<dialog>`.
- ESLint setup dropped for now.

## Setup

Needs Node 22.22+. No environment variables.
`npm install`, then `npm run dev`, `npm test`, `npm run build`.
Deploy on Vercel: import the repository (framework preset Vite) and deploy. `vercel.json` lets page refreshes work.

## Code, explained for interviews

- `src/lib.js`: pure functions for filtering and safe storage parsing, so they are easy to test.
- `src/main.jsx`: `Layout` fetches the data once and shares it through context; each route is a small component.
- `useSaved`: state that is kept in localStorage. It also reads the old site's format.
- Trade-off: with no backend, history lives only in the browser.

## Not done yet

Login and profile, notifications, admin panel.
