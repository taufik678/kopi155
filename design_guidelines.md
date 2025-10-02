# Design Guidelines: Wonosalam Coffee Online Store

## Design Approach
**Reference-Based E-commerce** - Drawing inspiration from premium coffee e-commerce sites like Blue Bottle Coffee, specialty Shopify stores, and Indonesian artisanal brands. Focus on creating an aspirational yet approachable coffee shopping experience that emphasizes product quality and local authenticity.

## Core Design Principles
- **Craftsmanship First**: Showcase coffee quality through rich visuals and storytelling
- **Trust & Transparency**: Clear pricing, secure checkout indicators, authentic product information
- **Sensory Appeal**: Warm, inviting aesthetics that evoke the coffee experience

## Color Palette

**Light Mode:**
- Primary: 25 35% 25% (Deep Coffee Brown) - headers, primary buttons
- Secondary: 30 25% 85% (Warm Cream) - backgrounds, cards
- Accent: 160 40% 35% (Forest Green) - CTAs, highlights, trust badges
- Text: 20 20% 20% (Rich Charcoal)
- Background: 35 15% 95% (Soft Beige)

**Dark Mode:**
- Primary: 30 20% 90% (Light Cream) - text, important elements
- Secondary: 25 25% 15% (Dark Roast) - cards, elevated surfaces
- Accent: 160 35% 50% (Sage Green) - CTAs, links
- Text: 30 10% 85% (Off-White)
- Background: 20 15% 10% (Deep Brown-Black)

## Typography
- **Headings**: Playfair Display (serif) - 700 weight for elegance and craftsmanship
- **Body**: Inter (sans-serif) - 400/500 weights for readability
- **Prices**: DM Mono or similar monospace - 600 weight for clarity and emphasis
- Scale: text-sm (14px), text-base (16px), text-lg (18px), text-xl (20px), text-2xl (24px), text-4xl (36px), text-5xl (48px)

## Layout System
**Spacing Primitives**: Use Tailwind units of 2, 4, 6, 8, 12, 16, 20, 24
- Component padding: p-4 to p-8
- Section spacing: py-16 to py-24
- Card gaps: gap-6 to gap-8
- Container: max-w-7xl with px-4 to px-8

## Component Library

### Navigation
- Sticky top navigation with logo, product categories, cart icon with item count badge
- Mobile: Hamburger menu with slide-out drawer
- Cart icon prominently displayed with badge indicator
- Search bar integrated in header

### Hero Section
- Full-width hero (h-[500px] to h-[600px]) with high-quality coffee imagery
- Overlaid heading "Kopi Premium Wonosalam" with blur-backed CTA button
- Subtle overlay gradient for text readability
- Secondary message highlighting "Direct from Farmers" or similar trust element

### Product Grid
- 3-column grid on desktop (lg:grid-cols-3), 2-column on tablet (md:grid-cols-2), single column on mobile
- Product cards with:
  - Square product image (aspect-square) with hover zoom effect
  - Product name in heading font
  - Price in monospace font, prominent and large
  - "Add to Cart" button (accent color)
  - Stock status indicator if applicable
- Grid gap: gap-6 to gap-8

### Product Detail Page
- 2-column layout: image gallery left, details right
- Large product image with thumbnails
- Product name, price, description, roast level, origin info
- Quantity selector with increment/decrement buttons
- Prominent "Add to Cart" button
- Product details accordion (flavor notes, brewing recommendations, origin story)

### Shopping Cart
- Slide-out cart drawer from right side
- Line items showing product image, name, quantity controls, price
- Subtotal, shipping estimate, total
- "Proceed to Checkout" primary button
- "Continue Shopping" secondary link

### Footer
- 3-column layout: About/Contact, Quick Links, Social Media
- Newsletter signup with email input
- Payment method icons (trust indicators)
- Copyright and business registration info

### Trust Elements
- "100% Pure Coffee from Wonosalam" badges
- Secure checkout indicators
- Customer testimonial section with 2-3 reviews
- WhatsApp contact button (floating or in footer)

## Images

### Hero Image
Large, atmospheric photo of coffee being poured, coffee beans close-up, or Wonosalam coffee plantation landscape. Should evoke warmth and quality. Image should have natural vignetting or subtle overlay to ensure text readability.

### Product Images
Clean, well-lit product photography on neutral backgrounds. Since original URLs are from Google Images, implement placeholder images with proper aspect ratios (1:1 squares) showing coffee bags or coffee beans in professional studio lighting.

### Supporting Imagery
- About section: Photos of Wonosalam region or coffee farmers (authentic, documentary style)
- Process section: Images showing roasting, packaging, or brewing
- All images should maintain warm, natural color grading

## Interactions
- Smooth scroll behavior for navigation
- Product card hover: subtle lift (transform) and shadow increase
- Add to cart: Brief success animation/notification
- Cart drawer: Slide-in animation from right
- Image zoom on product detail hover
- Minimal, purposeful animations - avoid excessive motion

## Responsive Breakpoints
- Mobile: base (320px+)
- Tablet: md (768px+)
- Desktop: lg (1024px+)
- Wide: xl (1280px+)

## Key Pages Structure
1. **Homepage**: Hero + Featured Products + About Section + Testimonials + Newsletter + Footer
2. **Shop/Catalog**: Filter sidebar + Product grid + Pagination
3. **Product Detail**: Image gallery + Details + Related products + Reviews
4. **Cart**: Line items + Summary + Checkout button
5. **About**: Story of Wonosalam coffee + Mission + Contact

This design creates a professional, trustworthy coffee e-commerce experience that balances modern aesthetics with traditional Indonesian coffee culture authenticity.