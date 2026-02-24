"use client";

import { Check, X, Sparkles } from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

type FeatureValue = boolean | string;

interface FeatureRow {
    feature: string;
    basic: FeatureValue;
    pro: FeatureValue;
    enterprise: FeatureValue;
}

interface FeatureCategory {
    category: string;
    rows: FeatureRow[];
}

const tiers = [
    { key: "basic" as const, name: "Basic", price: "$9", period: "/mo" },
    { key: "pro" as const, name: "Pro", price: "$29", period: "/mo", popular: true },
    { key: "enterprise" as const, name: "Enterprise", price: "$79", period: "/mo" },
];

const categories: FeatureCategory[] = [
    {
        category: "Core Platform",
        rows: [
            { feature: "Projects", basic: "3", pro: "Unlimited", enterprise: "Unlimited" },
            { feature: "Team members", basic: "1", pro: "10", enterprise: "Unlimited" },
            { feature: "Storage", basic: "5 GB", pro: "100 GB", enterprise: "1 TB" },
            { feature: "API requests / month", basic: "10K", pro: "500K", enterprise: "Unlimited" },
        ],
    },
    {
        category: "Features",
        rows: [
            { feature: "Custom domains", basic: false, pro: true, enterprise: true },
            { feature: "Analytics dashboard", basic: true, pro: true, enterprise: true },
            { feature: "Advanced reporting", basic: false, pro: true, enterprise: true },
            { feature: "A/B testing", basic: false, pro: false, enterprise: true },
            { feature: "White-label branding", basic: false, pro: false, enterprise: true },
        ],
    },
    {
        category: "Integrations",
        rows: [
            { feature: "Slack integration", basic: true, pro: true, enterprise: true },
            { feature: "Zapier integration", basic: false, pro: true, enterprise: true },
            { feature: "Webhooks", basic: false, pro: true, enterprise: true },
            { feature: "Custom API access", basic: false, pro: false, enterprise: true },
            { feature: "SSO / SAML", basic: false, pro: false, enterprise: true },
        ],
    },
    {
        category: "Support",
        rows: [
            { feature: "Community support", basic: true, pro: true, enterprise: true },
            { feature: "Email support", basic: true, pro: true, enterprise: true },
            { feature: "Priority support", basic: false, pro: true, enterprise: true },
            { feature: "Dedicated account manager", basic: false, pro: false, enterprise: true },
            { feature: "Custom SLA", basic: false, pro: false, enterprise: true },
        ],
    },
];

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

function CellValue({ value }: { value: FeatureValue }) {
    if (typeof value === "string") {
        return (
            <span className="text-sm font-medium text-foreground">{value}</span>
        );
    }
    if (value) {
        return (
            <div className="flex items-center justify-center">
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/10">
                    <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" strokeWidth={3} />
                </div>
            </div>
        );
    }
    return (
        <div className="flex items-center justify-center">
            <div className="flex h-6 w-6 items-center justify-center rounded-full bg-muted">
                <X className="h-3.5 w-3.5 text-muted-foreground/40" strokeWidth={2.5} />
            </div>
        </div>
    );
}

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export default function PricingComparisonTable() {
    return (
        <section className="bg-background px-4 py-24 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-6xl">
                {/* ── Header ────────────────────────────────────────── */}
                <div className="mx-auto max-w-2xl text-center">
                    <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary/60">
                        Compare Plans
                    </p>
                    <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                        Feature-by-feature{" "}
                        <span className="bg-gradient-to-r from-sky-500 to-indigo-500 bg-clip-text text-transparent">
                            comparison
                        </span>
                    </h2>
                    <p className="mx-auto max-w-lg text-base leading-relaxed text-muted-foreground">
                        See exactly what you get with each plan. Upgrade anytime as your
                        needs grow.
                    </p>
                </div>

                {/* ── Table wrapper (scrollable on mobile) ──────────── */}
                <div className="mt-14 overflow-x-auto rounded-2xl border border-border">
                    <table className="w-full min-w-[640px] border-collapse">

                        {/* ── Tier header row ───────────────────────── */}
                        <thead>
                            <tr className="border-b border-border bg-muted/50">
                                <th className="sticky left-0 z-10 bg-muted/50 px-6 py-5 text-left text-sm font-semibold text-muted-foreground backdrop-blur-sm">
                                    Features
                                </th>
                                {tiers.map((tier) => (
                                    <th
                                        key={tier.key}
                                        className={`px-6 py-5 text-center ${tier.popular ? "bg-violet-500/5" : ""}`}
                                    >
                                        <div className="flex flex-col items-center gap-1.5">
                                            {tier.popular && (
                                                <span className="inline-flex items-center gap-1 rounded-full bg-violet-600 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                                                    <Sparkles className="h-3 w-3" />
                                                    Popular
                                                </span>
                                            )}
                                            <span className="text-base font-bold text-foreground">
                                                {tier.name}
                                            </span>
                                            <div className="flex items-baseline gap-0.5">
                                                <span className="text-2xl font-extrabold text-foreground">
                                                    {tier.price}
                                                </span>
                                                <span className="text-xs font-medium text-muted-foreground">
                                                    {tier.period}
                                                </span>
                                            </div>
                                        </div>
                                    </th>
                                ))}
                            </tr>
                        </thead>

                        {/* ── Feature rows by category ──────────────── */}
                        <tbody>
                            {categories.map((cat) => (
                                <>
                                    {/* Category header */}
                                    <tr key={cat.category}>
                                        <td
                                            colSpan={4}
                                            className="sticky left-0 z-10 border-b border-border bg-card px-6 py-3 backdrop-blur-sm"
                                        >
                                            <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                                                {cat.category}
                                            </span>
                                        </td>
                                    </tr>

                                    {/* Feature rows */}
                                    {cat.rows.map((row, rowIdx) => (
                                        <tr
                                            key={row.feature}
                                            className={`border-b border-border transition-colors duration-150 hover:bg-muted/30 ${rowIdx === cat.rows.length - 1 ? "border-b-0" : ""
                                                }`}
                                        >
                                            <td className="sticky left-0 z-10 bg-card px-6 py-3.5 text-sm font-medium text-foreground backdrop-blur-sm">
                                                {row.feature}
                                            </td>
                                            <td className="px-6 py-3.5 text-center">
                                                <CellValue value={row.basic} />
                                            </td>
                                            <td className={`px-6 py-3.5 text-center ${tiers[1].popular ? "bg-violet-500/[0.03]" : ""}`}>
                                                <CellValue value={row.pro} />
                                            </td>
                                            <td className="px-6 py-3.5 text-center">
                                                <CellValue value={row.enterprise} />
                                            </td>
                                        </tr>
                                    ))}
                                </>
                            ))}
                        </tbody>

                        {/* ── CTA footer row ────────────────────────── */}
                        <tfoot>
                            <tr className="border-t border-border bg-muted/30">
                                <td className="sticky left-0 z-10 bg-muted/30 px-6 py-5 backdrop-blur-sm" />
                                {tiers.map((tier) => (
                                    <td key={tier.key} className={`px-6 py-5 text-center ${tier.popular ? "bg-violet-500/5" : ""}`}>
                                        <button
                                            type="button"
                                            className={`inline-flex w-full max-w-[160px] items-center justify-center rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 active:scale-[0.98] ${tier.popular
                                                ? "bg-violet-600 text-white shadow-md shadow-violet-600/25 hover:bg-violet-700"
                                                : "bg-secondary text-secondary-foreground hover:bg-accent"
                                                }`}
                                        >
                                            {tier.key === "enterprise" ? "Contact Sales" : "Get Started"}
                                        </button>
                                    </td>
                                ))}
                            </tr>
                        </tfoot>
                    </table>
                </div>

                {/* ── Footer note ───────────────────────────────────── */}
                <p className="mt-8 text-center text-sm text-muted-foreground">
                    All plans include SSL, automatic backups, and 99.9% uptime SLA.{" "}
                    <a
                        href="#"
                        className="font-medium text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground"
                    >
                        Need a custom plan? Let&apos;s talk →
                    </a>
                </p>
            </div>
        </section>
    );
}
