"use client";

import dynamic from "next/dynamic";
import LanguageProvider, { useLang } from "./LanguageProvider";
import Header from "./Header";
import Hero, { Facts } from "./Hero";
import Ticker from "./Ticker";
import MenuSection from "./MenuSection";
import Story from "./Story";
import Reviews from "./Reviews";
import Gallery from "./Gallery";
import Visit from "./Visit";
import OrderSection from "./OrderSection";
import Footer from "./Footer";
import MobileBar from "./MobileBar";
import AiConcierge from "./AiConcierge";
import { Preloader, MotionStyles, ThaliBuilder } from "./BhandaraLanding";
import SunDaypartScroll from "./SunDaypartScroll";

const ThreeParallaxBackground = dynamic(
  () => import("./ThreeParallaxBackground"),
  { ssr: false }
);

function Chrome() {
  const { t } = useLang();

  return (
    <>
      <ThreeParallaxBackground />
      <MotionStyles />
      <Preloader />
      <a className="skip-link" href="#main">
        {t.skipLink}
      </a>
      <div className="grain" aria-hidden="true" />
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Facts />
        <Ticker />
        <ThaliBuilder />
        <MenuSection />
        <section className="section" style={{ paddingBottom: 0 }}>
          <div className="shell">
            <SunDaypartScroll />
          </div>
        </section>
        <Story />
        <Reviews />
        <Gallery />
        <Visit />
        <OrderSection />
      </main>
      <Footer />
      <MobileBar />
      <AiConcierge />
    </>
  );
}

export default function Site() {
  return (
    <LanguageProvider>
      <Chrome />
    </LanguageProvider>
  );
}
