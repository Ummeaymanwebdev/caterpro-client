# CaterPro (Client)

CaterPro is a catering service management platform. Customers discover catering packages and book them for events, catering managers handle requests and event progress, and an administrator runs the platform. Customers pay the full amount only after the service is completed.

## Links

| | |
|---|---|
| Live website | https://caterpro-client-xi.vercel.app/ |
| Live API | https://caterpro-server-ruddy.vercel.app/ |
| Client repository | https://github.com/Ummeaymanwebdev/caterpro-client |
| Server repository | https://github.com/Ummeaymanwebdev/caterpro-server |

## Key features

**Public**
- Home page with featured packages, categories and how it works
- Package search, category and price filters, price sorting and pagination
- Package details with full menu

**Authentication**
- Email/password and Google login with BetterAuth
- Role based access for Customer, Catering Manager and Admin

**Customer**
- Booking requests with total calculated from price and guest count
- Booking tracking, cancellation, payment history, reviews and issue reports

**Catering Manager**
- Package and menu management
- Accept or reject requests and update event status
- Revenue, payments and business profile

**Admin**
- Manage managers, customers, packages, categories, bookings and transactions
- Platform analytics charts

**Extra**
- SSLCommerz online payment after service completion
- In-app notifications
- CaterPro Assistant, an AI chat that recommends available packages

## NPM packages

| Package | Use |
|---|---|
| next, react, react-dom | App framework and UI |
| better-auth | Authentication and JWT |
| mongodb | Database for authentication |
| tailwindcss, @tailwindcss/postcss, daisyui | Styling |
| motion | Animations |
| recharts | Dashboard charts |
| react-hot-toast | Notifications |
| lucide-react | Icons |
| @fontsource-variable/fraunces, @fontsource-variable/plus-jakarta-sans | Fonts |

## Run locally

1. `npm install`
2. Copy `.env.example` to `.env.local` and fill in the values.
3. `npm run seed` to add demo data.
4. Start the server project, then run `npm run dev`.
5. Open http://localhost:3000

## Environment variables

`NEXT_PUBLIC_API_URL`, `BETTER_AUTH_URL`, `BETTER_AUTH_SECRET`, `MONGODB_URI`, `DB_NAME`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `SEED_PASSWORD` (local seeding only)
