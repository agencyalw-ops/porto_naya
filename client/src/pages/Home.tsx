/**
 * HOME PAGE - WONOSOBO PHOTOGRAPHY LANDING
 * Premium single-scroll landing page with Swiss brutalist editorial design
 * All content managed via centralized config (lib/content.ts)
 * All CTAs point to https://alwgen.com
 */

import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import TickerBar from "@/components/TickerBar";
import DarkPhotoPanel from "@/components/DarkPhotoPanel";
import InfoGrid from "@/components/InfoGrid";
import Footer from "@/components/Footer";
import { SITE_CONFIG } from "@/lib/content";

export default function Home() {
  return (
    <div className="w-full min-h-screen" style={{ backgroundColor: "#ffffff" }}>
      {/* Navigation Bar */}
      <Navbar />

      {/* Hero Section 1 */}
      <HeroSection
        heroWord={SITE_CONFIG.sections.hero1.heroWord}
        badge={SITE_CONFIG.sections.hero1.badge}
        photoSrc={SITE_CONFIG.images.portrait}
        photoPosition="bottom-right"
        delay={0}
        triangles={true}
      />

      {/* Ticker Bar */}
      <TickerBar />

      {/* Dark Photo Panel */}
      <DarkPhotoPanel
        photoSrc={SITE_CONFIG.images.landscape}
        label={SITE_CONFIG.sections.darkPanel.label}
        verticalText={SITE_CONFIG.sections.darkPanel.verticalText}
        dataBlock={SITE_CONFIG.sections.darkPanel.dataBlock}
        year={SITE_CONFIG.sections.darkPanel.year}
        code={SITE_CONFIG.sections.darkPanel.code}
        captions={SITE_CONFIG.sections.darkPanel.captions}
        time={SITE_CONFIG.sections.darkPanel.time}
      />

      {/* Hero Section 2 */}
      <HeroSection
        heroWord={SITE_CONFIG.sections.hero2.heroWord}
        badge={SITE_CONFIG.sections.hero2.badge}
        photoSrc={SITE_CONFIG.images.abstract}
        photoPosition="bottom-left"
        delay={300}
        triangles={false}
      />

      {/* Info Grid */}
      <InfoGrid
        leftHeading={SITE_CONFIG.sections.infoGrid.left.heading}
        leftText={SITE_CONFIG.sections.infoGrid.left.text}
        rightHeading={SITE_CONFIG.sections.infoGrid.right.heading}
        rightText={SITE_CONFIG.sections.infoGrid.right.text}
      />

      {/* Hero Section 3 */}
      <HeroSection
        heroWord={SITE_CONFIG.sections.hero3.heroWord}
        badge={SITE_CONFIG.sections.hero3.badge}
        photoSrc={SITE_CONFIG.images.culture}
        photoPosition="bottom-right"
        delay={600}
        triangles={true}
      />

      {/* Footer */}
      <Footer />
    </div>
  );
}
