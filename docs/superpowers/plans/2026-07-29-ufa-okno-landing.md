# Ufa-Okno Landing Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a responsive five-section Russian landing page for “Уфа-Окно” with an Oryzo-inspired 2.5D workshop hero and an on-page catalog of ready-made plastic windows.

**Architecture:** Keep `src/app/page.tsx` as a Server Component that composes focused landing sections from `src/components/landing/`. Isolate pointer-driven parallax in one small Client Component and render all commercial content from static typed data, without touching Clerk, Drizzle, or authentication routes.

**Tech Stack:** Next.js 16.2 App Router, React 19, TypeScript, Tailwind CSS v4, shadcn Base Nova, Lucide icons, CSS transforms.

---

## File map

```text
src/
├── app/
│   ├── globals.css                 # brand tokens, textures, animation utilities
│   ├── layout.tsx                  # Russian locale, font variables, SEO metadata
│   └── page.tsx                    # landing section composition only
└── components/
    └── landing/
        ├── landing-data.ts         # typed navigation, benefits, products, FAQ
        ├── site-header.tsx         # responsive anchor navigation
        ├── desk-scene.tsx          # isolated client-side 2.5D parallax
        ├── hero-section.tsx        # main message, CTA, proof strip, scene
        ├── benefits-section.tsx    # workshop-note benefit layout
        ├── product-card.tsx        # one reusable product presentation
        ├── catalog-section.tsx     # product grid and catalog heading
        ├── faq-section.tsx         # shadcn Accordion composition
        └── site-footer.tsx         # contacts, navigation, repeated CTA
```

## Task 1: Establish brand shell and static data

**Files:**
- Create: `src/components/landing/landing-data.ts`
- Modify: `src/app/layout.tsx`
- Modify: `src/app/globals.css`

- [ ] **Step 1: Record baseline validation**

Run:

```powershell
npm run lint
npm run build
```

Expected: existing project status is recorded before landing changes. Any pre-existing error is kept separate from new errors.

- [ ] **Step 2: Add typed content data**

Create exported `NavItem`, `Benefit`, `Product`, and `FaqItem` types plus immutable arrays:

```ts
export type Product = {
  id: string;
  name: string;
  kind: "single" | "double" | "balcony";
  size: string;
  profile: string;
  glazing: string;
  leadTime: string;
  price: string;
  featured?: boolean;
};

export const products: Product[] = [
  {
    id: "single-window",
    name: "Одностворчатое",
    kind: "single",
    size: "700 × 1200 мм",
    profile: "ПВХ, 58 мм",
    glazing: "Двухкамерный",
    leadTime: "от 2 дней",
    price: "от 12 900 ₽",
  },
  {
    id: "double-window",
    name: "Двухстворчатое",
    kind: "double",
    size: "1300 × 1400 мм",
    profile: "ПВХ, 70 мм",
    glazing: "Энергосберегающий",
    leadTime: "от 3 дней",
    price: "от 21 900 ₽",
    featured: true,
  },
  {
    id: "balcony-block",
    name: "Балконный блок",
    kind: "balcony",
    size: "Окно + дверь",
    profile: "ПВХ, 70 мм",
    glazing: "Двухкамерный",
    leadTime: "от 5 дней",
    price: "от 38 900 ₽",
  },
];
```

Add four benefits, five FAQ entries, and anchor navigation for `#benefits`, `#catalog`, `#faq`, and `#contacts`.

- [ ] **Step 3: Set Russian metadata and typography**

Update `layout.tsx` without altering its existing Clerk/profile initialization. Change `<html lang="ru">`, use a characterful Cyrillic display face plus a readable body face through `next/font/google`, and export:

```ts
export const metadata: Metadata = {
  title: "Уфа-Окно — готовые пластиковые окна в Уфе",
  description:
    "Готовые пластиковые окна с доставкой и монтажом по Уфе. Понятные размеры, сроки и цены.",
};
```

- [ ] **Step 4: Add brand tokens and global behavior**

In `globals.css`, preserve shadcn’s semantic token structure while updating light-theme values for pine green, warm cream, wood brown, and orange accent. Add:

```css
html {
  scroll-behavior: smooth;
}

body {
  overflow-x: clip;
}

@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }

  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    scroll-behavior: auto !important;
  }
}
```

- [ ] **Step 5: Validate shell**

Run:

```powershell
npm run lint
```

Expected: no new ESLint errors.

## Task 2: Build header, hero, and 2.5D desk scene

**Files:**
- Create: `src/components/landing/site-header.tsx`
- Create: `src/components/landing/desk-scene.tsx`
- Create: `src/components/landing/hero-section.tsx`
- Modify: `src/app/page.tsx`

- [ ] **Step 1: Build accessible header**

Render the “УФА—ОКНО” wordmark, desktop anchor links from `navItems`, and a shadcn `Button` rendered as an anchor to `#catalog`. Keep the navigation usable without client state and collapse secondary links on narrow screens.

- [ ] **Step 2: Build the parallax controller**

Mark only `desk-scene.tsx` with `"use client"`. Store the scene element in a ref and update CSS custom properties directly from `onPointerMove`, avoiding pointer position in React state:

```tsx
const sceneRef = useRef<HTMLDivElement>(null);

function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const rect = event.currentTarget.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width - 0.5;
  const y = (event.clientY - rect.top) / rect.height - 0.5;
  sceneRef.current?.style.setProperty("--pointer-x", x.toFixed(3));
  sceneRef.current?.style.setProperty("--pointer-y", y.toFixed(3));
}
```

Reset both variables on pointer leave.

- [ ] **Step 3: Construct local scene objects**

Use semantic decorative markup, CSS, and inline SVG to create:

- a green measurement mat with grid and ruler labels;
- a miniature white PVC window as the central object;
- a small red-and-blue moustached toy builder inspired by classic platform-game figures, without Nintendo/Mario logos;
- a small orange-handled hammer;
- a folded cream cleaning cloth.

Every object uses `transform: translate3d(...) rotate(...)` derived from `--pointer-x` and `--pointer-y`, with different depth multipliers. Mark the entire decorative group `aria-hidden="true"`.

- [ ] **Step 4: Compose the hero**

Create a full-viewport editorial hero with:

- eyebrow: “ГОТОВЫЕ ОКНА · УФА”;
- `h1`: “ОКНА, КОТОРЫЕ УЖЕ ЖДУТ ВАС”;
- supporting copy about in-stock sizes, delivery, and installation;
- primary shadcn button linking to `#catalog`;
- proof strip: “до 7 лет гарантии”, “доставка по Уфе”, “монтаж за 1 день”;
- the desk scene positioned beside/behind the copy without covering the CTA.

- [ ] **Step 5: Compose the page root**

Replace the placeholder in `src/app/page.tsx` with:

```tsx
export default function Home() {
  return (
    <main>
      <HeroSection />
    </main>
  );
}
```

- [ ] **Step 6: Validate hero**

Run:

```powershell
npm run lint
npm run build
```

Expected: both commands succeed and the hero remains mostly server-rendered, with only `DeskScene` in the client bundle.

## Task 3: Add benefits and ready-window catalog

**Files:**
- Create: `src/components/landing/benefits-section.tsx`
- Create: `src/components/landing/product-card.tsx`
- Create: `src/components/landing/catalog-section.tsx`
- Modify: `src/app/page.tsx`

- [ ] **Step 1: Build workshop-note benefits**

Render `section#benefits` with an asymmetric layout: one oversized statement, measurement-line decorations, and four numbered technical notes from `benefits`. Use Lucide icons imported directly from `lucide-react`.

- [ ] **Step 2: Build the window diagram**

Inside `product-card.tsx`, map the product `kind` to a CSS/SVG window schematic. Use a white PVC frame, pale blue glass, opening-direction lines, and accessible text supplied by the surrounding card rather than duplicated SVG labels.

- [ ] **Step 3: Build reusable product cards**

Use full shadcn Card composition: `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, and `CardFooter`. Display size, profile, glazing, lead time, and “цена от”. Use a `Badge` for the featured product and a shadcn `Button` anchor to `#contacts` labeled “Узнать наличие”.

- [ ] **Step 4: Compose the catalog**

Render `section#catalog` with a visible “Цены указаны от…” note and the three products. The featured two-sash option may span or vertically offset on desktop, but all cards remain a single readable column on mobile.

- [ ] **Step 5: Add sections to page root**

Append:

```tsx
<BenefitsSection />
<CatalogSection />
```

after `HeroSection`.

- [ ] **Step 6: Validate content**

Run:

```powershell
npm run lint
```

Expected: no errors, unique section IDs, and no client directive in static sections.

## Task 4: Add FAQ and footer

**Files:**
- Create: `src/components/landing/faq-section.tsx`
- Create: `src/components/landing/site-footer.tsx`
- Modify: `src/app/page.tsx`

- [ ] **Step 1: Check current Accordion API**

Run:

```powershell
npx shadcn@latest docs accordion
```

Open the returned official documentation URL and confirm the installed Base UI API before composing the component.

- [ ] **Step 2: Build FAQ**

Use the installed `Accordion`, `AccordionItem`, `AccordionTrigger`, and `AccordionContent` with items from `faqItems`. Render the section with `id="faq"` and a nearby contact prompt.

- [ ] **Step 3: Build footer**

Render `footer#contacts` with:

- “УФА—ОКНО” wordmark;
- demo phone `+7 (347) 200-00-00`;
- `hello@ufa-okno.ru`;
- “Уфа, ул. Менделеева, 137”;
- anchor navigation;
- button back to `#catalog`;
- “Цены на сайте не являются публичной офертой.”

- [ ] **Step 4: Complete page composition**

Append:

```tsx
<FaqSection />
<SiteFooter />
```

and ensure the page order is hero → benefits → catalog → FAQ → footer.

- [ ] **Step 5: Validate full page**

Run:

```powershell
npm run lint
npm run build
```

Expected: both pass.

## Task 5: Browser QA and refinement

**Files:**
- Modify as needed: `src/app/globals.css`
- Modify as needed: `src/components/landing/*.tsx`

- [ ] **Step 1: Start the local app**

Run:

```powershell
npm run dev
```

Expected: Next.js reports a local URL and no compilation error.

- [ ] **Step 2: Inspect desktop layout**

At approximately 1440 × 900 verify:

- hero CTA is visible without scrolling;
- scene contains window, toy builder, hammer, and cloth;
- removed reference objects do not appear;
- navigation anchors land on correct sections;
- product prices and specifications are legible;
- no browser console errors.

- [ ] **Step 3: Inspect mobile layout**

At approximately 390 × 844 verify:

- no horizontal scrolling;
- hero text is not covered by scene objects;
- catalog cards form one column;
- FAQ triggers are keyboard accessible;
- footer contact links remain readable.

- [ ] **Step 4: Inspect reduced motion**

Emulate `prefers-reduced-motion: reduce` and confirm pointer movement does not move the desk objects and smooth scrolling is disabled.

- [ ] **Step 5: Run final verification**

Run:

```powershell
npm run lint
npm run build
git diff --check
git status --short
```

Expected: lint and build succeed, `git diff --check` prints nothing, and status lists only intended landing files plus the user’s pre-existing unrelated changes.
