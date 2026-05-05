/**
 * NAVBAR COMPONENT
 * Swiss brutalist navigation bar with logo, copyright, and decorative icons
 */

import { SITE_CONFIG } from "@/lib/content";

export default function Navbar() {
  return (
    <nav
      className="h-10 bg-black flex items-center justify-between px-4 border-b border-gray-700"
      style={{ borderBottomColor: "#333333" }}
    >
      {/* Left: Logo */}
      <div className="text-white font-bold text-sm" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
        {SITE_CONFIG.nav.logo}
      </div>

      {/* Center: Copyright */}
      <div
        className="text-white text-xs"
        style={{
          fontFamily: "'Space Grotesk', sans-serif",
          fontSize: "9px",
          letterSpacing: "0.05em",
        }}
      >
        {SITE_CONFIG.nav.copyright}
      </div>

      {/* Right: Icons */}
      <div className="flex gap-2">
        {/* Circle SVG */}
        <svg width="8" height="8" viewBox="0 0 8 8" className="stroke-white" strokeWidth="1" fill="none">
          <circle cx="4" cy="4" r="3.5" />
        </svg>
        {/* Square SVG */}
        <svg width="8" height="8" viewBox="0 0 8 8" className="stroke-white" strokeWidth="1" fill="none">
          <rect x="0.5" y="0.5" width="7" height="7" />
        </svg>
      </div>
    </nav>
  );
}
