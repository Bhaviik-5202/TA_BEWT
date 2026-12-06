# Detailed Note on Next.js Project Structure (App Router)

Created with `npx create-next-app@latest`.

## Top-Level Directory & Files

| Path | Purpose |
| --- | --- |
| `app/` | Contains all App Router routes, layouts, pages, styles, and API route handlers. Each subfolder becomes a URL segment. |
| `public/` | Serves static assets directly from the root URL `/` (e.g., `/next.svg`, `/images/logo.png`). |
| `node_modules/` | Stores installed npm dependencies and transitive packages. |
| `.next/` | Auto-generated build output and development cache created by Next.js (`next dev` / `next build`). Do not edit manually. |
| `package.json` | Defines project metadata, npm scripts (`dev`, `build`, `start`, `lint`), `dependencies`, and `devDependencies`. |
| `package-lock.json` | Locks exact dependency versions for reproducible installs across environments. |
| `next.config.ts` | Central Next.js configuration file (images, redirects, headers, experimental/cache options, Turbopack rules, etc.). |
| `tsconfig.json` | TypeScript compiler configuration, including path aliases such as `@/*`. |
| `next-env.d.ts` | Auto-generated TypeScript declarations for Next.js types; should not be edited manually. |
| `eslint.config.mjs` | ESLint flat configuration using `eslint-config-next` rules for React, Next.js, and Core Web Vitals. |
| `.gitignore` | Lists files/folders excluded from Git (`node_modules/`, `.next/`, `.env*`, etc.). |

## Inside the `app/` Directory

| File | Role |
| --- | --- |
| `app/layout.tsx` | **Root Layout** (required). Wraps every page with `<html>` and `<body>`, loads fonts, defines global metadata, and imports `globals.css`. |
| `app/page.tsx` | **Home Route (`/`)**. Exports the default React Server Component rendered when visiting `/`. |
| `app/globals.css` | Global stylesheet imported into `app/layout.tsx` (includes Tailwind CSS setup). |
| `app/favicon.ico` | Application icon automatically linked by Next.js in `<head>`. |

## Common Special Files in App Router

- `page.tsx` — Makes a route segment publicly accessible and renders its UI.
- `layout.tsx` — Shared UI wrapper preserved across child route navigations.
- `loading.tsx` — Automatic React Suspense fallback UI while a route segment loads.
- `error.tsx` — Error boundary UI (`"use client"`) for runtime errors in a segment.
- `not-found.tsx` — Custom 404 UI triggered when `notFound()` is called or a route is missing.
- `route.ts` — Server-side API Route Handler (`GET`, `POST`, `PUT`, `DELETE`, etc.).
- `middleware.ts` (or `proxy.ts` in newer Next versions) — Runs before a request is completed to rewrite, redirect, or inspect headers/cookies.
