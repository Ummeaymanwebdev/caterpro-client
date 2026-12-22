# CaterPro (Client)

Catering service management platform: customers discover and book catering packages, managers run events, admins run the platform. Customers pay only after the event is completed.

**Live URL:** _add after deployment_ · **API repo:** _add link_

## Features
- Public home, package search/filter/sort/pagination, package details, booking form
- BetterAuth email + Google login, JWT for the Express API, role based dashboards
- Customer, Catering Manager and Admin dashboards with charts
- SSLCommerz payment after completion, reviews, in-app notifications
- Gemini powered CaterPro Assistant

## Packages
next, react, better-auth, mongodb, motion, recharts, daisyui, tailwindcss, lucide-react, react-hot-toast, @fontsource-variable/fraunces, @fontsource-variable/plus-jakarta-sans

## Run locally
1. `npm install`, copy `.env.example` to `.env.local` and fill it in.
2. `npm run seed` creates demo data. Accounts: admin@caterpro.com, manager@caterpro.com, customer@caterpro.com (password = `SEED_PASSWORD`).
3. `npm run dev`, with the server running on port 5000.

## Deploy (Vercel)
- Add every variable from `.env.example` except `SEED_PASSWORD`.
- `BETTER_AUTH_URL` here and `CLIENT_URL` on the server must be identical (https, no trailing slash).
- Google redirect URI: `https://YOUR-CLIENT/api/auth/callback/google`
- MongoDB Atlas Network Access must allow the deployment.
