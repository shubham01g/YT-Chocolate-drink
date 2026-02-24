"use client";

import { Zap, Flame, Leaf, Shield, Sparkles, Heart } from "lucide-react";
import { GlowingEffect } from "@/components/ui/glowing-effect";
import { cn } from "@/lib/utils";

export function GlowingBentoGrid() {
    return (
        <section
            style={{
                background: "#0A0402",
                padding: "96px 24px",
            }}
        >
            <div
                style={{
                    maxWidth: "1152px",
                    margin: "0 auto",
                    width: "100%",
                }}
            >
                {/* Section heading */}
                <div
                    style={{
                        textAlign: "center",
                        marginBottom: "64px",
                    }}
                >
                    <p
                        style={{
                            color: "#D4AF37",
                            fontSize: "12px",
                            letterSpacing: "0.3em",
                            textTransform: "uppercase",
                            marginBottom: "16px",
                        }}
                    >
                        Why Choose CHOCOVOLT
                    </p>
                    <h2
                        style={{
                            color: "rgba(255,255,255,0.95)",
                            fontSize: "clamp(30px, 5vw, 60px)",
                            fontWeight: 700,
                            letterSpacing: "-0.025em",
                        }}
                    >
                        Engineered for Impact
                    </h2>
                </div>

                {/* Bento grid */}
                <ul className="grid grid-cols-1 grid-rows-none gap-4 md:grid-cols-12 md:grid-rows-3 lg:gap-4 xl:max-h-[34rem] xl:grid-rows-2">
                    <GridItem
                        area="md:[grid-area:1/1/2/7] xl:[grid-area:1/1/2/5]"
                        icon={<Zap className="h-4 w-4 text-gold" />}
                        title="240mg Natural Caffeine"
                        description="Derived from premium cocoa beans for a smooth, crash-free energy that keeps you performing at your peak."
                    />
                    <GridItem
                        area="md:[grid-area:1/7/2/13] xl:[grid-area:2/1/3/5]"
                        icon={<Flame className="h-4 w-4 text-energy-orange" />}
                        title="Thermogenic Boost"
                        description="Natural metabolism support from dark chocolate theobromine. Fuel your body and sharpen your mind."
                    />
                    <GridItem
                        area="md:[grid-area:2/1/3/7] xl:[grid-area:1/5/3/8]"
                        icon={<Shield className="h-4 w-4 text-gold" />}
                        title="Zero Compromise Formula"
                        description="No artificial sweeteners, no preservatives, no synthetic dyes. Every ingredient is traceable and purpose-driven. Science-backed purity you can taste."
                    />
                    <GridItem
                        area="md:[grid-area:2/7/3/13] xl:[grid-area:1/8/2/13]"
                        icon={<Sparkles className="h-4 w-4 text-gold" />}
                        title="Rich 70% Dark Chocolate"
                        description="Single-origin Ecuadorian cacao beans, stone-ground for a velvety, indulgent experience."
                    />
                    <GridItem
                        area="md:[grid-area:3/1/4/13] xl:[grid-area:2/8/3/13]"
                        icon={<Heart className="h-4 w-4 text-energy-orange" />}
                        title="Antioxidant-Packed Performance"
                        description="Loaded with flavonoids and polyphenols. Chocolate that protects while it energizes—guilt-free power in every sip."
                    />
                </ul>
            </div>
        </section>
    );
}

interface GridItemProps {
    area: string;
    icon: React.ReactNode;
    title: string;
    description: React.ReactNode;
}

const GridItem = ({ area, icon, title, description }: GridItemProps) => {
    return (
        <li className={cn("min-h-[14rem] list-none", area)}>
            <div className="relative h-full rounded-[1.25rem] border-[0.75px] border-border p-2 md:rounded-[1.5rem] md:p-3">
                <GlowingEffect
                    spread={40}
                    glow={true}
                    disabled={false}
                    proximity={64}
                    inactiveZone={0.01}
                    borderWidth={3}
                />
                <div
                    className="relative flex h-full flex-col justify-between gap-6 overflow-hidden rounded-xl border-[0.75px] border-border p-6 shadow-sm md:p-6"
                    style={{
                        background: "rgba(10, 4, 2, 0.9)",
                    }}
                >
                    <div className="relative flex flex-1 flex-col justify-between gap-3">
                        <div
                            className="w-fit rounded-lg border-[0.75px] border-border p-2"
                            style={{ background: "rgba(212, 175, 55, 0.08)" }}
                        >
                            {icon}
                        </div>
                        <div className="space-y-3">
                            <h3
                                className="pt-0.5 text-xl leading-[1.375rem] font-semibold font-sans tracking-[-0.04em] md:text-2xl md:leading-[1.875rem] text-balance"
                                style={{ color: "rgba(255,255,255,0.95)" }}
                            >
                                {title}
                            </h3>
                            <p
                                className="font-sans text-sm leading-[1.125rem] md:text-base md:leading-[1.375rem]"
                                style={{ color: "rgba(255,255,255,0.55)" }}
                            >
                                {description}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </li>
    );
};
