# Unsplash → Self-Hosted WebP Manifest

Source pages: `novacart.html` and `apex-living.html` in `~/workspace/agency-web-redesign/`
(`index.html` Unsplash testimonial avatars excluded by design.)
All images downloaded from images.unsplash.com with curl and re-encoded to WebP quality 82 with Pillow.
Every file verified: `file` reports RIFF Web/P (VP8) and PIL `Image.open` + `.verify()` passes.

**Totals: 13 images, 690,078 bytes (~674 KB). Failures: 0.**

## novacart.html — 7 distinct photos

| Original Unsplash URL(s) | Local path | Dimensions | Size |
|---|---|---|---|
| `https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80` | `images/novacart-headphones-hero.webp` | 900×600 | 20,662 B |
| `https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=700&q=80` and `…&w=150&q=80` (card + cart thumb) | `images/novacart-headphones-anc-pro.webp` | 700×469 | 8,444 B |
| `https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=80` and `…&w=150&q=80` (card + cart thumb) | `images/novacart-smartwatch-apex-horizon.webp` | 700×509 | 7,104 B |
| `https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=700&q=80` and `…&w=150&q=80` (card + cart thumb) | `images/novacart-keyboard-nordic.webp` | 700×469 | 27,492 B |
| `https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=700&q=80` and `…&w=150&q=80` (card + cart thumb) | `images/novacart-earbuds-aura.webp` | 700×394 | 15,236 B |
| `https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=700&q=80` and `…&w=150&q=80` (card + cart thumb) | `images/novacart-mouse-precision.webp` | 700×469 | 9,070 B |
| `https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=700&q=80` and `…&w=150&q=80` (card + cart thumb) | `images/novacart-ring-onyx.webp` | 700×1244 | 40,668 B |

Roles (from alt text / product names in the page):
- `novacart-headphones-hero.webp` — "NovaCart Signature Wireless Headphones" (hero, requested w=900, kept)
- `novacart-headphones-anc-pro.webp` — "Nova ANC Pro Wireless Headphones" ($249)
- `novacart-smartwatch-apex-horizon.webp` — "Apex Horizon Smart Timepiece" / Apex Horizon Smartwatch ($189)
- `novacart-keyboard-nordic.webp` — "Nordic Mechanical Tactile Keyboard" / Nordic Custom Keyboard ($145)
- `novacart-earbuds-aura.webp` — "Aura Wireless Hi-Fi Earbuds" ($129)
- `novacart-mouse-precision.webp` — "Precision Aluminum Wireless Mouse" / Precision Laser Mouse ($89)
- `novacart-ring-onyx.webp` — "Titanium Health Tracker Ring" / Onyx Biometric Ring ($299)

Note: each product photo is used twice in the page (w=700 card image + w=150 cart-thumbnail in the `addToCart` button and the default-cart JS). One local file per photo ID covers both uses; the w=150 thumbs were not downloaded separately.

## apex-living.html — 6 distinct photos

| Original Unsplash URL(s) | Local path | Dimensions | Size |
|---|---|---|---|
| `https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=80` (hero CSS background) and `…&w=800&q=80` (card) | `images/apex-penthouse-lumina-dubai.webp` | 1600×1067 | 281,276 B |
| `https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=800&q=80` | `images/apex-villa-belair.webp` | 800×534 | 40,628 B |
| `https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80` | `images/apex-penthouse-mayfair.webp` | 800×533 | 59,010 B |
| `https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80` | `images/apex-loft-tribeca.webp` | 800×595 | 57,546 B |
| `https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80` | `images/apex-palace-emirates-hills.webp` | 800×600 | 70,420 B |
| `https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80` | `images/apex-house-trousdale.webp` | 800×544 | 52,522 B |

Roles (from alt text in the page):
- `apex-penthouse-lumina-dubai.webp` — "The Lumina Penthouse, Dubai Marina" (hero; page requested w=1800, lowered to the 1600 px hero cap)
- `apex-villa-belair.webp` — "Bel-Air Modern Architectural Haven"
- `apex-penthouse-mayfair.webp` — "Mayfair Private Georgian Penthouse"
- `apex-loft-tribeca.webp` — "Tribeca Architectural Loft"
- `apex-palace-emirates-hills.webp` — "Emirates Hills Mediterranean Palace"
- `apex-house-trousdale.webp` — "Trousdale Estates Modern Glass House"

## Failed downloads

None. All 13 downloads returned HTTP 200 on the first attempt; no retry or fallback was needed.
