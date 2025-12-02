# Next token demo

Minimal Next.js app with login and protected dashboard using a token stored in context and localStorage.

## Setup
1. Install deps: `npm install` (or `yarn` / `pnpm`).
2. Create `.env.local` with your API details:
   ```
   NEXT_PUBLIC_API_BASE_URL=https://your-api.example.com
   NEXT_PUBLIC_API_KEY=your-api-key
   ```
3. Run dev server: `npm run dev` then open http://localhost:3002.

## How it works
- `src/context/AuthContext.tsx` keeps the token in context and localStorage, and exposes `login`/`logout`.
- `src/lib/api.ts` wraps `fetch`, applies the base URL, `x-api-key`, JSON defaults, and `Authorization` when a token exists.
- `src/components/ProtectedRoute.tsx` redirects to `/login` when no token is present.
- `app/login/page.tsx` uses `login(email, password)` to request `/auth/login`.
- `app/dashboard/page.tsx` is wrapped in `ProtectedRoute` and can call a protected endpoint via `apiFetch("/protected", { token })`.
