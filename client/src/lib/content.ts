/**
 * CENTRALIZED CONTENT CONFIGURATION
 * All copy, headings, subtitles, button text, and URLs are managed here.
 * Update this file to change any content across the entire site.
 * All external links and CTAs point to https://alwgen.com
 */

export const SITE_CONFIG = {
  brand: {
    name: "WONOSOBO",
    tagline: "A NEW DESIGN MOVEMENT",
    year: "2024",
    location: "WONOSOBO, INDONESIA",
    description: "Premium photography capturing the essence of Indonesian landscapes and culture",
  },
  nav: {
    logo: "WKDSGN",
    copyright: "© A NEW DESIGN MOVEMENT 2024",
  },
  sections: {
    hero1: {
      badge: "DESIGN / MOVEMENT / CONCEPT",
      heroWord: "Move*",
      cta: {
        text: "EXPLORE",
        url: "https://alwgen.com",
      },
    },
    ticker: {
      text: "© CONCEPT • 24 © DESIGN MOVEMENT CONCEPT • 24 © DESIGN MOVEMENT CONCEPT • 24",
    },
    darkPanel: {
      label: "MDRN*",
      verticalText: "DESIGN MOVEMENT CONCEPT",
      dataBlock: "887-5870 / 9.5-23 / IN CODES",
      year: "2024",
      code: "85",
      captions: [
        "EDITORIAL PHOTOGRAPHY",
        "BRUTALIST AESTHETIC",
        "MOUNTAIN HERITAGE",
      ],
      time: "SATURDAY, AUGUST 12, 2024",
    },
    hero2: {
      badge: "DESIGN / MOVEMENT / CONCEPT",
      heroWord: "Design",
      cta: {
        text: "DISCOVER",
        url: "https://alwgen.com",
      },
    },
    infoGrid: {
      left: {
        heading: "DSGN*",
        text: "Rethinking visual narratives through the lens of Swiss brutalism and editorial photography. Each frame tells a story of landscape, culture, and human connection.",
      },
      right: {
        heading: "RETHINKING*",
        text: "We believe photography is more than documentation—it is a movement. Our work challenges conventional perspectives and celebrates the raw beauty of Indonesia.",
      },
    },
    hero3: {
      badge: "DESIGN / MOVEMENT / CONCEPT",
      heroWord: "Concept",
      cta: {
        text: "CONNECT",
        url: "https://alwgen.com",
      },
    },
    footer: {
      heading: "VISUAL DSGN*",
      worldwide: "WORLDWIDE",
      copyright: "DESIGNED BY WONOSOBO PHOTOGRAPHY © 2024 WKDSGN STUDIO ALL RIGHTS RESERVED",
      badge: "DOLBY",
      cta: {
        text: "VISIT ALWGEN",
        url: "https://alwgen.com",
      },
    },
  },
  colors: {
    primary: "#1B3FE8", // Electric blue
    dark: "#0A0A0A", // Near black
    textLight: "#FFFFFF", // White
    accent: "#F5E100", // Yellow
    border: "#333333", // Dark gray
  },
  images: {
    portrait: "https://files.manuscdn.com/user_upload_by_module/session_file/310419663032607816/jTNEyyYlerPkeMBn.png",
    landscape: "https://files.manuscdn.com/user_upload_by_module/session_file/310419663032607816/WrTvwYYnypvYuDJa.png",
    abstract: "https://files.manuscdn.com/user_upload_by_module/session_file/310419663032607816/clcSiWSmKhaXEfeO.png",
    culture: "https://files.manuscdn.com/user_upload_by_module/session_file/310419663032607816/WpdrBNxfgZKUHZeP.png",
  },
  /**
   * RESPONSIVE IMAGE STYLES
   * Use these values to ensure images are perfectly sized across devices.
   */
  responsiveStyles: {
    imageContainer: "w-full overflow-hidden flex items-center justify-center",
    // Desktop: Fixed height or percentage, Mobile: Aspect ratio based
    imgClass: "w-full h-auto max-w-full object-cover lg:max-h-[80vh] md:max-h-[60vh] sm:max-h-[50vh]",
  }
};

export const EXTERNAL_LINKS = {
  primary: "https://alwgen.com",
  instagram: "https://alwgen.com",
  portfolio: "https://alwgen.com",
  contact: "https://alwgen.com",
};
