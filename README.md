# 💎 Premium Shadcn UI Blocks — Pricing Sections Pack

> **Your pricing page is where decisions happen.** These 5 production-ready, conversion-optimized pricing sections are designed to help you ship a world-class SaaS pricing experience in minutes — not days.

Built with **Next.js**, **React**, **Tailwind CSS**, **Shadcn UI**, and **Lucide React** — every component is fully responsive, dark-mode ready, and copy-paste friendly.

---

## 📦 What's Included

| # | Component | Description |
|---|-----------|-------------|
| 1 | **TogglePricing** | Classic 3-tier pricing cards with a Monthly / Annually toggle and a "Save 20%" indicator. Prices update dynamically on toggle. |
| 2 | **SplitLayoutPricing** | A bold split-screen layout — marketing copy on the left, two side-by-side cards on the right with a highlighted "Pro" tier. |
| 3 | **LifetimeDealPricing** | A single hero card for lifetime deals — massive price tag, crossed-out original price, savings badge, and a premium gradient CTA. |
| 4 | **ComparisonTablePricing** | A full feature-by-feature comparison table across 3 tiers with ✓/✕ icons, sticky columns, and horizontal scroll on mobile. |
| 5 | **SliderPricing** | An interactive pay-as-you-go section with a Shadcn Slider — drag to select users (1–100) and watch the price update in real time. |

---

## ✅ Prerequisites

Before you begin, make sure you have a working **Next.js** project with **Tailwind CSS** configured.

- Node.js **v18+**
- Next.js **v14+** (App Router recommended)
- Tailwind CSS **v3.4+** or **v4**

---

## 🚀 Installation & Setup

### 1. Install Lucide React Icons

```bash
npm install lucide-react
```

### 2. Initialize Shadcn UI

If you haven't already set up Shadcn UI in your project, run:

```bash
npx shadcn-ui@latest init
```

Follow the prompts to configure your `tailwind.config`, `globals.css`, and component paths.

### 3. Add Required Shadcn Components

These pricing blocks use the following Shadcn UI primitives. Add them all in one command:

```bash
npx shadcn-ui@latest add card switch slider table badge
```

> **Note:** If you're on Tailwind CSS v4, make sure your `globals.css` includes the Shadcn CSS variables (`--background`, `--foreground`, `--card`, `--muted`, `--border`, etc.) inside the `@theme inline` block. All components rely on these semantic tokens for automatic dark mode support.

---

## 🛠️ How to Use

### Step 1 — Copy the Components

Copy the `.tsx` component files into your project's `components/` directory:

```
components/
├── TogglePricing.tsx
├── SplitLayoutPricing.tsx
├── LifetimeDealPricing.tsx
├── ComparisonTablePricing.tsx
├── SliderPricing.tsx
└── ui/
    └── slider.tsx          # Shadcn Slider primitive (required for SliderPricing)
```

### Step 2 — Import & Render

Open your `page.tsx` (or any page/route) and import the components:

```tsx
import TogglePricing from "@/components/TogglePricing";
import SplitLayoutPricing from "@/components/SplitLayoutPricing";
import LifetimeDealPricing from "@/components/LifetimeDealPricing";
import ComparisonTablePricing from "@/components/ComparisonTablePricing";
import SliderPricing from "@/components/SliderPricing";

export default function Home() {
  return (
    <main className="min-h-screen bg-background py-12">
      <TogglePricing />
      <SplitLayoutPricing />
      <LifetimeDealPricing />
      <ComparisonTablePricing />
      <SliderPricing />
    </main>
  );
}
```

That's it. Each component is **fully self-contained** — data, layout, and styling are all included in a single file.

### 💡 Important Notes

- **State management is built in.** The `TogglePricing` (Monthly/Annual switch) and `SliderPricing` (user count slider) components use `useState` internally. No external state or context is required.
- **Dark mode works out of the box.** All components use Shadcn's semantic color variables (`bg-background`, `text-foreground`, `bg-card`, `text-muted-foreground`, `bg-border`). Simply toggle the `.dark` class on your `<html>` element.
- **Fully responsive.** Every section is designed mobile-first and adapts gracefully to tablet and desktop breakpoints via Tailwind's `sm:`, `md:`, and `lg:` prefixes.
- **Zero custom CSS.** All styling is done exclusively with Tailwind utility classes — no additional CSS files or overrides needed.

---

## 🎨 Customization Tips

| What | How |
|------|-----|
| **Colors** | Swap `violet-500`, `emerald-500`, `amber-500` for any Tailwind color to match your brand. |
| **Pricing data** | Edit the `plans` / `tiers` arrays at the top of each component file — prices, names, and features are all plain data. |
| **CTA text & links** | Update the `cta` strings and wrap the `<button>` elements with `<Link>` from Next.js to point to your signup/checkout flow. |
| **Typography** | The components use Geist font via Next.js — change the font in `layout.tsx` to match your brand. |

---

## 📁 Project Structure

```
pricing-kit/
├── app/
│   ├── globals.css          # Shadcn CSS variables (light + dark)
│   ├── layout.tsx           # Root layout with font config
│   └── page.tsx             # Page rendering all 5 sections
├── components/
│   ├── TogglePricing.tsx
│   ├── SplitLayoutPricing.tsx
│   ├── LifetimeDealPricing.tsx
│   ├── ComparisonTablePricing.tsx
│   ├── SliderPricing.tsx
│   └── ui/
│       └── slider.tsx       # Shadcn Slider primitive
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

---

## 🤝 Support & Feedback

Thank you for choosing **Premium Shadcn UI Blocks**! If these components saved you time, consider sharing your feedback or starring the repo — it genuinely helps.

Have questions, feature requests, or need custom blocks? Feel free to open an issue or reach out directly.

**Happy building!** 🚀

---

<p align="center">
  <sub>Built with ❤️ using Next.js, Tailwind CSS, Shadcn UI & Lucide React</sub>
</p>
