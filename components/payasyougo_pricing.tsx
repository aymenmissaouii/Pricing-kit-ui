"use client";

import { useState, useMemo } from "react";
import {
    Users,
    Zap,
    Shield,
    BarChart3,
    HeadphonesIcon,
    Globe,
    Check,
} from "lucide-react";
import { Slider } from "@/components/ui/slider";

/* ------------------------------------------------------------------ */
/*  Pricing logic                                                      */
/* ------------------------------------------------------------------ */

/** Tiered per-user pricing with volume discounts. */
function calculatePrice(users: number): number {
    if (users <= 10) return users * 12;
    if (users <= 25) return 10 * 12 + (users - 10) * 10;
    if (users <= 50) return 10 * 12 + 15 * 10 + (users - 25) * 8;
    return 10 * 12 + 15 * 10 + 25 * 8 + (users - 50) * 6;
}

function perUserPrice(users: number): string {
    if (users === 0) return "0.00";
    return (calculatePrice(users) / users).toFixed(2);
}

/* ------------------------------------------------------------------ */
/*  Static data                                                        */
/* ------------------------------------------------------------------ */

const tiers = [
    { min: 1, max: 10, label: "Starter", color: "text-sky-500" },
    { min: 11, max: 25, label: "Growth", color: "text-violet-500" },
    { min: 26, max: 50, label: "Scale", color: "text-amber-500" },
    { min: 51, max: 100, label: "Enterprise", color: "text-emerald-500" },
];

function currentTier(users: number) {
    return tiers.find((t) => users >= t.min && users <= t.max) ?? tiers[tiers.length - 1];
}

const includedFeatures = [
    { icon: Users, text: "All team collaboration features" },
    { icon: BarChart3, text: "Advanced analytics & reporting" },
    { icon: Shield, text: "Enterprise-grade security" },
    { icon: Globe, text: "Custom domains & branding" },
    { icon: Zap, text: "Unlimited API access" },
    { icon: HeadphonesIcon, text: "Priority support" },
];

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export default function PayAsYouGoPricing() {
    const [users, setUsers] = useState(25);

    const price = useMemo(() => calculatePrice(users), [users]);
    const perUser = useMemo(() => perUserPrice(users), [users]);
    const tier = useMemo(() => currentTier(users), [users]);

    return (
        <section className="bg-background px-4 py-24 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-5xl">
                {/* ── Header ────────────────────────────────────────── */}
                <div className="mx-auto max-w-2xl text-center">
                    <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary/60">
                        Flexible Pricing
                    </p>
                    <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                        Pay only for what{" "}
                        <span className="bg-gradient-to-r from-emerald-500 to-teal-500 bg-clip-text text-transparent">
                            you use
                        </span>
                    </h2>
                    <p className="mx-auto max-w-lg text-base leading-relaxed text-muted-foreground">
                        Slide to select your team size. Volume discounts kick in
                        automatically — the more users, the lower the per-seat price.
                    </p>
                </div>

                {/* ── Card ──────────────────────────────────────────── */}
                <div className="relative mt-14 overflow-hidden rounded-3xl border border-border bg-card shadow-xl">
                    {/* Decorative glow */}
                    <div className="pointer-events-none absolute -top-32 left-1/2 h-64 w-[500px] -translate-x-1/2 rounded-full bg-gradient-to-br from-emerald-500/15 via-teal-500/10 to-transparent blur-3xl" />

                    <div className="relative px-6 py-10 sm:px-10 md:px-16 md:py-14">
                        {/* ── Slider section ────────────────────────── */}
                        <div className="mx-auto max-w-xl">
                            {/* User count + tier badge */}
                            <div className="mb-8 flex items-center justify-between">
                                <div className="flex items-baseline gap-2">
                                    <span className="text-5xl font-extrabold tabular-nums tracking-tight text-foreground sm:text-6xl">
                                        {users}
                                    </span>
                                    <span className="text-base font-medium text-muted-foreground">
                                        users
                                    </span>
                                </div>
                                <span
                                    className={`inline-flex items-center rounded-full bg-muted px-3 py-1 text-xs font-bold uppercase tracking-wider ${tier.color}`}
                                >
                                    {tier.label} Tier
                                </span>
                            </div>

                            {/* Slider */}
                            <Slider
                                value={[users]}
                                onValueChange={(val) => setUsers(val[0])}
                                min={1}
                                max={100}
                                step={1}
                                className="mb-4"
                            />

                            {/* Slider labels */}
                            <div className="flex justify-between text-xs text-muted-foreground">
                                <span>1 user</span>
                                <span>25</span>
                                <span>50</span>
                                <span>100 users</span>
                            </div>
                        </div>

                        {/* ── Divider ───────────────────────────────── */}
                        <div className="my-10">
                            <div className="h-px w-full bg-border" />
                        </div>

                        {/* ── Price + features grid ─────────────────── */}
                        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
                            {/* Left — pricing */}
                            <div>
                                <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-muted-foreground">
                                    Monthly total
                                </p>
                                <div className="flex items-baseline gap-1.5">
                                    <span className="text-5xl font-extrabold tabular-nums tracking-tight text-foreground sm:text-6xl">
                                        ${price}
                                    </span>
                                    <span className="text-sm font-medium text-muted-foreground">
                                        /month
                                    </span>
                                </div>
                                <p className="mt-2 text-sm text-muted-foreground">
                                    That&apos;s{" "}
                                    <span className="font-semibold text-foreground">
                                        ${perUser}
                                    </span>{" "}
                                    per user / month
                                </p>

                                {/* Volume discount note */}
                                {users > 10 && (
                                    <div className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-600 ring-1 ring-emerald-500/20 dark:text-emerald-400">
                                        <Zap className="h-3 w-3" />
                                        Volume discount applied
                                    </div>
                                )}

                                {/* CTA */}
                                <button
                                    type="button"
                                    className="mt-8 w-full rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 px-6 py-4 text-base font-bold text-white shadow-lg shadow-emerald-500/20 transition-all duration-200 hover:shadow-xl hover:shadow-emerald-500/25 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.98]"
                                >
                                    Start with {users} {users === 1 ? "user" : "users"}
                                </button>
                                <p className="mt-3 text-center text-xs text-muted-foreground">
                                    No contract · Cancel anytime · 14-day free trial
                                </p>
                            </div>

                            {/* Right — features */}
                            <div>
                                <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-muted-foreground">
                                    Included in every plan
                                </p>
                                <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
                                    {includedFeatures.map((f) => (
                                        <li
                                            key={f.text}
                                            className="flex items-center gap-3 rounded-xl bg-muted/50 px-4 py-3 transition-colors duration-150 hover:bg-muted"
                                        >
                                            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10">
                                                <f.icon
                                                    className="h-4 w-4 text-emerald-600 dark:text-emerald-400"
                                                    strokeWidth={2}
                                                />
                                            </div>
                                            <span className="text-sm font-medium text-foreground">
                                                {f.text}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        {/* ── Pricing tiers info ────────────────────── */}
                        <div className="mt-10">
                            <div className="h-px w-full bg-border" />
                            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                                {tiers.map((t) => (
                                    <div
                                        key={t.label}
                                        className={`rounded-xl border px-4 py-3 text-center transition-all duration-200 ${users >= t.min && users <= t.max
                                            ? "border-emerald-500/30 bg-emerald-500/5 ring-1 ring-emerald-500/10"
                                            : "border-border bg-card"
                                            }`}
                                    >
                                        <p className={`text-xs font-bold uppercase tracking-wider ${t.color}`}>
                                            {t.label}
                                        </p>
                                        <p className="mt-0.5 text-xs text-muted-foreground">
                                            {t.min}–{t.max} users
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
