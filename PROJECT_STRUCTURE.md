# VietYum — Project Structure

```
vietyum/
├── src/
│   ├── app/                          # Next.js 15 App Router
│   │   ├── layout.tsx                # Root layout (fonts, Material Symbols CDN)
│   │   ├── globals.css               # Tailwind v4 design tokens (@theme)
│   │   ├── page.tsx                  # / — Welcome / Auth screen
│   │   ├── discover/
│   │   │   └── page.tsx              # /discover — Restaurant listing + search + filter
│   │   ├── restaurant/
│   │   │   └── [id]/
│   │   │       └── page.tsx          # /restaurant/:id — Restaurant detail (Server Component)
│   │   ├── cart/
│   │   │   └── page.tsx              # /cart — Cart with qty controls + order summary
│   │   └── checkout/
│   │       └── page.tsx              # /checkout — Payment + confirm & pay flow
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── TopAppBar.tsx         # Shared top bar (logo / back-button mode)
│   │   │   └── BottomNav.tsx         # Mobile bottom navigation (4 tabs)
│   │   ├── cards/
│   │   │   └── RestaurantCard.tsx    # Restaurant card (featured / regular)
│   │   ├── cart/
│   │   │   └── CartItemRow.tsx       # Cart item row with − qty + controls
│   │   └── restaurant/
│   │       └── RestaurantDetailClient.tsx  # Restaurant detail UI (Client Component)
│   │
│   ├── lib/
│   │   └── mockData.ts               # 4 mock restaurants with full menu data
│   │
│   ├── store/
│   │   └── cartStore.ts              # Zustand cart state (add / remove / updateQty / clear)
│   │
│   └── types/
│       ├── restaurant.ts             # Restaurant & MenuItem interfaces
│       └── cart.ts                   # CartItem interface
│
├── public/                           # Static assets
├── next.config.ts
├── tsconfig.json
├── postcss.config.mjs
└── package.json
```

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 (CSS-based config via `@theme`) |
| State | Zustand |
| Fonts | Playfair Display + Inter (next/font/google) |
| Icons | Material Symbols Outlined (Google CDN) |
| Data | Mock data (no backend) |
| Deploy | Vercel (free tier) |

## Screens & Routes

| Route | Screen | Type |
|---|---|---|
| `/` | Welcome / Auth | Server Component |
| `/discover` | Restaurant discovery | Client Component |
| `/restaurant/:id` | Restaurant detail + menu | Server + Client |
| `/cart` | Cart & order summary | Client Component |
| `/checkout` | Payment & confirmation | Client Component |

## Design Tokens (globals.css)

- **Colors**: 20 tokens — primary orange `#994700`, cream surfaces, warm browns
- **Typography**: 9 type scales — Playfair Display (headings), Inter (body/UI)
- **Spacing**: `--spacing-base: 8px`, `--spacing-margin-mobile: 20px`, etc.
- **Frame**: Mobile-only, max-width 480px, dark bg outside (TikTok style)
