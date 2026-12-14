# Mma Mophuting's Kitchen — Online Ordering & Operations

Clean, white-first multi-role ordering and operations web app for **Mma Mophuting's Kitchen** (`7527 Silver Avenue, Gaufi le African Shop, Springs`), built as a zero-build static site for GitHub Pages.

## Views

Use the **Demo view** switcher at the top to test each role:

- **Customer:** Editorial white storefront with a curated **Popular** section, progressive disclosure (**Show more** per category), tap-to-customize **Item Detail** sheets with quick extras and special instructions, 1-tap corner quick-add (`+`), sticky category tabs + inline search, automatic Springs area delivery fee calculation, and a 4-step order status tracker.
- **Kitchen:** Clean active prep queue with a consolidated **To prepare** summary strip, **Ready for pickup** counter tab, and **Menu availability** stock toggles.
- **Driver:** Focused mobile delivery list ordered closest-first with a single-line cash/card summary, Google Maps directions link, Call/WhatsApp shortcuts, and 1-tap delivery completion.
- **Manager:** Borderless **Overview** metrics (sales, order split, cash vs. card, category & time-of-day trends, WhatsApp summary & CSV export), **Menu** management (inline pricing, availability toggles, progressive `+ Add item` drawer), and **Settings** (store status & delivery fee rules).

## Customising the Color Theme

All visual tokens live at the top of `styles.css` under `:root`, alongside **4 WCAG AA–verified color presets** (Warm Terracotta, Uber Eats Minimal, Kasi Golden Ochre, and Deep Slate & Crimson). Uncomment any preset block to restyle the entire app in one place.

## Replacing Menu Photos

Menu thumbnails (`240×240` JPEGs) live in `images/`. Replace any file using the same filename or point an item's `img` property in `data.js` (or the Manager **Menu** tab) to a new path or URL.
