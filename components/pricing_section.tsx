"use client";

import { useState } from "react";
import { Check, Sparkles, Zap, Building2 } from "lucide-react";
import type { LucideIcon } from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

interface PricingFeature {
    text: string;
    included: boolean;
}

interface PricingPlan {
    name: string;
    description: string;
    icon: LucideIcon;
    iconColor: string;
    iconBg: string;
    monthlyPrice: number;
    annualPrice: number;
    features: PricingFeature[];
    cta: string;
    popular?: boolean;
}

const plans: PricingPlan[] = [
    {
        name: "Starter",
        description: "Perfect for individuals and small projects getting started.",
        icon: Zap,
        iconColor: "text-sky-500",
        iconBg: "bg-sky-500/10",
        monthlyPrice: 19,
        annualPrice: 15,
        cta: "Start Free Trial",
        features: [
            { text: "Up to 5 projects", included: true },
            { text: "10 GB storage", included: true },
            { text: "Basic analytics", included: true },
            { text: "Email support", included: true },
            { text: "Custom domains", included: false },
            { text: "Advanced security", included: false },
            { text: "Priority support", included: false },
        ],
    },
    {
        name: "Pro",
        description: "Ideal for growing teams that need more power and flexibility.",
        icon: Sparkles,
        iconColor: "text-violet-500",
        iconBg: "bg-violet-500/10",
        monthlyPrice: 49,
        annualPrice: 39,
        cta: "Get Started",
        popular: true,
        features: [
            { text: "Unlimited projects", included: true },
            { text: "100 GB storage", included: true },
            { text: "Advanced analytics", included: true },
            { text: "Priority email support", included: true },
            { text: "Custom domains", included: true },
            { text: "Advanced security", included: true },
            { text: "API access", included: false },
        ],
    },
    {
        name: "Enterprise",
        description:
            "For organizations that need custom solutions and dedicated support.",
        icon: Building2,
        iconColor: "text-amber-500",
        iconBg: "bg-amber-500/10",
        monthlyPrice: 99,
        annualPrice: 79,
        cta: "Contact Sales",
        features: [
            { text: "Unlimited everything", included: true },
            { text: "1 TB storage", included: true },
            { text: "Custom analytics", included: true },
            { text: "24/7 dedicated support", included: true },
            { text: "Custom domains", included: true },
            { text: "Advanced SSO & security", included: true },
            { text: "Full API & webhook access", included: true },
        ],
    },
];

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export default function PricingSection() {
    const [isAnnual, setIsAnnual] = useState(false);

    return (
        <section className="bg-background px-4 py-24 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl">
                {/* ── Header ────────────────────────────────────────── */}
                <div className="mx-auto max-w-2xl text-center">
                    <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary/60">
                        Pricing
                    </p>
                    <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                        Simple, transparent{" "}
                        <span className="bg-gradient-to-r from-violet-500 to-indigo-500 bg-clip-text text-transparent">
                            pricing
                        </span>
                    </h2>
                    <p className="mx-auto max-w-lg text-base leading-relaxed text-muted-foreground">
                        Choose the plan that works best for you. All plans include a 14-day
                        free trial — no credit card required.
                    </p>
                </div>

                {/* ── Toggle ────────────────────────────────────────── */}
                <div className="mt-10 flex items-center justify-center gap-3">
                    <span
                        className={`text-sm font-medium transition-colors duration-200 ${!isAnnual ? "text-foreground" : "text-muted-foreground"
                            }`}
                    >
                        Monthly
                    </span>

                    <button
                        type="button"
                        role="switch"
                        aria-checked={isAnnual}
                        onClick={() => setIsAnnual((prev) => !prev)}
                        className={`relative inline-flex h-7 w-12 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background ${isAnnual ? "bg-violet-600" : "bg-border"
                            }`}
                    >
                        <span
                            className={`pointer-events-none block h-5 w-5 rounded-full bg-white shadow-lg ring-0 transition-transform duration-300 ${isAnnual ? "translate-x-5" : "translate-x-0.5"
                                }`}
                        />
                    </button>

                    <span
                        className={`text-sm font-medium transition-colors duration-200 ${isAnnual ? "text-foreground" : "text-muted-foreground"
                            }`}
                    >
                        Annually
                    </span>

                    {/* Save badge */}
                    <span className="ml-1.5 inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-semibold text-emerald-600 ring-1 ring-emerald-500/20 dark:text-emerald-400">
                        <svg
                            className="h-3 w-3"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth={2.5}
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M12 4.5v15m7.5-7.5h-15"
                            />
                        </svg>
                        Save 20%
                    </span>
                </div>

                {/* ── Cards ─────────────────────────────────────────── */}
                <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
                    {plans.map((plan) => {
                        const price = isAnnual ? plan.annualPrice : plan.monthlyPrice;

                        return (
                            <div
                                key={plan.name}
                                className={`relative flex flex-col overflow-hidden rounded-2xl border transition-all duration-300 ${plan.popular
                                    ? "border-violet-500/50 bg-card shadow-lg shadow-violet-500/5 ring-1 ring-violet-500/20 hover:scale-105"
                                    : "border-border bg-card hover:border-border/80 hover:shadow-md hover:scale-[1.02]"
                                    }`}
                            >
                                {/* Popular badge */}
                                {plan.popular && (
                                    <div className="absolute right-4 top-4 z-10">
                                        <span className="inline-flex items-center gap-1 rounded-full bg-violet-600 px-3 py-1 text-xs font-semibold text-white shadow-sm">
                                            <Sparkles className="h-3 w-3" />
                                            Most Popular
                                        </span>
                                    </div>
                                )}

                                {/* Card header */}
                                <div className="p-6 pb-0 sm:p-8 sm:pb-0">
                                    <div
                                        className={`mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl ${plan.iconBg}`}
                                    >
                                        <plan.icon
                                            className={`h-5 w-5 ${plan.iconColor}`}
                                            strokeWidth={1.8}
                                        />
                                    </div>

                                    <h3 className="text-lg font-semibold text-foreground">
                                        {plan.name}
                                    </h3>
                                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                                        {plan.description}
                                    </p>

                                    {/* Price */}
                                    <div className="mt-6 flex items-baseline gap-1">
                                        <span className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                                            ${price}
                                        </span>
                                        <span className="text-sm font-medium text-muted-foreground">
                                            /month
                                        </span>
                                    </div>

                                    {isAnnual && (
                                        <p className="mt-1 text-xs text-muted-foreground">
                                            Billed annually (${price * 12}/year)
                                        </p>
                                    )}
                                    {!isAnnual && (
                                        <p className="mt-1 text-xs text-muted-foreground">
                                            Billed monthly
                                        </p>
                                    )}
                                </div>

                                {/* Divider */}
                                <div className="px-6 py-6 sm:px-8">
                                    <div className="h-px w-full bg-border" />
                                </div>

                                {/* Features */}
                                <div className="flex-1 px-6 sm:px-8">
                                    <ul className="flex flex-col gap-3">
                                        {plan.features.map((feature) => (
                                            <li key={feature.text} className="flex items-start gap-3">
                                                <div
                                                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${feature.included
                                                        ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                                                        : "bg-muted text-muted-foreground/40"
                                                        }`}
                                                >
                                                    <Check className="h-3 w-3" strokeWidth={3} />
                                                </div>
                                                <span
                                                    className={`text-sm ${feature.included
                                                        ? "text-foreground"
                                                        : "text-muted-foreground/50 line-through"
                                                        }`}
                                                >
                                                    {feature.text}
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* CTA */}
                                <div className="p-6 pt-8 sm:p-8 sm:pt-8">
                                    <button
                                        type="button"
                                        className={`w-full rounded-xl px-4 py-3 text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${plan.popular
                                            ? "bg-violet-600 text-white shadow-md shadow-violet-600/25 hover:bg-violet-700 active:scale-[0.98]"
                                            : "bg-secondary text-secondary-foreground hover:bg-accent active:scale-[0.98]"
                                            }`}
                                    >
                                        {plan.cta}
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* ── Footer note ───────────────────────────────────── */}
                <p className="mt-12 text-center text-sm text-muted-foreground">
                    All plans include SSL, automatic backups, and 99.9% uptime SLA.{" "}
                    <a
                        href="#"
                        className="font-medium text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground"
                    >
                        Compare all features →
                    </a>
                </p>
            </div>
        </section>
    );
}
