import { useCallback, useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "./lib/gsap";
import type { PropertySearch } from "./lib/propertySearch";
import Preloader from "./components/Preloader";
import Cursor from "./components/Cursor";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import About from "./components/About";
import Properties from "./components/Properties";
import Services from "./components/Services";
import Getaway from "./components/Getaway";
import Owners from "./components/Owners";
import Reviews from "./components/Reviews";
import Footer from "./components/Footer";

export default function App() {
  const [ready, setReady] = useState(false);
  const [searchForm, setSearchForm] = useState<PropertySearch>({ destination: "anywhere", guests: 2 });
  const [propertySearch, setPropertySearch] = useState<PropertySearch | null>(null);
  const bar = useRef<HTMLDivElement>(null);
  const onReveal = useCallback(() => setReady(true), []);
  const clearSearch = () => {
    setSearchForm({ destination: "anywhere", guests: 2 });
    setPropertySearch(null);
  };

  useEffect(() => {
    gsap.set(bar.current, { scaleX: 0 });
    const st = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => gsap.to(bar.current, { scaleX: self.progress, duration: 0.2, ease: "none", overwrite: true }),
    });
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    return () => {
      st.kill();
      window.removeEventListener("load", refresh);
    };
  }, []);

  return (
    <div className="relative overflow-x-clip bg-ink">
      <Preloader onReveal={onReveal} />
      <Cursor />
      <div ref={bar} className="fixed inset-x-0 top-0 z-[95] h-[3px] origin-left bg-gradient-to-r from-gold-soft to-gold" />
      <Navbar ready={ready} />
      <main>
        <Hero ready={ready} search={searchForm} onSearchChange={setSearchForm} onSearch={() => setPropertySearch(searchForm)} />
        <Marquee />
        <About />
        <Properties search={propertySearch} onClearSearch={clearSearch} />
        <Services />
        <Getaway />
        <Owners />
        <Reviews />
      </main>
      <Footer />
    </div>
  );
}
