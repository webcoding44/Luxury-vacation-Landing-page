import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Heart, Menu, X, ArrowUpRight } from "lucide-react";
import { gsap, ScrollTrigger, scrollToId } from "../lib/gsap";
import { Logo, Magnetic } from "./ui";

const links = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Properties", href: "#properties" },
  { label: "Services", href: "#services" },
  { label: "Owners", href: "#owners" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar({ ready }: { ready: boolean }) {
  const bar = useRef<HTMLElement>(null);
  const overlay = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#home");
  const [liked, setLiked] = useState(false);

  useLayoutEffect(() => {
    gsap.set(bar.current, { yPercent: -120, opacity: 0 });
  }, []);

  useEffect(() => {
    if (ready) gsap.to(bar.current, { yPercent: 0, opacity: 1, duration: 1.2, ease: "power4.out", delay: 0.2 });
  }, [ready]);

  // hide on scroll down, show on scroll up + solid background + active link
  useEffect(() => {
    const st = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        if (!ready || open) return;
        const y = self.scroll();
        gsap.to(bar.current, { yPercent: self.direction === 1 && y > 200 ? -120 : 0, duration: 0.5, ease: "power3.out", overwrite: "auto" });
        bar.current?.classList.toggle("nav-solid", y > 60);
      },
    });
    const triggers = links.map((l) =>
      ScrollTrigger.create({
        trigger: l.href,
        start: "top 50%",
        end: "bottom 50%",
        onToggle: (s) => s.isActive && setActive(l.href),
      })
    );
    return () => {
      st.kill();
      triggers.forEach((t) => t.kill());
    };
  }, [ready, open]);

  // fullscreen menu
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(overlay.current, { clipPath: "circle(0% at calc(100% - 52px) 52px)", pointerEvents: "none" });
      tl.current = gsap
        .timeline({ paused: true })
        .set(overlay.current, { pointerEvents: "auto" })
        .to(overlay.current, { clipPath: "circle(150% at calc(100% - 52px) 52px)", duration: 1, ease: "power4.inOut" })
        .from(".m-link", { yPercent: 120, rotate: 4, duration: 0.8, ease: "power4.out", stagger: 0.06 }, 0.35)
        .from(".m-fade", { opacity: 0, y: 20, duration: 0.6, stagger: 0.08 }, 0.7);
    }, overlay);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (open) tl.current?.timeScale(1).play();
    else tl.current?.timeScale(1.6).reverse();
  }, [open]);

  const go = (href: string) => {
    setOpen(false);
    setTimeout(() => scrollToId(href), open ? 700 : 0);
  };

  return (
    <>
      <header ref={bar} className="nav fixed inset-x-0 top-0 z-[90] transition-colors duration-500 [&.nav-solid]:bg-ink/70 [&.nav-solid]:backdrop-blur-xl [&.nav-solid]:shadow-[0_1px_0_rgba(240,185,90,0.15)]">
        <div className="mx-auto flex max-w-[1500px] items-center justify-between px-5 py-4 md:px-10">
          <Logo />
          <nav className="hidden items-center gap-9 lg:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={(e) => {
                  e.preventDefault();
                  go(l.href);
                }}
                className={`group relative py-2 text-[13px] font-medium transition-colors ${active === l.href ? "text-white" : "text-white/75 hover:text-white"}`}
              >
                {l.label}
                <span className={`absolute -bottom-0.5 left-1/2 h-[2px] -translate-x-1/2 rounded bg-gold transition-all duration-500 ${active === l.href ? "w-5" : "w-0 group-hover:w-3"}`} />
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <Magnetic strength={0.4}>
              <button
                aria-label="Favorites"
                onClick={() => {
                  setLiked((v) => !v);
                  gsap.fromTo(".heart-ico", { scale: 0.4 }, { scale: 1, duration: 0.7, ease: "elastic.out(1,0.4)" });
                }}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-white/40 bg-white/5 text-white backdrop-blur transition-colors hover:border-gold"
              >
                <Heart size={18} className={`heart-ico transition-colors ${liked ? "fill-gold text-gold" : ""}`} />
              </button>
            </Magnetic>
            <Magnetic strength={0.4}>
              <button
                aria-label="Menu"
                onClick={() => setOpen((v) => !v)}
                className="relative z-[110] flex h-12 w-12 items-center justify-center rounded-full border border-white/40 bg-white/5 text-white backdrop-blur transition-colors hover:border-gold"
              >
                {open ? <X size={18} /> : <Menu size={18} />}
              </button>
            </Magnetic>
          </div>
        </div>
      </header>

      <div ref={overlay} className="fixed inset-0 z-[100] flex flex-col justify-center overflow-hidden bg-[#06101f] px-8 md:px-24">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[600px] w-[600px] rounded-full bg-gold/10 blur-[140px]" />
        <ul className="relative space-y-1 md:space-y-2">
          {links.map((l, i) => (
            <li key={l.href} className="overflow-hidden">
              <a
                href={l.href}
                onClick={(e) => {
                  e.preventDefault();
                  go(l.href);
                }}
                className="m-link group flex items-baseline gap-5 font-display text-4xl text-white transition-colors hover:text-gold md:text-6xl"
              >
                <span className="font-sans text-xs tracking-widest text-gold/70">0{i + 1}</span>
                {l.label}
                <ArrowUpRight className="opacity-0 transition-all duration-300 group-hover:translate-x-2 group-hover:opacity-100" size={30} />
              </a>
            </li>
          ))}
        </ul>
        <div className="m-fade relative mt-12 flex flex-wrap gap-x-10 gap-y-2 text-sm text-white/60">
          <span>hello@northview.com</span>
          <span>+1 (503) 555-0189</span>
          <span>Pacific Northwest, USA</span>
        </div>
      </div>
    </>
  );
}
