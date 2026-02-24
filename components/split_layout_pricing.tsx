"use client";

import { Check, Sparkles, Zap, ArrowRight } from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

interface PricingFeature {
    text: string;
    included: boolean;
}

interface Plan {
    name: string;
    description: string;
    price: number;
    period: string;
    cta: string;
    popular?: boolean;
    features: PricingFeature[];
}

const universalPerks = [
    "SSL encryption & 99.9% uptime SLA",
    "14-day free trial — no credit card",
    "Cancel anytime, no hidden fees",
];

const plans: Plan[] = [
    {
        name: "Starter",
        description: "Everything you need to launch and validate your idea quickly.",
        price: 19,
        period: "/month",
        cta: "Start Free Trial",
        features: [
            { text: "Up to 5 projects", included: true },
            { text: "10 GB storage", included: true },
            { text: "Basic analytics", included: true },
            { text: "Email support", included: true },
            { text: "Custom domains", included: false },
            { text: "Priority support", included: false },
        ],
    },
    {
        name: "Pro",
        description: "For growing teams that need power, flexibility, and speed.",
        price: 49,
        period: "/month",
        cta: "Get Started",
        popular: true,
        features: [
            { text: "Unlimited projects", included: true },
            { text: "100 GB storage", included: true },
            { text: "Advanced analytics", included: true },
            { text: "Priority support", included: true },
            { text: "Custom domains", included: true },
            { text: "API & webhook access", included: true },
        ],
    },
];

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export default function SplitLayoutPricing() {
    return (
        <section className="bg-background px-4 py-24 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl">
                <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
                    {/* ─── Left column ─────────────────────────────── */}
                    <div className="lg:sticky lg:top-24 lg:self-start">
                        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary/60">
                            Pricing
                        </p>
                        <h2 className="mb-5 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl lg:leading-[1.15]">
                            Simple,{" "}
                            <span className="bg-gradient-to-r from-violet-500 to-indigo-500 bg-clip-text text-transparent">
                                transparent
                            </span>{" "}
                            pricing
                        </h2>
                        <p className="mb-8 max-w-md text-base leading-relaxed text-muted-foreground">
                            No surprises, no hidden fees. Pick the plan that fits your stage
                            and scale when you&apos;re ready. Every plan comes with the
                            essentials built in.
                        </p>

                        {/* Universal perks */}
                        <div className="space-y-3">
                            <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                                Included in all plans
                            </p>
                            <ul className="flex flex-col gap-3">
                                {universalPerks.map((perk) => (
                                    <li key={perk} className="flex items-center gap-3">
                                        <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-500/10">
                                            <Check
                                                className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400"
                                                strokeWidth={3}
                                            />
                                        </div>
                                        <span className="text-sm text-foreground">{perk}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Decorative stats */}
                        <div className="mt-10 flex gap-8">
                            <div>
                                <p className="text-3xl font-bold text-foreground">5K+</p>
                                <p className="text-sm text-muted-foreground">Teams</p>
                            </div>
                            <div>
                                <p className="text-3xl font-bold text-foreground">99.9%</p>
                                <p className="text-sm text-muted-foreground">Uptime</p>
                            </div>
                            <div>
                                <p className="text-3xl font-bold text-foreground">4.9</p>
                                <p className="text-sm text-muted-foreground">Rating</p>
                            </div>
                        </div>
                    </div>

                    {/* ─── Right column — 2 cards ──────────────────── */}
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                        {plans.map((plan) => (
                            <div
                                key={plan.name}
                                className={`relative flex flex-col overflow-hidden rounded-2xl border transition-all duration-300 ${plan.popular
                                    ? "border-violet-500/50 bg-violet-500/[0.03] shadow-lg shadow-violet-500/5 ring-1 ring-violet-500/20 hover:scale-[1.02]"
                                    : "border-border bg-card hover:border-border/80 hover:shadow-md hover:scale-[1.01]"
                                    }`}
                            >
                                {/* Popular badge */}
                                {plan.popular && (
                                    <div className="absolute right-4 top-4 z-10">
                                        <span className="inline-flex items-center gap-1 rounded-full bg-violet-600 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white shadow-sm">
                                            <Sparkles className="h-3 w-3" />
                                            Recommended
                                        </span>
                                    </div>
                                )}

                                {/* Card content */}
                                <div className="flex flex-1 flex-col p-6 sm:p-7">
                                    {/* Header */}
                                    <div className="mb-6">
                                        <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-muted">
                                            {plan.popular ? (
                                                <Sparkles className="h-5 w-5 text-violet-500" strokeWidth={1.8} />
                                            ) : (
                                                <Zap className="h-5 w-5 text-sky-500" strokeWidth={1.8} />
                                            )}
                                        </div>
                                        <h3 className="text-lg font-semibold text-foreground">
                                            {plan.name}
                                        </h3>
                                        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                                            {plan.description}
                                        </p>
                                    </div>

                                    {/* Price */}
                                    <div className="mb-6">
                                        <div className="flex items-baseline gap-1">
                                            <span className="text-4xl font-extrabold tracking-tight text-foreground">
                                                ${plan.price}
                                            </span>
                                            <span className="text-sm font-medium text-muted-foreground">
                                                {plan.period}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Divider */}
                                    <div className="mb-6 h-px w-full bg-border" />

                                    {/* Features */}
                                    <ul className="mb-8 flex flex-1 flex-col gap-2.5">
                                        {plan.features.map((f) => (
                                            <li key={f.text} className="flex items-start gap-2.5">
                                                <div
                                                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${f.included
                                                        ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                                                        : "bg-muted text-muted-foreground/40"
                                                        }`}
                                                >
                                                    {f.included ? (
                                                        <Check className="h-3 w-3" strokeWidth={3} />
                                                    ) : (
                                                        <span className="block h-0.5 w-2 rounded-full bg-current" />
                                                    )}
                                                </div>
                                                <span
                                                    className={`text-sm ${f.included
                                                        ? "text-foreground"
                                                        : "text-muted-foreground/50 line-through"
                                                        }`}
                                                >
                                                    {f.text}
                                                </span>
                                            </li>
                                        ))}
                                    </ul>

                                    {/* CTA */}
                                    <button
                                        type="button"
                                        className={`group flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 active:scale-[0.98] ${plan.popular
                                            ? "bg-violet-600 text-white shadow-md shadow-violet-600/25 hover:bg-violet-700"
                                            : "bg-secondary text-secondary-foreground hover:bg-accent"
                                            }`}
                                    >
                                        {plan.cta}
                                        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
