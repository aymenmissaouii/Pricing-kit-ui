"use client";

import {
    Check,
    Crown,
    Infinity,
    ShieldCheck,
    Zap,
    Users,
    Globe,
    HeadphonesIcon,
    Database,
    Sparkles,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const features = [
    { icon: Infinity, text: "Unlimited projects & workspaces" },
    { icon: Users, text: "Unlimited team members" },
    { icon: Database, text: "1 TB cloud storage" },
    { icon: Globe, text: "Custom domains & white-label" },
    { icon: ShieldCheck, text: "Advanced SSO & enterprise security" },
    { icon: Zap, text: "Priority API access & webhooks" },
    { icon: HeadphonesIcon, text: "Lifetime priority support" },
    { icon: Sparkles, text: "All future updates included forever" },
];

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export default function LifetimeDealPricing() {
    return (
        <section className="bg-background px-4 py-24 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-4xl">
                {/* ── Header ────────────────────────────────────────── */}
                <div className="mx-auto max-w-2xl text-center">
                    <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary/60">
                        Limited-Time Offer
                    </p>
                    <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                        One payment.{" "}
                        <span className="bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">
                            Yours forever.
                        </span>
                    </h2>
                    <p className="mx-auto max-w-lg text-base leading-relaxed text-muted-foreground">
                        Skip the subscriptions. Get lifetime access to every feature we
                        offer today — and everything we build in the future.
                    </p>
                </div>

                {/* ── Card ──────────────────────────────────────────── */}
                <div className="relative mt-14 overflow-hidden rounded-3xl border border-amber-500/30 bg-card shadow-2xl shadow-amber-500/5 ring-1 ring-amber-500/10">
                    {/* Decorative gradient glow */}
                    <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[600px] -translate-x-1/2 rounded-full bg-gradient-to-br from-amber-500/20 via-orange-500/10 to-transparent blur-3xl" />

                    {/* Badge */}
                    <div className="relative flex justify-center pt-8">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white shadow-md shadow-amber-500/25">
                            <Crown className="h-3.5 w-3.5" />
                            Lifetime Deal
                        </span>
                    </div>

                    <div className="relative px-6 pb-10 pt-6 sm:px-10 md:px-16">
                        {/* Price block */}
                        <div className="text-center">
                            <div className="flex items-center justify-center gap-3">
                                <span className="text-lg font-medium text-muted-foreground line-through decoration-2">
                                    $2,388
                                </span>
                            </div>
                            <div className="mt-2 flex items-baseline justify-center gap-2">
                                <span className="text-6xl font-extrabold tracking-tight text-foreground sm:text-7xl lg:text-8xl">
                                    $299
                                </span>
                            </div>
                            <p className="mt-3 text-base font-medium text-muted-foreground">
                                Pay once, use forever — no recurring fees
                            </p>

                            {/* Savings pill */}
                            <div className="mt-4 flex justify-center">
                                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-sm font-semibold text-emerald-600 ring-1 ring-emerald-500/20 dark:text-emerald-400">
                                    <Zap className="h-3.5 w-3.5" />
                                    You save $2,089
                                </span>
                            </div>
                        </div>

                        {/* Divider */}
                        <div className="my-8">
                            <div className="h-px w-full bg-border" />
                        </div>

                        {/* Features grid */}
                        <div>
                            <p className="mb-5 text-center text-sm font-semibold uppercase tracking-widest text-muted-foreground">
                                Everything included
                            </p>
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                {features.map((feature) => (
                                    <div
                                        key={feature.text}
                                        className="flex items-center gap-3 rounded-xl bg-muted/50 px-4 py-3 transition-colors duration-200 hover:bg-muted"
                                    >
                                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-500/10">
                                            <feature.icon
                                                className="h-4 w-4 text-amber-600 dark:text-amber-400"
                                                strokeWidth={2}
                                            />
                                        </div>
                                        <span className="text-sm font-medium text-foreground">
                                            {feature.text}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Divider */}
                        <div className="my-8">
                            <div className="h-px w-full bg-border" />
                        </div>

                        {/* CTA */}
                        <div className="flex flex-col items-center gap-4">
                            <button
                                type="button"
                                className="group w-full max-w-md rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 px-8 py-4 text-base font-bold text-white shadow-lg shadow-amber-500/25 transition-all duration-200 hover:shadow-xl hover:shadow-amber-500/30 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.98] sm:text-lg"
                            >
                                <span className="flex items-center justify-center gap-2">
                                    Get Lifetime Access
                                    <svg
                                        className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-0.5"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        strokeWidth={2.5}
                                        stroke="currentColor"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
                                        />
                                    </svg>
                                </span>
                            </button>

                            <p className="text-sm text-muted-foreground">
                                🔒 30-day money-back guarantee • Secure checkout
                            </p>
                        </div>

                        {/* Trust row */}
                        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
                            {[
                                { value: "10,000+", label: "Happy Customers" },
                                { value: "4.9/5", label: "Average Rating" },
                                { value: "99.99%", label: "Uptime SLA" },
                            ].map((stat) => (
                                <div key={stat.label} className="text-center">
                                    <p className="text-lg font-bold text-foreground">
                                        {stat.value}
                                    </p>
                                    <p className="text-xs text-muted-foreground">
                                        {stat.label}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
