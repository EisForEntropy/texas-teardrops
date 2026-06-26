---
  name: Texas Teardrops Brand & Tech Rules
  description: Brand identity, audience, design rules, and tech constraints for texasteardrops.com
  ---

  ## Brand

  **Business:** Texas Teardrops — luxury teardrop camper rental, DFW area, texasteardrops.com
  **Audience:** Affluent couples 30–45, high-income professionals, low-effort/high-comfort glamping
  **Vibe:** Modern, calm, elevated nature-luxury. Premium like high-end Airbnb or boutique hotels — clean, aspirational, trustworthy.

  ## Color palette

  - Primary: Deep hunter green `hsl(150, 38%, 22%)` — defined in `:root` CSS vars
  - Background: Warm cream/beige `hsl(38, 30%, 96%)`
  - Accent: Soft cedar wood tone `hsl(25, 42%, 52%)`
  - Dark mode bg: Deep forest night `hsl(150, 25%, 7%)`
  - All colors are CSS custom props in `artifacts/my-app/src/index.css` — edit there, never inline

  ## Typography

  - Headings: Playfair Display (serif) via Google Fonts
  - Body: Inter (sans)
  - Applied via `@layer base { h1..h6 { font-family: Playfair Display } }`

  ## Tech rules (always follow)

  - Stack: Vite + React + TypeScript + Tailwind CSS v4 + shadcn/ui — no exceptions
  - Mobile-first, fully responsive
  - Semantic HTML, proper heading hierarchy for SEO
  - Astro-migration ready: no framework lock-in in data/layout layers
  - Tailwind v4: use `@import "tailwindcss"` — no tailwind.config.ts

  ## Booking URL rule

  - ALL "Book Now" / "Reserve" CTAs → `BOOKING_URL` from `artifacts/my-app/src/lib/config.ts`
  - Use `window.open(BOOKING_URL, "_blank")` — not a Link component
  - Internal nav links (/fleet, /about, etc.) stay as Wouter `<Link>`
  - When real booking platform is ready, change BOOKING_URL in config.ts only

  **Why:** User explicitly stated all booking CTAs must redirect to Booking Central. Centralizing prevents missed buttons when the URL changes.

  ## Always prioritize

  Delightful UX, fast loading, accessibility, premium feel, easy content updates.
  