# Texas Teardrops

Luxury teardrop camper rental website for texasteardrops.com — a premium glamping brand serving the DFW area of Texas.

## Run & Operate

- `pnpm --filter @workspace/my-app run dev` — run the frontend (Vite dev server)
- `pnpm run typecheck` — full typecheck across all packages

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: Vite + React + TypeScript
- Styling: Tailwind CSS v4 + shadcn/ui
- Routing: Wouter
- Data fetching: TanStack React Query
- Fonts: Playfair Display (headings) + Inter (body) via Google Fonts

## Where things live

```
artifacts/my-app/
  src/
    components/
      layout/      → Navbar, Footer
      sections/    → Hero, WhyChooseUs, FleetPreview, Testimonials, BookingCTA
      ui/          → shadcn/ui primitives
    pages/         → Home, Fleet, About, Contact, not-found
    lib/
      utils.ts     → cn() and shadcn helpers
      campers.ts   → fleet data (source of truth for all camper content)
      config.ts    → site-wide constants (BOOKING_URL, etc.)
    hooks/
      use-dark-mode.ts → localStorage-backed dark mode toggle
  public/
    logo.png       → Texas Teardrops logo
```

## Architecture decisions

- **Booking URL centralized** in `src/lib/config.ts` as `BOOKING_URL`. All "Book Now" / "Reserve" CTAs read from this constant — swap once to update everywhere.
- **Astro-migration ready** — pages import section components cleanly; no framework-specific state in layout components; data lives in `lib/` not components.
- **Dark mode** uses a `.dark` class on `<html>` (not `prefers-color-scheme` only) so the toggle works independently; preference persisted in `localStorage` under key `tt-theme`.
- **Color system** is entirely CSS custom properties in `src/index.css`. All Tailwind color tokens (`bg-primary`, `text-accent`, etc.) resolve through HSL variables — easy to retheme without touching component code.
- **No backend** — contact form is a UI-only form for now (no submission endpoint). Fleet data is static in `lib/campers.ts`.

## Product

Texas Teardrops rents luxury handcrafted teardrop campers across Texas. The site presents the brand story, showcases 6 named campers (with pricing, specs, and features), collects booking inquiries, and routes all direct CTAs to an external booking platform.

## Brand & Design Rules

**Audience:** Affluent couples aged 30–45, high-income professionals who want low-effort, high-comfort glamping. They value aesthetics, convenience, and reassurance.

**Vibe:** Modern, calm, elevated nature-luxury. Premium like high-end Airbnb or boutique hotels — clean, aspirational, trustworthy.

**Color palette:**
- Primary: Deep hunter green (`hsl(150, 38%, 22%)`)
- Background: Warm cream/beige (`hsl(38, 30%, 96%)`)
- Accent: Soft cedar wood tone (`hsl(25, 42%, 52%)`)
- Dark mode: Deep forest night (`hsl(150, 25%, 7%)` bg)

**Typography:**
- Headings: Playfair Display (serif, luxury feel)
- Body: Inter (clean, readable)

**Always prioritize:** delightful UX, fast loading, accessibility, premium feel, easy content updates.

## User preferences

- All "Book Now" / "Reserve" / booking CTAs must link to `BOOKING_URL` from `src/lib/config.ts` (currently a placeholder — swap when booking platform is connected)
- Tech: Vite + React + TypeScript + Tailwind CSS + shadcn/ui — no exceptions
- Mobile-first, fully responsive
- Strong SEO structure — proper heading hierarchy, semantic HTML
- Code must be easy to migrate to Astro later (no framework lock-in in data/layout layers)
- Every build/modification must strictly follow the brand and tech direction above

## Gotchas

- Tailwind v4 uses `@import "tailwindcss"` not a `tailwind.config.ts` — do not create one
- CSS variables for colors are in `src/index.css` under `:root` and `.dark` — edit there, not inline
- Dark mode toggle lives in `use-dark-mode.ts` hook; Navbar imports and renders it
- `BOOKING_URL` in `src/lib/config.ts` is the single source of truth for all booking links

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
