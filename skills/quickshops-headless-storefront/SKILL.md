---
name: quickshops-headless-storefront
description: >-
  Install Quickshops headless commerce into a custom SSR storefront (Lovable, v0.dev, Cursor, Bolt, Next.js).
  Use when vibecoding a shop with createStore from @quickshops/sdk, @quickshops/sdk/react UI,
  QUICKSHOPS_SECRET_KEY server-only patterns, Tailwind scanning of SDK esm/, and buy-now checkout.
license: MIT
metadata:
  author: quickshops
  version: "2.3.0"
---

# Quickshops headless storefront

**Two imports only:**

```ts
import { createStore } from "@quickshops/sdk";
import { ProductCatalog } from "@quickshops/sdk/react";
```

Server: `@quickshops/sdk`. Client UI: `@quickshops/sdk/react` (`ProductCatalog`, `BuyButton`, …).

## Hard rules

1. Never import `createStore` from `@quickshops/sdk/react`
2. `createStore` is a **server factory**, not a React hook
3. Prefer `ProductCatalog` — it wires checkout and shows a demo banner when needed
4. **Tailwind required** — scan `node_modules/@quickshops/sdk/esm/**/*.js` (v4 `@source` or v3 `content`); components use `className` + `dark:`
5. Set `locale="en-US"` on `ProductCatalog` unless you localize prices on purpose
6. Cart: `createStore({ cookies })` once — no exported cookie helpers
7. Catalog CRUD, ship, and refund are **not** in `@quickshops/sdk` — use the [dashboard](https://dash.quickshops.app), [`qs` CLI](https://docs.quickshops.app/cli/overview), or MCP

## Env

- **Secret key** (`qk_`): `QUICKSHOPS_SECRET_KEY` on the server only
- **Publishable key** (`pk_`): `QUICKSHOPS_PUBLISHABLE_KEY` with `NEXT_PUBLIC_` / `PUBLIC_` / `VITE_PUBLIC_` where the framework requires
- `SITE_URL`, optional `QUICKSHOPS_MOCK=1`

## Hello-world

```tsx
"use client";
import type { StoreProduct } from "@quickshops/sdk";
import { ProductCatalog } from "@quickshops/sdk/react";

export function Shop({
  products,
  checkout = "/api/buy",
}: {
  products: StoreProduct[];
  checkout?: string;
}) {
  return <ProductCatalog products={products} locale="en-US" checkout={checkout} />;
}
```

```tsx
import { createStore } from "@quickshops/sdk";
import { Shop } from "./shop";

export default async function Page() {
  const { products } = await createStore().loadCatalog();
  return <Shop products={products} />;
}
```

Docs: https://docs.quickshops.app/sdk/installation | https://docs.quickshops.app/sdk/react