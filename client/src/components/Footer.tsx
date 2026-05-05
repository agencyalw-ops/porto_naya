/**
 * FOOTER COMPONENT
 * Premium footer with branding, CTA, and decorative elements
 * Design Philosophy: Editorial closure, brand reinforcement
 */

import { SITE_CONFIG } from "@/lib/content";

export default function Footer() {
  return (
    <footer
      className="w-full full-bleed-section"
      style={{
        backgroundColor: SITE_CONFIG.colors.dark,
        borderTopWidth: "1px",
        borderTopColor: SITE_CONFIG.colors.border,
        padding: "16px",
      }}
    >
      {/* Top Row: Heading, Pill, Icons */}
      <div
        className="flex items-center justify-between mb-4"
        style={{
          flexWrap: "wrap",
          gap: "12px",
        }}
      >
        <div className="sub-head" style={{ fontSize: "14px" }}>
          {SITE_CONFIG.sections.footer.heading}
        </div>

        <div className="label-pill" style={{ color: "#ffffff" }}>
          {SITE_CONFIG.sections.footer.worldwide}
        </div>

        {/* Icon Buttons */}
        <div className="flex gap-2">
          {[0, 1, 2, 3].map((i) => (
            <button
              key={i}
              onClick={() => window.open(SITE_CONFIG.sections.footer.cta.url, "_blank")}
              className="p-1 hover:opacity-70 transition-opacity"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" className="stroke-white" strokeWidth="1" fill="none">
                <circle cx="8" cy="8" r="7.5" />
              </svg>
            </button>
          ))}
        </div>
      </div>

      {/* Bottom Row: Barcode, Copyright, Badge */}
      <div
        className="flex items-center justify-between"
        style={{
          flexWrap: "wrap",
          gap: "12px",
        }}
      >
        {/* Barcode SVG */}
        <svg width="40" height="20" viewBox="0 0 40 20" className="stroke-white" strokeWidth="0.5" fill="none">
          <line x1="2" y1="2" x2="2" y2="18" />
          <line x1="6" y1="2" x2="6" y2="18" />
          <line x1="10" y1="2" x2="10" y2="18" />
          <line x1="14" y1="2" x2="14" y2="18" />
          <line x1="18" y1="2" x2="18" y2="18" />
          <line x1="22" y1="2" x2="22" y2="18" />
          <line x1="26" y1="2" x2="26" y2="18" />
          <line x1="30" y1="2" x2="30" y2="18" />
          <line x1="34" y1="2" x2="34" y2="18" />
          <line x1="38" y1="2" x2="38" y2="18" />
        </svg>

        {/* Copyright */}
        <p
          className="text-white text-xs"
          style={{
            fontSize: "9px",
            opacity: 0.5,
            fontFamily: "'Space Grotesk', sans-serif",
          }}
        >
          {SITE_CONFIG.sections.footer.copyright}
        </p>

        {/* Badge */}
        <div
          className="label-pill"
          style={{
            color: "#ffffff",
            fontSize: "9px",
            fontWeight: "bold",
          }}
        >
          {SITE_CONFIG.sections.footer.badge}
        </div>
      </div>

      {/* CTA Button */}
      <div className="mt-6">
        <a
          href={SITE_CONFIG.sections.footer.cta.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-6 py-3 border border-white text-white hover:bg-white hover:text-black transition-all duration-300"
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "11px",
            fontWeight: "700",
            letterSpacing: "0.05em",
            textTransform: "uppercase",
          }}
        >
          {SITE_CONFIG.sections.footer.cta.text}
        </a>
      </div>
    </footer>
  );
}
