/**
 * HERO SECTION COMPONENT
 * Full-bleed blue section with animated hero word, badge, and photo inset
 * Design Philosophy: Swiss brutalist with bold typography and geometric elements
 */

import { useEffect, useRef } from "react";
import { SITE_CONFIG } from "@/lib/content";

interface HeroSectionProps {
  heroWord: string;
  badge: string;
  photoSrc?: string;
  photoPosition?: "bottom-right" | "bottom-left";
  delay?: number;
  triangles?: boolean;
}

export default function HeroSection({
  heroWord,
  badge,
  photoSrc,
  photoPosition = "bottom-right",
  delay = 0,
  triangles = false,
}: HeroSectionProps) {
  const wordRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (wordRef.current) {
        wordRef.current.classList.add("animate-slide-up");
      }
    }, delay);
    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <section
      className="relative w-full overflow-hidden full-bleed-section"
      style={{
        minHeight: "38vh",
        backgroundColor: SITE_CONFIG.colors.primary,
        padding: "24px 16px 16px",
      }}
    >
      {/* Badge */}
      <div className="absolute top-6 left-6 flex items-center gap-2">
        <svg width="28" height="28" viewBox="0 0 28 28" className="stroke-white" strokeWidth="1.5" fill="none">
          <circle cx="14" cy="14" r="13" />
        </svg>
        <span
          className="label-pill"
          style={{
            fontSize: "11px",
            color: "#ffffff",
          }}
        >
          {badge}
        </span>
      </div>

      {/* Hero Word */}
      <div
        ref={wordRef}
        className="hero-word opacity-0"
        style={{
          marginTop: "40px",
          marginLeft: "0",
        }}
      >
        {heroWord}
      </div>

      {/* Triangles (optional, top-right) */}
      {triangles && (
        <div className="absolute top-6 right-6 flex flex-col gap-1.5">
          {/* Large triangle */}
          <div
            style={{
              width: "40px",
              height: "40px",
              clipPath: "polygon(50% 0%, 100% 100%, 0% 100%)",
              backgroundColor: "#ffffff",
            }}
          />
          {/* Medium triangle */}
          <div
            style={{
              width: "30px",
              height: "30px",
              clipPath: "polygon(50% 0%, 100% 100%, 0% 100%)",
              backgroundColor: "#ffffff",
            }}
          />
          {/* Small triangle */}
          <div
            style={{
              width: "20px",
              height: "20px",
              clipPath: "polygon(50% 0%, 100% 100%, 0% 100%)",
              backgroundColor: "#ffffff",
            }}
          />
        </div>
      )}

      {/* Photo Inset */}
      {photoSrc && (
        <img
          src={photoSrc}
          alt="Photography"
          className={`photo-inset absolute ${photoPosition === "bottom-right" ? "bottom-6 right-6" : "bottom-6 left-6"}`}
        />
      )}

      {/* Accent Dots */}
      <div className="accent-dot animate-pulse-dot" style={{ bottom: "60px", left: "30px", animationDelay: "0s" }} />
      <div className="accent-dot animate-pulse-dot" style={{ bottom: "80px", right: "80px", animationDelay: "0.6s" }} />
      <div className="accent-dot animate-pulse-dot" style={{ top: "120px", right: "40px", animationDelay: "1.2s" }} />
    </section>
  );
}
