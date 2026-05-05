/**
 * TICKER BAR COMPONENT
 * Animated marquee text bar with repeating content
 * Design Philosophy: Continuous motion, editorial rhythm
 */

import { SITE_CONFIG } from "@/lib/content";

export default function TickerBar() {
  return (
    <div
      className="h-9 bg-black overflow-hidden flex items-center border-y border-gray-700 full-bleed-section"
      style={{ borderTopColor: "#333333", borderBottomColor: "#333333" }}
    >
      <div
        className="animate-marquee whitespace-nowrap ticker-text"
        style={{
          display: "flex",
          gap: "20px",
        }}
      >
        {/* Repeat text 3 times for seamless loop */}
        {[0, 1, 2].map((i) => (
          <span key={i} className="ticker-text">
            {SITE_CONFIG.sections.ticker.text}
          </span>
        ))}
      </div>
    </div>
  );
}
