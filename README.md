# Neopolitan Pizza — Waghodia Road

Official restaurant website, online ordering portal, table reservation system, and menu manager for **Neopolitan Pizza** at GF 22, Arcade, opp. Sumandeep Vidhyapeeth, Waghodia, Gujarat 391760.

> **Academic Project Notice:** This is an independent student project developed by **Shlok Negi** for the **IIMB BBA DBE Website Development Course**, created with permission strictly for academic purposes and not for commercial or financial use.

## Menu Categories

- Vegetarian Pizza
- Non-Vegetarian Pizza
- Garlic Bread
- Pasta
- Soup
- Salads
- French Fries
- Indian Starters
- Desserts
- Beverages
- Student & Café Combos

## Features

- **Curated Menu with Dietary Filters**: Clear Veg & Non-Veg indicators, Jain preparation options, spicy markers, category navigation across 11 categories, instant dish search, and itemized combo breakdowns.
- **Automatic Offers & Student Discount**: Exclusive tiered complimentary rewards — Free Coke above ₹299, Free Cheesy Garlic Bread & Free Delivery above ₹499, or Free Classic Margherita Pizza above ₹999 — plus Extra 5% Off for Students (`STUDENT5`).
- **Online Ordering & PDF Invoices**: Slide-out bag with Delivery and Takeaway modes, checkout form, and instant printable/PDF restaurant bills.
- **Table Reservation System**: Interactive dining booking with date, time slot, seating preference, party size, and confirmation pass management.
- **Menu & Store Manager**: Edit dish names, prices, descriptions, images, Veg/Non-Veg status, availability, bestseller flags, delivery fee, and tax rates live in the browser.

## Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

Configured with relative `./` Vite asset resolution and a ready-to-run GitHub Pages deployment workflow in `.github/workflows/deploy.yml`.

## Course Syllabus Alignment (Modules 1–8)

| Module | Concepts Covered | Applied In Project |
| :--- | :--- | :--- |
| **1 & 2** | Web architecture, color theory, typography, UI & CTAs | `#120E0C` Espresso, `#FAF6EE` Cream, `#B82925` Crimson, `Playfair Display` & `Plus Jakarta Sans`, hero & menu CTAs |
| **3** | Semantic HTML, `<ol>`/`<ul>`, `<a>`, `<img>`, HTML comments, `<form>` with `name` & validation, `<table>` | `<header>`, `<nav>`, `<main>`, `<section>`, `<ol>`/`<ul>`, `<table>`, named/validated forms in Reservations & Checkout |
| **4 & 5** | CSS selectors, combinators, pseudo-selectors, box model, `display`, `position`, Flexbox, Grid, `@media`, Tailwind CSS | Tailwind CSS utility system alongside explicit CSS box-model, combinator, pseudo-selector, and media rules |
| **6** | JavaScript variables, strings, numbers, control flow, arrays, objects, loops, functions | 50-item menu catalog array, tiered billing calculation functions, filter/search loops, state objects |
| **7** | DOM selection, attribute/content manipulation, event listeners, logic & animation | `document.title` / `meta` attribute updates, `addEventListener`, 3D WebGL pizza-making opening animation, category & cart animations |
| **8** | AI-assisted web development & final deployment project | Complete responsive production build deployed with academic credit |

