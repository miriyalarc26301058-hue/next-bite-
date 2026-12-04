# NextBites — Part 1: Repo Setup & Home Page

A Next.js + TypeScript recipe homepage built from scratch.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## What's included

- App Router and TypeScript
- `app/data/recipes.ts` contains the `Recipe` type and six recipe records
- `app/components/RecipeCard.tsx` is a reusable, typed recipe card
- `app/components/NavBar.tsx` is shared through the root layout
- `app/page.tsx` maps recipe data into a responsive CSS grid
- Responsive styling in `app/globals.css`

## GitHub submission workflow

Create a **public** GitHub repository named `nextbites`. From this folder:

```bash
git init
git add .
git commit -m "chore: scaffold NextBites app"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/nextbites.git
git push -u origin main

git switch -c home-page
git add .
git commit -m "feat: build responsive NextBites home page"
git push -u origin home-page
```

Then open a Pull Request on GitHub from `home-page` into `main`.

Replace `YOUR-USERNAME` with your GitHub username. Do not upload `node_modules` or `.next`.
