"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import {
    motion,
    useScroll,
    useTransform,
    useSpring,
    useMotionValueEvent,
} from "framer-motion";

const TOTAL_FRAMES = 192;

/* ── Scrollytelling Text Beats ─────────────────────────── */
interface TextBeat {
    title: string;
    subtitle: string;
    align: "center" | "left" | "right";
    startScroll: number;
    endScroll: number;
}

const TEXT_BEATS: TextBeat[] = [
    {
        title: "PURE INDULGENCE",
        subtitle: "Feel the rush of real, premium cocoa.",
        align: "center",
        startScroll: 0.0,
        endScroll: 0.2,
    },
    {
        title: "RAW ENERGY",
        subtitle: "Powered by natural caffeine and clean ingredients.",
        align: "left",
        startScroll: 0.25,
        endScroll: 0.45,
    },
    {
        title: "GUILT-FREE CRUNCH",
        subtitle: "Zero crash. 100% uncompromising chocolate taste.",
        align: "right",
        startScroll: 0.5,
        endScroll: 0.7,
    },
    {
        title: "TASTE THE POWER",
        subtitle: "The ultimate chocolate energy experience is here.",
        align: "center",
        startScroll: 0.75,
        endScroll: 0.95,
    },
];

/* ── Beat Overlay Component ────────────────────────────── */
function BeatOverlay({
    beat,
    scrollYProgress,
}: {
    beat: TextBeat;
    scrollYProgress: ReturnType<typeof useScroll>["scrollYProgress"];
}) {
    const fadeIn = beat.startScroll;
    const peakStart = beat.startScroll + 0.04;
    const peakEnd = beat.endScroll - 0.04;
    const fadeOut = beat.endScroll;

    const opacity = useTransform(
        scrollYProgress,
        [fadeIn, peakStart, peakEnd, fadeOut],
        [0, 1, 1, 0]
    );

    const y = useTransform(
        scrollYProgress,
        [fadeIn, peakStart, peakEnd, fadeOut],
        [60, 0, 0, -60]
    );

    const alignClass =
        beat.align === "left"
            ? "items-start text-left pl-8 md:pl-20"
            : beat.align === "right"
                ? "items-end text-right pr-8 md:pr-20"
                : "items-center text-center";

    return (
        <motion.div
            style={{ opacity, y }}
            className={`absolute inset-0 flex flex-col justify-center ${alignClass} pointer-events-none px-4 md:px-12 z-10`}
        >
            <h2
                className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tighter leading-none"
                style={{
                    color: "rgba(255,255,255,0.95)",
                    textShadow: "0 0 80px rgba(212,175,55,0.3)",
                }}
            >
                {beat.title}
            </h2>
            <p className="mt-4 md:mt-6 text-base sm:text-lg md:text-xl lg:text-2xl font-light max-w-xl"
                style={{ color: "rgba(255,255,255,0.7)" }}
            >
                {beat.subtitle}
            </p>
        </motion.div>
    );
}

/* ── Loading Screen ────────────────────────────────────── */
function LoadingScreen({ progress }: { progress: number }) {
    return (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center"
            style={{ background: "#0A0402" }}
        >
            {/* Spinner ring */}
            <div className="relative w-20 h-20 mb-8">
                <div
                    className="absolute inset-0 rounded-full animate-spin-slow"
                    style={{
                        border: "2px solid rgba(212,175,55,0.15)",
                        borderTopColor: "#D4AF37",
                    }}
                />
                <div
                    className="absolute inset-2 rounded-full animate-spin-slow"
                    style={{
                        border: "2px solid rgba(255,140,0,0.1)",
                        borderBottomColor: "#FF8C00",
                        animationDirection: "reverse",
                        animationDuration: "3s",
                    }}
                />
            </div>

            {/* Brand */}
            <h1
                className="text-2xl sm:text-3xl font-bold tracking-[0.3em] mb-8"
                style={{ color: "#D4AF37" }}
            >
                CHOCOVOLT
            </h1>

            {/* Progress bar */}
            <div className="w-48 sm:w-64 h-[2px] rounded-full overflow-hidden"
                style={{ background: "rgba(212,175,55,0.15)" }}
            >
                <motion.div
                    className="h-full rounded-full"
                    style={{
                        background: "linear-gradient(90deg, #D4AF37, #FF8C00)",
                        width: `${progress}%`,
                    }}
                    transition={{ duration: 0.3 }}
                />
            </div>
            <p className="mt-4 text-xs tracking-widest"
                style={{ color: "rgba(255,255,255,0.4)" }}
            >
                {Math.round(progress)}%
            </p>
        </div>
    );
}

/* ── Scroll Indicator ──────────────────────────────────── */
function ScrollIndicator({
    scrollYProgress,
}: {
    scrollYProgress: ReturnType<typeof useScroll>["scrollYProgress"];
}) {
    const opacity = useTransform(scrollYProgress, [0, 0.08], [1, 0]);

    return (
        <motion.div
            style={{ opacity }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10 pointer-events-none"
        >
            <p className="text-xs tracking-[0.25em] uppercase"
                style={{ color: "rgba(212,175,55,0.7)" }}
            >
                Scroll to Explore
            </p>
            <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            >
                <svg width="24" height="36" viewBox="0 0 24 36" fill="none">
                    <rect x="1" y="1" width="22" height="34" rx="11" stroke="rgba(212,175,55,0.5)" strokeWidth="2" />
                    <motion.circle
                        cx="12" cy="10" r="3"
                        fill="#D4AF37"
                        animate={{ cy: [10, 20, 10] }}
                        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                    />
                </svg>
            </motion.div>
        </motion.div>
    );
}

/* ── Main Hero Canvas Component ────────────────────────── */
export default function HeroCanvas() {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const imagesRef = useRef<HTMLImageElement[]>([]);
    const currentFrameRef = useRef(0);
    const rafRef = useRef<number>(0);

    const [isLoading, setIsLoading] = useState(true);
    const [loadProgress, setLoadProgress] = useState(0);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001,
    });

    /* ── Preload all frames ──────────────────────────────── */
    useEffect(() => {
        let loaded = 0;
        const images: HTMLImageElement[] = [];

        for (let i = 0; i < TOTAL_FRAMES; i++) {
            const img = new Image();
            const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
            img.src = `${basePath}/sequence/frame_${i}.jpg`;
            img.onload = () => {
                loaded++;
                setLoadProgress((loaded / TOTAL_FRAMES) * 100);
                if (loaded === TOTAL_FRAMES) {
                    imagesRef.current = images;
                    setIsLoading(false);
                    // Draw first frame
                    drawFrame(0);
                }
            };
            img.onerror = () => {
                loaded++;
                setLoadProgress((loaded / TOTAL_FRAMES) * 100);
            };
            images[i] = img;
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    /* ── Canvas drawing ──────────────────────────────────── */
    const drawFrame = useCallback((index: number) => {
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext("2d");
        const images = imagesRef.current;

        if (!canvas || !ctx || !images[index]) return;

        const img = images[index];

        // Set canvas internal resolution to match image
        if (canvas.width !== img.naturalWidth || canvas.height !== img.naturalHeight) {
            canvas.width = img.naturalWidth;
            canvas.height = img.naturalHeight;
        }

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    }, []);

    /* ── Scroll → Frame mapping ──────────────────────────── */
    useMotionValueEvent(smoothProgress, "change", (latest) => {
        const frameIndex = Math.min(
            TOTAL_FRAMES - 1,
            Math.max(0, Math.floor(latest * (TOTAL_FRAMES - 1)))
        );

        if (frameIndex !== currentFrameRef.current) {
            currentFrameRef.current = frameIndex;
            cancelAnimationFrame(rafRef.current);
            rafRef.current = requestAnimationFrame(() => {
                drawFrame(frameIndex);
            });
        }
    });

    /* ── Cleanup ─────────────────────────────────────────── */
    useEffect(() => {
        return () => {
            cancelAnimationFrame(rafRef.current);
        };
    }, []);

    return (
        <>
            {isLoading && <LoadingScreen progress={loadProgress} />}

            <div ref={containerRef} style={{ height: "400vh" }} className="relative">
                <div className="sticky top-0 h-screen w-full overflow-hidden">
                    {/* Canvas */}
                    <canvas
                        ref={canvasRef}
                        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 max-w-full max-h-full"
                        style={{
                            objectFit: "contain",
                            width: "auto",
                            height: "auto",
                        }}
                    />

                    {/* Vignette overlay for depth */}
                    <div
                        className="absolute inset-0 pointer-events-none"
                        style={{
                            background:
                                "radial-gradient(ellipse at center, transparent 40%, #0A0402 100%)",
                        }}
                    />

                    {/* Text Beats */}
                    {TEXT_BEATS.map((beat, i) => (
                        <BeatOverlay
                            key={i}
                            beat={beat}
                            scrollYProgress={scrollYProgress}
                        />
                    ))}

                    {/* Scroll Indicator */}
                    <ScrollIndicator scrollYProgress={scrollYProgress} />
                </div>
            </div>
        </>
    );
}
