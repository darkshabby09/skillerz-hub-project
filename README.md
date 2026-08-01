# 🏋️ SHABBY'S GYM — Luxury Gold Edition (v2)

A premium, fully responsive **one-page gym marketing website** built with **only** HTML5, CSS3 and Vanilla JavaScript — no frameworks, no CSS libraries, no backend.

> Transform Your Body. Transform Your Life.

---

## 🚀 Quick Start

Just open **`index.html`** in any modern browser. No build step, no dependencies, no install.

```powershell
# optional: serve locally
python -m http.server 8000 --directory "shabbys-gym"
# then visit http://localhost:8000
```

## 📁 File Structure

```
shabbys-gym/
├── index.html    → Full semantic single-page markup
├── style.css     → All styling, animations & responsiveness
├── script.js     → All interactivity (vanilla JS)
├── images/       → 50 real stock photos (products, facilities, coaches,
│                   gallery, transformations) — see list below
└── README.md
```

> Every card uses a **real photo** from `images/`, layered over a gold-gradient fallback — so if a photo is missing, the site still renders beautifully and works offline.
>
> **Products:** each of the 20 store items shows its own **real product photo** (named after the product in `images/`). To add/swap a product photo, drop a file like `Whey Protein.jpg` into `images/` and set `img: 'Whey Protein.jpg'` on that product in `script.js` — the card updates instantly.

### 📸 Image inventory (`images/`, 50 files, ~4.6 MB)

| Group | Files |
|-------|-------|
| Facilities (12) | `fac_cardio, fac_strength, fac_crossfit, fac_power, fac_yoga, fac_zumba, fac_pool, fac_sauna, fac_steam, fac_locker, fac_cafe, fac_parking` |
| Coaches (6) | Real trainer photos named after each coach: `Marcus Reed.jpg`, `Sofia Almeida.jpg`, `David Chen.jpg`, `Elena Petrova.jpg`, `Jamal Carter.jpg`, `Nina Okafor.jpg` |
| Products (20) | Real photos named after each product (e.g. `Pro Whey Isolate.jpg`, `BCAA Recovery.jpg`, …) — drop a photo into `images/` named like the product and it will show automatically |
| Gallery (9) | `gal_1 … gal_9` |
| Online Training (6) | Real method photos supplied by the client: `Live Sessions.jpg`, `Recorded Videos.jpg`, `Workout plan .jpg`, `Diets Plans.jpg`, `Progress Tracking.jpg`, `Video Consultation.jpg` |

> Photos are free stock images (Unsplash CDN), used here as demo content. Trainers & before/after shots are **representative stock athletes**, not real named people.

## 🎨 Design Language (v2 changes)

- **Gold / champagne luxury palette** — `#FFD54A`, `#E8C268`, `#C68A3C`, `#FFB300`, `#FFF3D6` accents on **warm dark** backgrounds (`#0A0805`, `#12100B`, `#1A1610`)
- Gradients & glow reserved for **accents** (headings, buttons, icons, active states); card fills stay flat/dark for readability
- Typography reduced to **2 font families / 4 weights** (Oswald + Rajdhani) with `font-display: swap`
- **Placeholder product brands only** (no real trademarks): Apex Nutrition, IronCore, PureGain, VoltFuel, TitanForm + SHABBY'S own gear

## 💰 Pricing — everything in **USDT**

| Item | Price (USDT) |
|------|--------------|
| Basic membership | $25 / month |
| Standard membership ⭐ (Most Popular) | $45 / month |
| Premium membership | $75 / month |
| Elite membership | $120 / month |
| Personal training | from $35 / session |
| Online training | from $19 / month |
| All store products | e.g. $54.99, $47.50, $12.99 … (tagged `USDT`) |

## ⚡ Performance Budget (spec §3)

- Particle effects: **hero only**, capped at **~40–55 particles**, **paused when hero is off-screen** (IntersectionObserver)
- **Backdrop-filter/blur on ≤ 3 visible elements** (navbar, mobile drawer, active modal) — never on scrolling layers
- Motion uses `transform`/`opacity` only (no layout-triggering properties)
- Map iframe is `loading="lazy"`; all visuals are inline SVGs (zero external requests)
- **Loader skipped on repeat visits** via `sessionStorage`
- `prefers-reduced-motion` disables parallax, particles and cursor-follow

## ✨ Features

- **Loader** — animated gold logo, glowing weights, progress bar (skippable, 1.5s target). Fades out smoothly and the hero reveals with a gentle staggered fade-up **after** the loader lifts — the intro feels continuous, never abrupt
- **Custom cursor** — dot + trailing ring that grows/glows on hover; desktop-only, falls back to default on touch
- **Draggable icons** — dumbbell etc. chase the cursor with spring easing + 3D tilt, return to rest; replaced by idle float on touch
- **Sticky glass navbar** that shrinks on scroll + mobile drawer
- **Hero** — animated gold gradient title, typing subtitle, animated stat counters, floating 3D dumbbell, mouse parallax
- **About / Facilities / Programs / Coaches / Membership** — glassmorphism, 3D tilt, hover glow
- **Personal training booking form** — full client-side validation + success animation (price shown in USDT)
- **BMI calculator** — animated gold gauge, category + tips
- **Calorie calculator** — animated count-up (Mifflin-St Jeor)
- **Before/After transformations** — real side-by-side comparison photos supplied by the client
- **Testimonial carousel** — autoplay (pauses on hover), arrows, dots
- **Filterable gallery + lightbox** (keyboard-navigable, ESC/arrows)
- **FAQ accordion**, **contact form**, **map**, **newsletter**, **back-to-top**
- Scroll progress bar, scroll-reveal animations
- Fully responsive — tested at 360–428px / 768–1024px / 1280–1440px / 1920px+; no horizontal scroll
- Keyboard-focusable with `focus-visible` outlines, WCAG AA-friendly contrast

## 🗺️ Build Phases (as delivered)

- **Phase 1 — Core marketing site:** loader → navbar → hero → about → facilities → programs → membership → coaches → testimonials → gallery → FAQ → contact → footer ✅
- **Phase 2 — Interactive tools:** booking form, BMI + calorie calculators, before/after sliders ✅
- **Phase 3 — Storefront (cosmetic only):** product showcase with placeholder brands, wishlist + learn-more; **no real checkout** ✅

## 📱 Mobile Optimised

The site is built to look great and run fast on phones and tablets:

- **Hero** uses `100svh` so it fills the screen without being hidden under the mobile URL bar
- **Mobile drawer** uses `100dvh` + a dimmed **backdrop** (tap anywhere outside to close), with safe-area insets for notched phones
- **≤480px breakpoint**: smaller hero type, 2×2 stat grid, fewer/smaller floating icons so they never cover text, full-width buttons, compact cards, smaller gallery tiles
- **Touch-friendly**: testimonial carousel supports **swipe**, buttons/cards have generous tap targets, `-webkit-tap-highlight` removed, no horizontal scroll at any width
- **Lazy photo loading**: all below-the-fold cards (facilities, programs, coaches, gallery, transformations) load their photo only when scrolled near — fast first paint on mobile data
- **Reduced-motion** respected (disables parallax, particles, custom cursor)

## 📱 Quick check
Open the site on your phone (or DevTools device mode) and resize 360px → 428px → 768px → 1280px → 1920px+ — no horizontal scroll, no overflow, everything tappable.

---

© SHABBY'S GYM. Crafted with 💜 & intensity. All prices in USDT.
