import HeroCanvas from "@/components/HeroCanvas";
import {
  VideoSection,
  ProductDetails,
  Testimonials,
  CallToAction,
  Footer,
} from "@/components/Sections";

export default function Home() {
  return (
    <main className="min-h-screen" style={{ background: "#0A0402" }}>
      {/* ── Section 1: Scroll-Linked Hero Canvas ────────── */}
      <HeroCanvas />

      {/* ── Section 2: Cinematic Video ──────────────────── */}
      <VideoSection />

      {/* ── Section 3: Product Details (Glowing Bento Grid) */}
      <ProductDetails />

      {/* ── Section 4: Testimonials ─────────────────────── */}
      <Testimonials />

      {/* ── Section 5: Call to Action ───────────────────── */}
      <CallToAction />

      {/* ── Section 6: Footer ──────────────────────────── */}
      <Footer />
    </main>
  );
}
