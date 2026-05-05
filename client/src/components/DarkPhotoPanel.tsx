/**
 * DARK PHOTO PANEL COMPONENT
 * Full-bleed dark section with background photo, data overlays, and clock
 * Design Philosophy: High contrast, editorial data visualization
 */

import { useEffect, useState } from "react";
import { SITE_CONFIG } from "@/lib/content";

interface DarkPhotoPanelProps {
  photoSrc: string;
  label: string;
  verticalText: string;
  dataBlock: string;
  year: string;
  code: string;
  captions: string[];
  time: string;
}

export default function DarkPhotoPanel({
  photoSrc,
  label,
  verticalText,
  dataBlock,
  year,
  code,
  captions,
  time,
}: DarkPhotoPanelProps) {
  const [currentTime, setCurrentTime] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date().toLocaleTimeString());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      className="relative w-full overflow-hidden full-bleed-section"
      style={{
        minHeight: "42vh",
        backgroundColor: "#080808",
      }}
    >
      {/* Background Photo */}
      <img
        src={photoSrc}
        alt="Dark panel background"
        className="absolute inset-0 w-full h-full object-cover"
        style={{
          filter: "grayscale(100%) contrast(1.3) brightness(0.6)",
          mixBlendMode: "luminosity",
        }}
      />

      {/* Grain Overlay */}
      <div className="grain-overlay" />

      {/* Left Edge: Vertical Text */}
      <div className="vertical-text absolute left-3 top-7" style={{ fontSize: "10px" }}>
        {verticalText}
      </div>

      {/* Top-Left: Data Block */}
      <div
        className="absolute top-5 left-10 text-white"
        style={{
          fontFamily: "'Courier New', monospace",
          fontSize: "11px",
          lineHeight: "1.6",
          letterSpacing: "0.05em",
        }}
      >
        {dataBlock.split(" / ").map((item, idx) => (
          <div key={idx}>{item}</div>
        ))}
      </div>

      {/* Top-Right: Year and Code */}
      <div className="absolute top-6 right-4 text-white text-right">
        <div style={{ fontSize: "24px", fontWeight: "bold", fontFamily: "'Space Grotesk', sans-serif" }}>
          {year}
        </div>
        <div style={{ fontSize: "20px", fontWeight: "bold", fontFamily: "'Space Grotesk', sans-serif" }}>
          {code}
        </div>
      </div>

      {/* Center Bottom: Label and Captions */}
      <div className="absolute bottom-20 left-6 flex flex-col gap-4">
        <div className="sub-head">{label}</div>
        <div className="flex gap-5">
          {captions.map((caption, idx) => (
            <div key={idx} className="caption">
              {caption}
            </div>
          ))}
        </div>
      </div>

      {/* Bottom-Right: Clock */}
      <div className="absolute bottom-5 right-4">
        <div
          className="clock animate-flash"
          style={{
            display: "inline-block",
          }}
        >
          {currentTime}
        </div>
        <div
          className="text-white mt-1"
          style={{
            fontFamily: "'Courier New', monospace",
            fontSize: "9px",
            color: SITE_CONFIG.colors.primary,
          }}
        >
          {time}
        </div>
      </div>

      {/* Accent Yellow Dot */}
      <div className="accent-dot animate-pulse-dot" style={{ bottom: "100px", left: "50px", animationDelay: "0.3s" }} />
    </section>
  );
}
