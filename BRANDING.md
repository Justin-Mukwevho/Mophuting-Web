# Mma Mophuting's Kitchen — Deslopified Branding & UI Spec

## 1. Visual Direction
Warm, bold, high-appetite kasi takeaway aesthetic. Grounded and tactile—like a clean modern street-food counter, not a generic SaaS template.
- **1 Memorable Brand Signature:** The warm charcoal-and-flame palette paired with a single thin African geometric diamond trim divider (used once on the page, e.g., header/footer edge).
- **Photography First:** Real, hearty food photography (kotas, dagwoods, pap & steak) provides the visual richness. Keep UI chrome quiet so the food pops.

## 2. Color Tokens (WCAG >= 4.5:1 Contrast Enforced)
- **Primary Brand (Flame Orange):** `#D84315` — Primary CTAs (`Add to Order`, `Checkout`), active category tab. Always paired with `#FFFFFF` text.
- **Secondary Accent (Golden Mustard):** `#FFB300` — Price highlights on dark backgrounds, star/featured indicator only. Never used for body text on light backgrounds.
- **Dark Surface (Charcoal Espresso):** `#1C1410` — Header, hero banner, dark mode / kitchen tablet background.
- **Light Surface (Warm Cream):** `#FAF6F0` — Main page background (warmer and cleaner than pure `#FFFFFF`).
- **Card Surface:** `#FFFFFF` — Clean white menu item surfaces with subtle elevation (`0 1px 3px rgba(28,20,16,0.08)`), no heavy borders.
- **Primary Text:** `#1C1410` (on light) / `#FAF6F0` (on dark).
- **Muted Text:** `#5C4D44` (on light) / `#C7B9AE` (on dark).
- **Status Colors (Functional Only):**
  - Open / Delivered: `#2E7D32`
  - Preparing / In Progress: `#D84315`
  - Closed / Sold Out: `#B71C1C`

## 3. Typography
- **Display / Headings:** Bold, punchy sans-serif or condensed display (e.g., `Oswald`, `Barlow Condensed`, or `Plus Jakarta Sans` ExtraBold). Short, verb-led titles (`Order Kotas`, `Build Your Extras`).
- **Body & Prices:** Clean geometric sans-serif (`Inter` or `DM Sans`). Use `tabular-nums` for all prices (`R20`, `R75`, `R100`) so columns align cleanly.
- **No Monospace UI:** Never use monospace fonts for labels, buttons, or tags.
- **Digits Only:** Always write `R75+`, `R12`, `06:00 – 20:00` (never spell out numbers).

## 4. Layout & Component Rules
- **No Box-in-a-Box:** Group menu categories (`Main Menu`, `Dagwood Menu`, `Hot Food`, `Extras`, `Refreshments`) with generous whitespace and clear section headings—not nested bordered boxes.
- **Menu Item Row/Card:** Left: crisp square food photo (rounded `8px`). Middle: Item number + name, concise ingredient list (`Bread, Atchar, Cheese, Russian, Chips`). Right: bold price (`R48`) and a compact `+ Add` button.
- **Actionable Badges Only:** Display `Free Delivery R75+` in the top utility bar (with `R12 around Platinum under R75`) and real open/closed status based on trading hours. No decorative `NEW`, `HOT`, or `LIVE` pills.
- **Iconography:** Single consistent line-icon set (e.g., Lucide, `1.75px` stroke). Zero emojis in navigation, buttons, or headers.
- **Order Journey Stepper:** Clean 4-step horizontal progress bar (`Received` -> `Preparing` -> `Out for Delivery` -> `Delivered`) using solid fills and clear timestamps—no pulsing halos or glassmorphism.

## 5. Strict Anti-Slop Guardrails (Do Not Generate)
- No glassmorphism (`backdrop-blur`), neon glows, or flame/fire background gradients.
- No all-caps eyebrow labels above every section heading.
- No fake customer testimonials, star ratings, or stock chef photos.
- No decorative colored left-stripes on cards.