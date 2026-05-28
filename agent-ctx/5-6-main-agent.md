# Task ID: 5-6 — QR Code & Figma SVG Handoff Files

## Agent: Z.ai Code (Main)

## Summary
Created two design handoff deliverables for the Zara mobile shopping prototype:
1. QR code SVG pointing to local prototype URL
2. Comprehensive Figma SVG handoff with all 10 screens as layered groups

## Files Created

### 1. QR Code
- `/home/z/my-project/qr/local-preview.svg` — SVG QR code encoding `http://localhost:3000`
  - 300x300px, white background, dark (#111111) modules
  - ZARA logo text overlay in center
  - Error correction level M to support logo overlay
- `/home/z/my-project/qr/regenerate-qr.js` — Regeneration script using `qrcode` npm package

### 2. Figma SVG Handoff
- `/home/z/my-project/figma/zara-high-fidelity-frames.svg` — Complete design handoff (54KB, 4190×972px)
- `/home/z/my-project/figma/generate-figma-svg.js` — Generation script for programmatic SVG creation

## Figma SVG Details

### Canvas Layout
- 4190×972px total canvas
- 10 screens at 375×812px (standard mobile wireframe)
- 40px gaps between screens
- 40px left/right padding, 90px top padding for title

### Screen Organization (left to right)
1. **Splash Screen** (`screen-01-splash`) — ZARA logo, subtitle, loading bar
2. **Home Screen** (`screen-02-home`) — Search bar, hero banner, categories, trending/recommended sections, bottom nav
3. **Search Screen** (`screen-03-search`) — Search input, trending chips, recent searches, filter chips
4. **Product Listing** (`screen-04-listing`) — Header with back, filter/sort bar, 2-column product grid
5. **Product Detail** (`screen-05-product-detail`) — Image gallery, color/size selectors, ADD TO CART
6. **Cart Screen** (`screen-06-cart`) — Cart items with qty controls, coupon, price breakdown, CHECKOUT
7. **Checkout Screen** (`screen-07-checkout`) — 3-step progress stepper, address card, delivery methods, order summary
8. **Payment Screen** (`screen-08-payment`) — UPI/Card/Wallet/COD options, security badge, PAY button
9. **Order Success** (`screen-09-order-success`) — Green check, order timeline, Track Order/Continue Shopping
10. **Profile Screen** (`screen-10-profile`) — Avatar, name/email, menu items, Logout

### Each Screen Includes
- Phone frame (rounded rect with 42px radius, 2px stroke)
- Dynamic Island (110×28px pill at top)
- Status bar (9:41, signal bars, battery)
- Home indicator (120×4px bar at bottom)
- Screen label below each phone frame
- All content using design system colors

### Design System Colors Referenced
- Primary Black: #111111
- White: #FFFFFF
- Beige: #D9C6B0
- Soft Gray: #F5F5F5
- Sand Accent: #CBB89D
- Text Gray: #8E8E8E
- Light Gray: #F0F0F0
- Red: #E53E3E
- Green: #22C55E
- Gold: #FBBF24

### Footer
- Color palette reference strip at bottom for quick reference in Figma

## Dependencies Added
- `qrcode@1.5.4` (dev dependency) — for QR code SVG generation

## Notes
- Both generation scripts accept parameters for URL and output path
- Figma SVG uses semantic group IDs (`screen-01-splash`, etc.) for easy layer identification
- All text elements use `font-family="Poppins, Arial, sans-serif"` matching the prototype
- QR code uses error correction level M to tolerate the center ZARA logo overlay
