---
Task ID: PAGES-E
Agent: general-purpose (Next.js page builder)
Task: Build four Next.js App Router pages for Lumière Beauty Lounge (faq, contact, careers, book)

Work Log:
- Read `/home/z/my-project/worklog.md` (BUILD-1 + IMG-1 history) and `/home/z/my-project/agent-ctx/PAGES-D-general-purpose.md` to understand prior agents' work and shared patterns.
- Reviewed shared infrastructure:
  - `src/components/site/{page-hero,reveal,section-heading}.tsx` for layout primitives.
  - `src/lib/salon-data.ts` for `faqs`, `careers`, `services`, `stylists`, `salonInfo` (phone/whatsapp/email/address/hours/landmarks/social/mapEmbed/mapQuery).
  - `src/lib/salon-images.ts` `getImage(key, index)` for real-photo URLs.
  - `src/lib/store.ts` `useSalonStore().openBooking()` for the quick booking modal.
  - `src/components/site/booking-modal.tsx` for the canonical 3-step booking flow + `TIME_SLOTS` + `STEPS` pattern (mirrored on the dedicated `/book` page).
  - `src/app/api/{booking,contact}/route.ts` to confirm the JSON request/response shape.
  - `src/app/globals.css` to confirm tokens: `bg-background/text-foreground`, `bg-primary/text-primary`, `text-muted-foreground`, `bg-secondary`, `border-border`, `bg-blush`, `text-salon-rose`, `text-salon-gold`, `bg-salon-gold`, `font-serif`, `scroll-elegant`.
- **Layout infra fix**: added `<SonnerToaster position="top-center" richColors closeButton />` (from `@/components/ui/sonner`) to `src/app/layout.tsx` alongside the existing radix `<Toaster />`. Without this, every `toast()` call from `sonner` (used by BookingModal, Footer and now the new Contact/Book pages) would silently no-op.
- Wrote `/home/z/my-project/src/app/faq/page.tsx` ("use client"):
  - `PageHero` eyebrow "Good to know" / title "Frequently asked questions" / description / `imageKey="salonReception" imageIndex={1}`.
  - Hero children: "Book now" (calls `openBooking()`) + "Call us" outline button (`tel:` link).
  - `categories = Array.from(new Set(faqs.map(f => f.category)))` then per-category `<section>` with `HelpCircle`-in-circle heading and shadcn `Accordion` (type=single, collapsible). Each `AccordionItem` is `rounded-xl border border-border/70 bg-card px-5 shadow-sm`.
  - "Still have questions?" closing card: `mt-12 rounded-3xl bg-foreground p-8 text-center text-background`, `MessageCircle` icon in `text-salon-gold`, h2 + description, two buttons — "Contact us" (`bg-background text-foreground`, links to `/contact`) + "WhatsApp us" outline (`wa.me` link).
  - Every section wrapped in `<Reveal>` for scroll animation.
- Wrote `/home/z/my-project/src/app/contact/page.tsx` ("use client"):
  - `PageHero` eyebrow "Get in touch" / title "We'd love to hear from you" / description about 24-hour response / `imageKey="salonReception" imageIndex={0}`. Child: "Book appointment" (`openBooking()`).
  - 2-col grid (`lg:grid-cols-2 gap-10`):
    - Left: "Visit, call or message" h2 + subtitle; 2×2 grid of contact Cards (Address / Phone / Email / WhatsApp) each with icon circle + title + lines + smart "Call now/Send email/Open chat/Get directions" link; Opening hours Card listing `salonInfo.hours` with note badges; "Getting here" Card with `salonInfo.landmarks` and `Navigation` icons; social row ("Follow us:" + Instagram/Facebook/YouTube icon-circle links).
    - Right: Contact form Card (`p-6 sm:p-7`) with state `{name, email, phone, subject, message}`, `submitting`, `done`. Submit POSTs JSON to `/api/contact`; on `data.ok` shows `toast.success` and swaps form for a green-circle `CheckCircle2` "Message sent!" success state with "Send another" button. Fields: Name* + Phone (2-col), Email* (full), Subject (default "General enquiry"), Message* Textarea (`min-h-120px` rounded-xl). Submit button: full-width, `rounded-full bg-primary` with `Send` icon.
  - Map iframe below form: `rounded-2xl border h-72` with `src={salonInfo.mapEmbed}`.
- Wrote `/home/z/my-project/src/app/careers/page.tsx` ("use client"):
  - `PageHero` eyebrow "Careers" / title "Build your craft with us" / description / `imageKey="stylist2" imageIndex={1}` (no children per spec).
  - "Why Lumière" / "A place to grow" `SectionHeading` + 4-perk grid (`sm:grid-cols-2 lg:grid-cols-4`): Continuous training (`GraduationCap`), Real work-life balance (`Heart`), Best commission in town (`Sparkles`), Health & wellness (`CheckCircle2`). Each Card `p-6` with icon circle + serif h3 + muted-foreground description; `hover:shadow-md`.
  - "Open positions" / "Current openings" `SectionHeading` on `bg-blush py-14` section; `careers` rendered as a vertical stack (`flex max-w-4xl flex-col gap-4`). Each Card `p-6` flexes col→row (`md:flex-row md:items-center md:justify-between`): left = title (font-serif text-xl) + type Badge + description + meta row (`MapPin` location, `Briefcase` experience, `Clock` type); right = "Apply" button (`mailto:${salonInfo.email}?subject=Application: ${encodeURIComponent(r.title)}`) with `Send` icon.
  - "Don't see your role?" general-application card: `mt-10 rounded-3xl bg-foreground text-background p-8 col→row`, `Heart` icon on `bg-salon-gold` circle, h2 + description, "Get in touch" button (`mailto:`, `bg-background text-foreground`) with `ArrowRight`.
  - Closing "Come see us in person" CTA section that meaningfully uses the remaining imports: `getImage("salonInterior2", 0)` for a thumbnail, `Link` to `/team`, and `openBooking()` from `useSalonStore` for a "Book a tour" button — also satisfies the spec's required imports without dead code.
- Wrote `/home/z/my-project/src/app/book/page.tsx` ("use client") — a dedicated full-page booking experience in addition to the quick modal:
  - `TIME_SLOTS` (20 × 30-min from 10:00 AM → 7:30 PM) and `STEPS = ["Service", "Details", "Confirm"]` constants.
  - State: `step`, `submitting`, `done`, `serviceSlug`, `stylistSlug`, `date` (Date|undefined), `time`, `name`, `phone`, `email`, `branch` ("Hayes Valley"), `specialRequests`, `contactMethod` ("Phone"). `bookingRef` (`LUM-XXXXXX`) generated once via `useState` initializer.
  - Light hero (no PageHero component): `bg-blush py-12 text-center` with `Badge "Booking"`, h1 "Book your appointment" (font-serif text-4xl), subtitle "Choose your service, stylist and time. Takes under two minutes.".
  - Main card: `max-w-3xl mx-auto -mt-4 relative z-10 bg-background rounded-3xl border shadow-xl p-6 sm:p-8`.
  - Step indicator: 3 steps with circles + labels + connector lines. Completed = `bg-primary text-primary-foreground`; current = `bg-primary text-primary-foreground ring-4 ring-primary/15`; future = `bg-secondary text-muted-foreground`. Completed circle shows `CheckCircle2`, otherwise the step number.
  - Step 0 (Service): Service Select (all services with "from $X"), Stylist Select (with ★ rating), Calendar (disabled past dates), 20-slot time grid (`grid-cols-2 sm:grid-cols-3 max-h-[280px] overflow-y-auto scroll-elegant`). When a service is selected, an info box shows `shortDescription · duration · from $X`.
  - Step 1 (Details): Name* + Phone* (2-col), Email + Branch (2-col; Branch Select has only "Hayes Valley, San Francisco"), contact method RadioGroup rendered as 3 labelled cards (Phone/WhatsApp/Email), special-requests Textarea (`min-h-100px`).
  - Step 2 (Confirm): summary Card (`bg-secondary/40 p-5`) with `<dl>` of Service / Stylist / Date & time / Branch / Name / Phone / Email (if set) / Contact via / Special requests (if set); price row "Starting price" + `$X` in font-serif text-xl text-primary; cancellation-policy note.
  - Done state: green-circle `PartyPopper` icon, "You're all set, {firstName}!" h3, confirmation text with service/stylist/date/time, booking-ref card (random `LUM-XXXXXX`, branch + ", San Francisco", contact), confirmation+reminder note (mentions `salonInfo.phone`), "Done" button linking to `/`. `window.scrollTo({ top: 0, behavior: "smooth" })` on success.
  - Footer nav: Back (Cancel if step 0 → `window.location.href = "/"`; otherwise `setStep(s => s - 1)`) + Continue (disabled on step 0 unless service+stylist+date+time; disabled on step 1 unless name≥2 chars and phone≥10 digits) / "Confirm Booking" on step 2 (calls `submit` which POSTs to `/api/booking`). Submit button shows `CalendarHeart` icon when not submitting.
  - Trust strip below the card (3-col on `sm`): `ShieldCheck` "Free cancellation · Up to 4 hours before your slot", `Clock` "2-minute booking · Instant confirmation, no waiting", `Phone` "Need help? · Call {salonInfo.phone}" (`tel:` link).
- Design-system adherence: `bg-background / text-foreground / bg-primary / text-primary-foreground / text-muted-foreground / bg-secondary / border-border / bg-blush / text-salon-rose / text-salon-gold / bg-salon-gold`; `font-serif` for all h1/h2/h3; major sections `py-14 sm:py-20`; container `mx-auto max-w-7xl px-4 sm:px-6 lg:px-8` (or `max-w-3xl` for FAQ/Book); cards `border-border/70`; all buttons `rounded-full`; every price formatted with `$`; multiple `<Reveal>` wrappers; real photos via `getImage` only — no AI image generation.
- US-dollar pricing throughout (no `₹` anywhere). Branch hardcoded to "Hayes Valley, San Francisco" (not "Indiranagar").

Verification:
- `bun run lint` → 0 errors, 0 warnings.
- `curl http://localhost:3000/faq` → HTTP 200 (compile ~856ms, render ~190ms on first hit, ~3ms compile on subsequent).
- `curl http://localhost:3000/contact` → HTTP 200.
- `curl http://localhost:3000/careers` → HTTP 200.
- `curl http://localhost:3000/book` → HTTP 200.
- Spot-checked rendered HTML for key markers on each page:
  - `/faq`: "Good to know", "Frequently asked questions", "Still have questions", "Booking", "Pricing", "Cancellation".
  - `/contact`: "Get in touch", "Visit the salon", "Opening hours", "Getting here", "Send us a message".
  - `/careers`: "Build your craft", "Why Lumière", "A place to grow", "Open positions", "see your role", "Come see us".
  - `/book`: "Book your appointment", "Booking", "Service", "Details", "Confirm", "Free cancellation", "2-minute booking".
- `tail` of `dev.log` shows successful GETs for all four new routes (and parallel agents' routes) with no compile/runtime errors.

Stage Summary:
- Four production-ready Next.js 16 App Router pages delivered, all returning HTTP 200, lint-clean, and consistent with the existing Lumière design system. Real photos only (no AI image generation). US-dollar pricing throughout. Mobile-first responsive layouts with proper ARIA labels and semantic HTML. Sonner toaster mounted at the layout level so all `toast()` calls (existing and new) display correctly.
- File paths:
  - `/home/z/my-project/src/app/faq/page.tsx`
  - `/home/z/my-project/src/app/contact/page.tsx`
  - `/home/z/my-project/src/app/careers/page.tsx`
  - `/home/z/my-project/src/app/book/page.tsx`
- One shared-infrastructure change: added `<SonnerToaster />` to `src/app/layout.tsx` (required for `toast` from `sonner` to actually display anywhere in the app).
