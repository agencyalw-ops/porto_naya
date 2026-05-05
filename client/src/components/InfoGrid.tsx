/**
 * INFO GRID COMPONENT
 * Two-column grid layout with headings and captions
 * Design Philosophy: Swiss grid system, editorial hierarchy
 */

import { SITE_CONFIG } from "@/lib/content";

interface InfoGridProps {
  leftHeading: string;
  leftText: string;
  rightHeading: string;
  rightText: string;
}

export default function InfoGrid({
  leftHeading,
  leftText,
  rightHeading,
  rightText,
}: InfoGridProps) {
  return (
    <section
      className="w-full full-bleed-section"
      style={{
        backgroundColor: "#111111",
        padding: "20px 16px",
        borderTopWidth: "1px",
        borderTopColor: "rgba(255, 255, 255, 0.15)",
      }}
    >
      <div
        className="grid gap-6"
        style={{
          gridTemplateColumns: "1fr 1fr",
        }}
      >
        {/* Left Cell */}
        <div>
          <div className="sub-head mb-3">{leftHeading}</div>
          <p className="caption" style={{ maxWidth: "100%" }}>
            {leftText}
          </p>
        </div>

        {/* Right Cell */}
        <div>
          <div className="sub-head mb-3">{rightHeading}</div>
          <p className="caption" style={{ maxWidth: "100%" }}>
            {rightText}
          </p>
        </div>
      </div>

      {/* Responsive: Single column on mobile */}
      <style>{`
        @media (max-width: 768px) {
          .info-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}
