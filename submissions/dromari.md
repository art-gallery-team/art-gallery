# Project Submission — Maryna (@dromari)

## Team Members

- **Student:** Maryna Drob ([dromari](https://github.com/dromari))
- **Teammate:** Alexei Shahov ([direktor3092](https://github.com/direktor3092))

## Project Links

- **Live Demo (Production Deploy):** https://art-gallery-alpha-ecru.vercel.app
- **Repository:** https://github.com/art-gallery-team/art-gallery
- **Project Board:** https://github.com/orgs/art-gallery-team/projects/1
- **Candidate Interview Video:** <!-- вставь ссылку на видео защиты/интервью -->

## What the Application Does

**ZOLATA — Art Gallery & Auction** is a fullstack contemporary art gallery and online auction SPA built with **TypeScript**, **Vite**, and **Supabase**.

- **Public Exhibition (`/gallery`):** Visitors can browse curated artworks without registration, search by title or artist, filter by art style, and inspect high-resolution multi-angle photos in a details modal.
- **Live Auction Hall (`/auction`):** Authenticated users can add lots to favorites, place bids with step validation, track real-time price updates via Supabase Realtime, and complete purchases in their Personal Cabinet (`/profile`) with promo code discounts (`VIPART`).
- **Personalization & Accessibility:** Supports instant switching between **Dark** and **Light** gallery themes, three languages (**EN / RU / BE**), and responsive desktop/mobile navigation.

## My Tasks & Contributions (`@dromari`)

1. **Database Architecture, Storage & Security (`#5`):**
   - Designed the PostgreSQL schema in Supabase (`lots`, `bids`, `favorites`, `purchases`) and configured public **Supabase Storage** buckets for optimized artwork media.
   - Configured Row Level Security (RLS) policies to protect user favorites, bids, and purchases.
   - Prepared and populated SQL seed scripts with artwork collections.
2. **Authentication & Form Validation (`#6`):**
   - Implemented Sign In / Sign Up flows using Supabase Auth (`authApi.ts`).
   - Built the accessible authentication modal (`AuthModal.ts`) and client-side form validation covered by **Vitest** unit tests.
3. **Favorites API & Data Mappers (`#7`):**
   - Created typed database-to-domain data mappers (`mapSupabaseLotsToState.ts`, `lotsApi.ts`) and idempotent CRUD operations for user favorites (`favoritesApi.ts`) with unit tests.
4. **Real-Time Auction Synchronization (`#28`):**
   - Integrated **Supabase Realtime** subscriptions (`realtimeApi.ts`) so new bids, price changes, and lot statuses update live across all open browser tabs without page reloads or filter resets.
5. **SPA Routing & "About Us" Page (`#8`):**
   - Set up client-side routing (`main.ts`) and built the landing page (`/`) presenting the platform concept and team contributions.
6. **Public Art Gallery Page (`#31`):**
   - Built the `/gallery` page for unauthorized and authorized visitors with debounced search, style filtering, and exhibition cards.
7. **Artwork Details Modal & Media Carousel (`#23`, `#36`):**
   - Developed a semantic `<dialog>` modal (`artworkModal.ts`) supporting both Gallery mode and Auction bidding mode.
   - Integrated optimized `.webp` artwork assets (`card/` thumbnails and `modal/` full-size views) and implemented a multi-image slider with arrow buttons, slide counter, and keyboard (`←` / `→`) navigation.
8. **Theme Switcher (`#20`):**
   - Implemented a **Dark / Light** theme toggle (`theme.ts`) using CSS custom properties and `localStorage` persistence.
9. **Internationalization — EN / RU / BE (`#21`):**
   - Built a zero-dependency typed localization engine (`i18n.ts`) with reactive UI re-rendering and translated all pages, modals, toasts, and artwork catalog descriptions (`lotTranslations.ts`) into English, Russian, and Belarusian.
10. **Responsive Header & Burger Menu (`#30`):**
    - Implemented an adaptive header (`Header.ts`, `Header.css`) with a collapsible mobile burger menu, dimmed backdrop, scroll lock, and responsive layout fixes across mobile viewports.
11. **Team Workflow, Code Review & Deployment (`#3`):**
    - Configured GitHub Pull Request templates, Kanban board automation, and Vercel environment variables, and conducted detailed Code Reviews across team PRs.
