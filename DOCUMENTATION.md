# 📚 Luxury E-Commerce Platform - Developer Documentation

Welcome to the Luxury E-Commerce Platform project! This document serves as a complete, structured guide for developers joining the project. It is designed to help you understand the architecture, locate logic instantly, and make modifications confidently without having to reverse-engineer the entire codebase.

---

## 1. PROJECT OVERVIEW

This is a premium, high-performance e-commerce platform built as a modern web application. It features a sophisticated UI with fluid animations, an Amazon-style product browsing experience, and a comprehensive admin panel. 

Currently, this is a **Demo Version** that operates entirely on the client-side. There is no live backend database (e.g., MongoDB/PostgreSQL) attached yet. All data is managed using global state management and persisted via the browser's `localStorage`.

### 🛠 Tech Stack
* **Framework:** Next.js 15 (App Router)
* **Language:** TypeScript
* **Styling:** Tailwind CSS (v4) with a custom black-and-gold luxury theme
* **State Management:** Zustand (with `persist` middleware for localStorage caching)
* **Animations:** Framer Motion
* **UI Components:** Radix UI / Shadcn UI

### 🔄 System Architecture
The application follows a decoupled architecture where the frontend components react directly to a global state store (`Zustand`). The "backend" is currently simulated by pre-populated JSON data loaded into these stores. When actions occur (e.g., "Add to Cart"), the component calls an action in the store, the store updates its internal state and syncs with `localStorage`, and the React UI automatically re-renders.

---

## 2. FOLDER STRUCTURE BREAKDOWN

The application logic resides entirely inside the `src/` directory.

```text
src/
├── app/                  # Next.js App Router: Defines all pages and routing.
│   ├── admin/            # Admin dashboard routes (managing users, orders, products)
│   ├── products/         # Public-facing product catalog and details pages
│   ├── categories/       # Category-specific filtering pages
│   ├── globals.css       # Core CSS, Tailwind configuration, and CSS variables (theme)
│   └── layout.tsx        # The root layout, wrapping pages with the Navbar and Providers
├── components/           # Reusable React components.
│   ├── layout/           # Global layout pieces (Navbar, Footer)
│   ├── ui/               # Primitive shadcn components (Button, Input, Badge, etc.)
│   ├── ProductCard.tsx   # The main card used to display products in grids
│   └── ScrollReveal.tsx  # Wrapper component for Framer Motion scroll animations
├── services/             # Simulated backend APIs and data sources.
│   └── mockData.ts       # The massive static array of 225+ products acting as our DB
├── store/                # Zustand global state managers.
│   ├── adminStore.ts     # Handles admin-side data (all users, all orders, inventory)
│   ├── cartStore.ts      # Handles shopping cart logic (add/remove, quantities)
│   ├── productStore.ts   # Handles fetching and serving the public product catalog
│   └── userStore.ts      # Handles customer state (wishlist, recently viewed items)
└── types/                # TypeScript definitions.
    └── index.ts          # Centralized interfaces (Product, User, Order, Category)
```

---

## 3. FILE-BY-FILE EXPLANATION

Below is a breakdown of the most critical files in the project.

### File: `src/app/page.tsx`
**Purpose:** The main landing page. Renders the luxury hero section, "Deals of the Day", and "Trending" products.
* **Line ~16 (`fetchProducts()`):** Triggers the Zustand store to load the mock database into memory.
* **Line ~19 (`dealsOfTheDay` filtering):** Scans the global product array and slices out specific featured items to render in the promotional grids.

### File: `src/app/products/page.tsx`
**Purpose:** The main catalog page ("Amazon-like" browsing). Contains the grid of all products, the sticky filtering sidebar, and sorting logic.
* **Line ~32 (`filteredProducts = ...`):** Dynamically filters products based on the search query state and selected category state.
* **Line ~40 (`sortOption` switch block):** Reorders the array in memory based on Price (Low-High, High-Low) or Rating before rendering the grid.

### File: `src/app/products/[id]/page.tsx`
**Purpose:** The Product Detail Page (PDP). Displays high-res images, handles "Add to Cart", and shows related products.
* **Line ~30 (`addRecentlyViewed` effect):** When the component mounts, it immediately calls the `userStore` to record this product's ID in the user's history.
* **Line ~38 (`relatedProducts` useMemo):** An algorithm that grabs other products sharing the exact same `category` as the current product, excluding the current one, to build the "Frequently Bought Together" widget.

### File: `src/components/ProductCard.tsx`
**Purpose:** A highly reusable card component representing a single product. Handles hover animations, discount badges, and routing to the PDP.
* **Line ~25 (Discount Logic):** Checks if `product.discountPercentage` exists and conditionally renders the red "-X% OFF" badge over the image.
* **Line ~60 (Add to Cart Button):** A stop-propagation handler that allows a user to click "Add to Cart" directly from the grid without accidentally navigating to the product detail page.

### File: `src/store/cartStore.ts`
**Purpose:** Manages the entire lifecycle of the user's shopping cart.
* **`addItem` function:** Checks if a product ID already exists in the cart. If yes, it increments the quantity. If no, it pushes a new cart item object.
* **`persist` middleware wrapper:** Automatically dumps the cart array into `localStorage` every time the state changes, allowing the cart to survive page refreshes.

### File: `src/app/admin/products/page.tsx`
**Purpose:** The admin inventory dashboard. Allows staff to modify stock, toggle "Deal of the Day", and delete products.
* **Line ~15 (`paginatedProducts`):** Slices the huge filtered array into chunks of 10 items per page to prevent the DOM from lagging.
* **Line ~70 (`updateProductStock` input):** Binds an HTML number input directly to the admin store, allowing real-time, optimistic inventory adjustments.

---

## 4. LOGIC FLOW & CONNECTIONS

How data moves through the system:

1. **Initialization:** On load, a component (like `app/page.tsx`) calls `fetchProducts()` from `store/productStore.ts`.
2. **Data Fetching:** The store grabs the static array from `services/mockData.ts` and saves it into its `products` state array.
3. **Admin Updates Inventory:** An admin goes to `app/admin/products/page.tsx` and changes a stock number. The component calls `updateProductStock(id, newStock)` in `adminStore.ts`.
4. **State Propagation:** Because this is a mock setup, the real "truth" is currently disjointed. *Note: In a real backend, the admin action would hit an API, update a DB, and the public `productStore` would re-fetch.*
5. **User Interaction:** A user clicks "Add to Cart". The component fires `addItem()` inside `cartStore.ts`. The store updates, triggering the `Navbar.tsx` component to re-render and play a cart-bounce animation, while the `persist` middleware silently saves the state to `localStorage`.

---

## 5. FEATURE-WISE BREAKDOWN

### 🛒 CART SYSTEM
* **Handlers:** `src/store/cartStore.ts`
* **Storage:** `localStorage` (via Zustand persist)
* **UI Representation:** Displayed in the header (`src/components/layout/Navbar.tsx`) as a badge counter. 
* **Mechanics:** Adding an item aggregates quantities. Removing an item filters the array by ID.

### 👤 USER / SHOPPING BEHAVIOR
* **Handlers:** `src/store/userStore.ts`
* **Storage:** `localStorage`
* **Features:** 
  * **Recently Viewed:** An array of string IDs. Max length capped to prevent localStorage overflow. Used in the PDP.
  * **Wishlist:** An array of string IDs toggled via the Heart icon on the PDP.

### 🛠 ADMIN PANEL
* **Handlers:** `src/store/adminStore.ts`
* **Features:**
  * **Products (`/admin/products`):** Handles pagination, searching, stock adjustment, and marketing toggles (Deals, Featured).
  * **Orders (`/admin/orders`):** Lists mock transactions. Allows changing shipping status via a dropdown.

---

## 6. QUICK NAVIGATION GUIDE

"If you want to modify X, go here:"

* **Change Product Card Design:** 👉 `src/components/ProductCard.tsx`
* **Modify Navbar / Cart Icon:** 👉 `src/components/layout/Navbar.tsx`
* **Change Global Colors / Fonts:** 👉 `src/app/globals.css` (Look for `:root` variables)
* **Adjust Scroll Animations:** 👉 `src/components/ScrollReveal.tsx`
* **Add a new Mock Product:** 👉 `src/services/mockData.ts`
* **Modify Cart Add/Remove Logic:** 👉 `src/store/cartStore.ts`
* **Update the Product Filtering/Sidebar:** 👉 `src/app/products/page.tsx`
* **Change "Frequently Bought Together" logic:** 👉 `src/app/products/[id]/page.tsx`
* **Extend Admin Table Columns:** 👉 `src/app/admin/products/page.tsx`

---

## 7. DATA FLOW DIAGRAM (TEXT BASED)

**Scenario: User adds an item to the cart from the grid.**

1. **User clicks** the Shopping Cart icon inside `<ProductCard />`.
2. **Component catches click**, prevents default link navigation via `e.preventDefault()`, and fires `handleAddToCart()`.
3. **Action dispatched:** `handleAddToCart` invokes the `addItem(product, 1)` function exposed by `useCartStore`.
4. **Zustand processes logic:** `cartStore` checks if `product.id` exists in the `items` array. It updates the array internally.
5. **Persistence layer activates:** Zustand's middleware intercepts the change and serializes the new cart array to browser `localStorage`.
6. **UI Re-renders:** Any component listening to `useCartStore` (like `<Navbar />`) receives the new data. The Navbar recalculates the `totalItems` and plays a Framer Motion "bounce" animation.
7. **Feedback:** A "Toast" notification slides in confirming the action to the user via `sonner`.

---

## 8. COMMON MODIFICATIONS GUIDE

### How to change the pricing/discount logic?
Go to `src/app/products/[id]/page.tsx` and `src/components/ProductCard.tsx`. You will find logic checking `product.discountPercentage`. To change how discounts are calculated, modify the math in these UI files, or adjust the underlying schema in `src/types/index.ts`.

### How to add a new category?
1. Open `src/types/index.ts` and add the string to the `Category` type union.
2. Open `src/app/products/page.tsx` and add the new category string to the `categories` array variable (around line ~45).

### How to tweak animations?
All scroll-triggered fade/slide animations use `<ScrollReveal>`. Open `src/components/ScrollReveal.tsx`. You can adjust the `duration` and `delay` in the `transition` object, or alter the `y` and `x` offsets in the `getVariants()` switch statement.

---

## 9. WARNINGS & DEPENDENCIES

🚨 **CRITICAL WARNINGS:**

* **Database Disconnect (Mock Phase):** Currently, the `adminStore.ts` and `productStore.ts` are heavily disconnected because they both read from the static `mockData.ts` file initially but maintain separate memory spaces. If you change a stock number in the Admin panel, *it will not update on the public user storefront* until a real backend is implemented. Do not attempt to fix this purely on the frontend; it requires a real database.
* **localStorage Overload:** Be careful adding heavy objects to `userStore` or `cartStore`. Browser localStorage has a ~5MB limit. Do not store entire product objects in the "recently viewed" array; store ONLY the product `id` strings.
* **Tailwind Version:** The project uses Tailwind CSS v4. Be aware that configuration is done largely via `globals.css` rather than a legacy `tailwind.config.js` file.

---

## 10. CODE QUALITY NOTES

* **Component First:** Logic is kept out of JSX as much as possible. Notice how `filteredProducts` and `relatedProducts` calculations are done at the top of components (often wrapped in `useMemo` for performance) rather than inline.
* **Zustand over Context:** Global state is managed strictly with Zustand. Do not introduce React Context API for state management as it will fragment the architecture.
* **Client Directives:** Because of the heavy use of interactivity, `localStorage`, and Framer Motion, almost all App Router pages in this demo begin with `"use client"`. When a real backend is added, logic should be refactored to push data-fetching into Server Components to leverage Next.js SSR/RSC capabilities.
* **TypeScript Rigor:** Always interface your state and props. If you add a new field to a product, you MUST update the `Product` interface in `src/types/index.ts` first.
