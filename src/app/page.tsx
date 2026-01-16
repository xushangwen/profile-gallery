"use client";

import { Desktop } from "@/components/desktop/Desktop";
import { WindowFrame } from "@/components/window/WindowFrame";
import { PortfolioApp } from "@/components/apps/PortfolioApp";
import { AboutApp } from "@/components/apps/AboutApp";
import { ContactApp } from "@/components/apps/ContactApp";

export default function Home() {
  return (
    <Desktop>
      <WindowFrame id="portfolio">
        <PortfolioApp />
      </WindowFrame>

      <WindowFrame id="about">
        <AboutApp />
      </WindowFrame>

      <WindowFrame id="contact">
        <ContactApp />
      </WindowFrame>
    </Desktop>
  );
}
