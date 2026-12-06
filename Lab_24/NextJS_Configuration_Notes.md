# Next.js Configuration Exploration (`next.config.ts`)

Common configuration options demonstrated in `Lab_24/middleware-config/next.config.ts`:

- `poweredByHeader: false` – Removes the `X-Powered-By: Next.js` response header for cleaner security posture.
- `trailingSlash: false` – Controls whether URLs end with `/` (e.g., `/about` vs `/about/`).
- `images` – Configures `unoptimized` or `remotePatterns` to safely allow external image domains with `next/image`.
- `headers()` – Adds custom HTTP response headers (such as `X-App-Course`) across matching routes.
- `redirects()` – Configures permanent or temporary URL redirects (e.g., `/old-home` -> `/`).
- `experimental` / `turbopack` – Enables or tunes bundler and runtime options.
