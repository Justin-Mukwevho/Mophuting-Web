# Mma Mophuting's Kitchen — Ordering & Operations Platform (v1)

Low-data, multi-role web ordering and staff coordination mockup built for **Mma Mophuting's Kitchen** (`7527 Silver Avenue, Gaufi le African Shop, Springs, Gauteng`) by **Version Engineering Evolution Digital**.

Designed as a lightweight static application (zero build step, GitHub Pages ready) tailored for township connectivity—combining offline-tolerant local queuing, distance-tier delivery pricing, and frictionless 1-tap confirmations without PIN codes or battery-draining live GPS tracking.

## Multi-Role Portals

Use the top **Platform View** bar to switch roles live during a demo:

- **Customer Storefront:** Browse categorized menu items with photos, search, live open/closed trading hours, smart Springs distance & delivery fee calculation (`Free on R75+` / `R12` local Platinum radius, `R20` extended Springs radius, `6+ km` Call & Collect prompt), optional kitchen notes, WhatsApp order forwarding, and existing-order lookup.
- **Kitchen Tablet Display:** High-contrast ticket queue ordered oldest-first with an aggregated **Active Prep Batch** counter for grill/fryer batching, counter pickup shelf for Call & Collect orders, and a 1-tap **Quick Stock (86 Item)** drawer.
- **Driver Mobile Route:** Closest-first stop sequence, upcoming kitchen count, cash-float vs. card-machine speedpoint summary, external Google Maps directions link, 1-tap customer Call/WhatsApp, and 1-tap **Mark Delivered** logging.
- **Manager Control & Analytics:**
  - *Analytics & Orders:* Daily revenue, Cash Bag vs. Card Machine reconciliation, 1-click WhatsApp Cash-Up & CSV export, Category Sales Mix (`Kotas vs. Dagwoods vs. Hot Food`), Peak Hours volume, Top Selling Items, Springs Zone breakdown, and customer issue resolution.
  - *Menu & Stock CMS:* Add daily specials, update item prices inline, and toggle stock availability live.
  - *Store & Delivery Rules:* Override trading status (`Auto`, `Force Open`, `Pause Orders`) and configure local/extended delivery fees and free-delivery thresholds.

## Key Operational Mechanics

- **15-Minute Frictionless Finalization:** Once a driver logs an order as `Delivered`, a 15-minute window opens on the customer's tracker to either confirm receipt or report an issue (which pauses finalization and alerts the Manager). Otherwise, the order finalizes automatically.
- **Offline Queue Simulation:** Click **Low-Data Sync Ready** in the top bar (or disconnect network) to test local queuing (`localStorage`) while offline; queued actions sync automatically when back online.

## Project Structure

- `index.html` — Single-page multi-role markup (Customer, Kitchen, Driver, Manager, Checkout/Tracker modal).
- `styles.css` — Responsive layout and WCAG-compliant brand tokens (see `BRANDING.md`).
- `data.js` — Store config, trading hours, Springs delivery zones, and default menu seed data.
- `app.js` — Cart, smart delivery pricing, multi-role state, 15-minute auto-finalization, analytics, and CMS logic.
- `images/` — Local `240×240` optimized food/drink thumbnails (replace any file using the same filename or update `img` in `data.js` / Manager CMS).

## Local Preview & Deployment

Hosted directly from `master` via **GitHub Pages** (`.nojekyll` included). To preview locally, open `index.html` in a browser or serve the root folder with any static server (e.g., `npx serve .`).
