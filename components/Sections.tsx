"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
    Twitter,
    Instagram,
    Music2,
    Zap,
    Leaf,
    Shield,
    Coffee,
    Sparkles,
    Heart,
} from "lucide-react";

/* ═══════════════════════════════════════════════════════════
   SECTION 2: Cinematic Video
   ═══════════════════════════════════════════════════════════ */
export function VideoSection() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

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
                <motion.div
                    ref={ref}
                    initial={{ opacity: 0, y: 40 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8, ease: "easeOut" }}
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
                        The Experience
                    </p>
                    <h2
                        style={{
                            color: "rgba(255,255,255,0.95)",
                            fontSize: "clamp(30px, 5vw, 60px)",
                            fontWeight: 700,
                            letterSpacing: "-0.025em",
                        }}
                    >
                        See It In Motion
                    </h2>
                </motion.div>

                {/* Video container */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
                    style={{
                        maxWidth: "960px",
                        margin: "0 auto",
                        position: "relative",
                    }}
                >
                    <div
                        style={{
                            position: "relative",
                            borderRadius: "24px",
                            overflow: "hidden",
                            boxShadow:
                                "0 0 60px rgba(212,175,55,0.15), 0 25px 50px rgba(0,0,0,0.5)",
                        }}
                    >
                        <video
                            autoPlay
                            muted
                            loop
                            playsInline
                            style={{
                                width: "100%",
                                aspectRatio: "16/9",
                                objectFit: "cover",
                                display: "block",
                            }}
                            poster={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/sequence/frame_95.jpg`}
                        >
                            <source src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/sequence/frame_95.jpg`} type="image/jpeg" />
                        </video>
                        <div
                            style={{
                                position: "absolute",
                                inset: 0,
                                pointerEvents: "none",
                                background:
                                    "linear-gradient(180deg, rgba(10,4,2,0.3) 0%, transparent 30%, transparent 70%, rgba(10,4,2,0.5) 100%)",
                            }}
                        />
                    </div>
                    <div
                        style={{
                            position: "absolute",
                            bottom: "-16px",
                            left: "50%",
                            transform: "translateX(-50%)",
                            width: "75%",
                            height: "80px",
                            filter: "blur(48px)",
                            background: "rgba(212,175,55,0.08)",
                        }}
                    />
                </motion.div>
            </div>
        </section>
    );
}

/* ═══════════════════════════════════════════════════════════
   SECTION 3: Product Details (Bento Grid)
   ═══════════════════════════════════════════════════════════ */
const FEATURES = [
    {
        icon: Zap,
        title: "Sustained Focus",
        description:
            "Natural caffeine from premium cocoa beans provides smooth, crash-free energy that lasts for hours.",
    },
    {
        icon: Leaf,
        title: "Ethically Sourced Cocoa",
        description:
            "Single-origin beans from sustainable farms. Every sip supports fair-trade farming communities.",
    },
    {
        icon: Shield,
        title: "Antioxidant Rich",
        description:
            "Packed with flavonoids and polyphenols. Chocolate that protects while it energizes.",
    },
    {
        icon: Coffee,
        title: "Zero Crash Formula",
        description:
            "Balanced blend of L-theanine and natural caffeine for smooth energy without the jitters.",
    },
    {
        icon: Sparkles,
        title: "Premium Taste",
        description:
            "70% dark chocolate flavor profile. Rich, velvety, and indulgently smooth.",
    },
    {
        icon: Heart,
        title: "Clean Ingredients",
        description:
            "No artificial sweeteners, no preservatives. Just real chocolate, real energy, real results.",
    },
];

function FeatureCard({
    feature,
    index,
}: {
    feature: (typeof FEATURES)[0];
    index: number;
}) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-50px" });

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{
                duration: 0.6,
                ease: "easeOut",
                delay: index * 0.1,
            }}
            style={{
                padding: "32px",
                borderRadius: "16px",
                border: "1px solid rgba(212,175,55,0.1)",
                background: "rgba(255,255,255,0.03)",
                cursor: "default",
                transition: "all 0.4s ease",
            }}
            whileHover={{
                borderColor: "rgba(212,175,55,0.3)",
                background: "rgba(255,255,255,0.06)",
            }}
        >
            <div
                style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "12px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: "20px",
                    background: "rgba(212,175,55,0.1)",
                }}
            >
                <feature.icon size={22} color="#D4AF37" strokeWidth={1.5} />
            </div>
            <h3
                style={{
                    fontSize: "18px",
                    fontWeight: 600,
                    marginBottom: "12px",
                    color: "rgba(255,255,255,0.95)",
                }}
            >
                {feature.title}
            </h3>
            <p
                style={{
                    fontSize: "14px",
                    lineHeight: 1.7,
                    color: "rgba(255,255,255,0.6)",
                }}
            >
                {feature.description}
            </p>
        </motion.div>
    );
}

export function ProductDetails() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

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
                <motion.div
                    ref={ref}
                    initial={{ opacity: 0, y: 40 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8, ease: "easeOut" }}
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
                        What Sets Us Apart
                    </p>
                    <h2
                        style={{
                            color: "rgba(255,255,255,0.95)",
                            fontSize: "clamp(30px, 5vw, 60px)",
                            fontWeight: 700,
                            letterSpacing: "-0.025em",
                        }}
                    >
                        Crafted for Excellence
                    </h2>
                </motion.div>

                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
                        gap: "24px",
                        width: "100%",
                    }}
                >
                    {FEATURES.map((feature, i) => (
                        <FeatureCard key={feature.title} feature={feature} index={i} />
                    ))}
                </div>
            </div>
        </section>
    );
}

/* ═══════════════════════════════════════════════════════════
   SECTION 4: Testimonials (Marquee)
   ═══════════════════════════════════════════════════════════ */
const TESTIMONIALS = [
    {
        name: "Alex Rivera",
        role: "Fitness Coach",
        text: "I replaced my morning coffee with CHOCOVOLT. The energy is smoother, the taste is incredible, and I actually look forward to it.",
        stars: 5,
    },
    {
        name: "Sarah Chen",
        role: "Product Designer",
        text: "Finally, an energy drink that doesn't taste like chemicals. The dark chocolate flavor is genuinely luxurious.",
        stars: 5,
    },
    {
        name: "Marcus Johnson",
        role: "Marathon Runner",
        text: "No crash, no jitters. Just pure, sustained focus. This is what energy drinks should have always been.",
        stars: 5,
    },
    {
        name: "Emma Williams",
        role: "Creative Director",
        text: "The packaging alone is stunning, but the taste? Absolute game-changer. My whole office is hooked.",
        stars: 5,
    },
    {
        name: "David Park",
        role: "Software Engineer",
        text: "Late night coding sessions powered by real chocolate instead of synthetic garbage. Take my money.",
        stars: 5,
    },
    {
        name: "Olivia Martinez",
        role: "Nutritionist",
        text: "Clean ingredients, no artificial sweeteners, actual antioxidants. I recommend this to all my clients.",
        stars: 5,
    },
];

function TestimonialCard({ t }: { t: (typeof TESTIMONIALS)[0] }) {
    return (
        <div
            style={{
                flexShrink: 0,
                width: "360px",
                padding: "28px",
                borderRadius: "16px",
                border: "1px solid rgba(212,175,55,0.1)",
                background: "rgba(255,255,255,0.05)",
                backdropFilter: "blur(12px)",
                WebkitBackdropFilter: "blur(12px)",
            }}
        >
            {/* Stars */}
            <div style={{ display: "flex", gap: "4px", marginBottom: "16px" }}>
                {Array.from({ length: t.stars }).map((_, i) => (
                    <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="#D4AF37">
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26" />
                    </svg>
                ))}
            </div>

            {/* Quote */}
            <p
                style={{
                    fontSize: "14px",
                    lineHeight: 1.7,
                    color: "rgba(255,255,255,0.7)",
                    marginBottom: "24px",
                }}
            >
                &ldquo;{t.text}&rdquo;
            </p>

            {/* Author */}
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <div
                    style={{
                        width: "40px",
                        height: "40px",
                        borderRadius: "50%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "14px",
                        fontWeight: 700,
                        background: "rgba(212,175,55,0.15)",
                        color: "#D4AF37",
                    }}
                >
                    {t.name.charAt(0)}
                </div>
                <div>
                    <p style={{ fontSize: "14px", fontWeight: 500, color: "rgba(255,255,255,0.9)" }}>
                        {t.name}
                    </p>
                    <p style={{ fontSize: "12px", color: "rgba(255,255,255,0.5)" }}>
                        {t.role}
                    </p>
                </div>
            </div>
        </div>
    );
}

export function Testimonials() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    const doubled = [...TESTIMONIALS, ...TESTIMONIALS];

    return (
        <section
            style={{
                background: "#0A0402",
                padding: "96px 0",
                overflow: "hidden",
            }}
        >
            <motion.div
                ref={ref}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, ease: "easeOut" }}
                style={{
                    textAlign: "center",
                    marginBottom: "80px",
                    padding: "0 24px",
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
                    What People Say
                </p>
                <h2
                    style={{
                        color: "rgba(255,255,255,0.95)",
                        fontSize: "clamp(30px, 5vw, 60px)",
                        fontWeight: 700,
                        letterSpacing: "-0.025em",
                    }}
                >
                    Loved by Thousands
                </h2>
            </motion.div>

            {/* Marquee */}
            <div style={{ position: "relative" }}>
                {/* Gradient masks */}
                <div
                    style={{
                        position: "absolute",
                        left: 0,
                        top: 0,
                        bottom: 0,
                        width: "120px",
                        zIndex: 10,
                        pointerEvents: "none",
                        background: "linear-gradient(90deg, #0A0402, transparent)",
                    }}
                />
                <div
                    style={{
                        position: "absolute",
                        right: 0,
                        top: 0,
                        bottom: 0,
                        width: "120px",
                        zIndex: 10,
                        pointerEvents: "none",
                        background: "linear-gradient(270deg, #0A0402, transparent)",
                    }}
                />

                <div className="animate-marquee" style={{ display: "flex", gap: "24px" }}>
                    {doubled.map((t, i) => (
                        <TestimonialCard key={`${t.name}-${i}`} t={t} />
                    ))}
                </div>
            </div>
        </section>
    );
}

/* ═══════════════════════════════════════════════════════════
   SECTION 5: Call to Action
   ═══════════════════════════════════════════════════════════ */
export function CallToAction() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section
            style={{
                background: "#0A0402",
                padding: "128px 24px",
                position: "relative",
            }}
        >
            {/* Background glow */}
            <div
                style={{
                    position: "absolute",
                    inset: 0,
                    pointerEvents: "none",
                    background:
                        "radial-gradient(ellipse at center, rgba(212,175,55,0.06) 0%, transparent 70%)",
                }}
            />

            <motion.div
                ref={ref}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, ease: "easeOut" }}
                style={{
                    position: "relative",
                    zIndex: 10,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    textAlign: "center",
                    maxWidth: "800px",
                    margin: "0 auto",
                }}
            >
                <p
                    style={{
                        color: "#D4AF37",
                        fontSize: "12px",
                        letterSpacing: "0.3em",
                        textTransform: "uppercase",
                        marginBottom: "24px",
                    }}
                >
                    The Future of Energy
                </p>
                <h2
                    style={{
                        color: "rgba(255,255,255,0.95)",
                        fontSize: "clamp(36px, 7vw, 80px)",
                        fontWeight: 700,
                        letterSpacing: "-0.025em",
                        lineHeight: 1.05,
                        marginBottom: "32px",
                    }}
                >
                    Ready to rethink
                    <br />
                    your energy?
                </h2>
                <p
                    style={{
                        color: "rgba(255,255,255,0.6)",
                        fontSize: "clamp(16px, 2vw, 20px)",
                        maxWidth: "500px",
                        lineHeight: 1.6,
                        marginBottom: "48px",
                    }}
                >
                    Join the revolution. Experience chocolate-powered performance
                    like never before.
                </p>

                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.98 }}
                    style={{
                        position: "relative",
                        padding: "20px 48px",
                        borderRadius: "9999px",
                        fontSize: "16px",
                        fontWeight: 600,
                        letterSpacing: "0.05em",
                        cursor: "pointer",
                        border: "none",
                        background: "linear-gradient(135deg, #D4AF37, #FF8C00)",
                        color: "#0A0402",
                        boxShadow:
                            "0 0 30px rgba(212,175,55,0.3), 0 0 60px rgba(212,175,55,0.15)",
                        overflow: "hidden",
                    }}
                >
                    <span style={{ position: "relative", zIndex: 10 }}>ORDER NOW</span>
                </motion.button>

                {/* Sub text */}
                <p
                    style={{
                        marginTop: "24px",
                        fontSize: "12px",
                        letterSpacing: "0.05em",
                        color: "rgba(255,255,255,0.35)",
                    }}
                >
                    Free shipping on your first order • 30-day money-back guarantee
                </p>
            </motion.div>
        </section>
    );
}

/* ═══════════════════════════════════════════════════════════
   SECTION 6: Premium Footer
   ═══════════════════════════════════════════════════════════ */
export function Footer() {
    return (
        <footer
            style={{
                background: "#0A0402",
                borderTop: "1px solid rgba(212,175,55,0.1)",
                padding: "48px 24px",
            }}
        >
            <div
                style={{
                    maxWidth: "1152px",
                    margin: "0 auto",
                    display: "flex",
                    flexWrap: "wrap",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "32px",
                }}
            >
                {/* Brand */}
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <div
                        style={{
                            width: "32px",
                            height: "32px",
                            borderRadius: "8px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            background: "linear-gradient(135deg, #D4AF37, #FF8C00)",
                        }}
                    >
                        <Zap size={16} color="#0A0402" strokeWidth={2.5} />
                    </div>
                    <span
                        style={{
                            fontSize: "18px",
                            fontWeight: 700,
                            letterSpacing: "0.15em",
                            color: "rgba(255,255,255,0.9)",
                        }}
                    >
                        CHOCOVOLT
                    </span>
                </div>

                {/* Spacer */}
                <div style={{ flex: 1 }} />

                {/* Social links */}
                <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                    {[
                        { Icon: Twitter, label: "Twitter" },
                        { Icon: Instagram, label: "Instagram" },
                        { Icon: Music2, label: "TikTok" },
                    ].map(({ Icon, label }) => (
                        <motion.a
                            key={label}
                            href="#"
                            aria-label={label}
                            whileHover={{ scale: 1.15, y: -2 }}
                            style={{
                                width: "40px",
                                height: "40px",
                                borderRadius: "50%",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                background: "rgba(255,255,255,0.05)",
                                border: "1px solid rgba(212,175,55,0.1)",
                            }}
                        >
                            <Icon size={16} color="rgba(255,255,255,0.6)" strokeWidth={1.5} />
                        </motion.a>
                    ))}
                </div>

                {/* Spacer */}
                <div style={{ flex: 1 }} />

                {/* Copyright */}
                <p style={{ fontSize: "12px", color: "rgba(255,255,255,0.4)" }}>
                    © {new Date().getFullYear()} CHOCOVOLT. All rights reserved.
                </p>
            </div>
        </footer>
    );
}
