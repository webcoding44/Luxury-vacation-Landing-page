import { pics } from "../lib/pics";
import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { MapPin, Mountain, Waves, Flame, Bath, Star, Users, Search, ChevronDown, TrendingUp } from "lucide-react";
import { gsap, scrollToId } from "../lib/gsap";
import { Button, Magnetic, SplitWords } from "./ui";
import type { PropertySearch } from "../lib/propertySearch";

const chips = [
  { icon: Mountain, label: "Mountain" },
  { icon: Waves, label: "Lake View" },
  { icon: Flame, label: "Fireplace" },
  { icon: Bath, label: "Hot Tub" },
];

export default function Hero({
  ready,
  search,
  onSearchChange,
  onSearch,
}: {
  ready: boolean;
  search: PropertySearch;
  onSearchChange: (search: PropertySearch) => void;
  onSearch: () => void;
}) {
  const root = useRef<HTMLElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const price = useRef<HTMLSpanElement>(null);
  const rating = useRef<HTMLSpanElement>(null);

  const embers = useMemo(
    () =>
      Array.from({ length: 28 }, () => ({
        left: Math.random() * 100,
        top: 45 + Math.random() * 50,
        size: 2 + Math.random() * 3,
      })),
    []
  );

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(".h-word", { yPercent: 125, rotate: 5 });
      gsap.set(".h-fade", { y: 34, opacity: 0 });
      gsap.set(".h-chip", { y: 24, opacity: 0, scale: 0.85 });
      gsap.set(".h-img", { scale: 1.4 });
      gsap.set(".h-star", { scale: 0, rotate: -90 });
      gsap.set(".h-bar", { y: 80, opacity: 0 });
      gsap.set(".h-card", { x: 80, opacity: 0 });
      gsap.set(".h-overlay", { opacity: 1 });

      const p = { v: 0 };
      const r = { v: 0 };
      const t = gsap.timeline({ paused: true, defaults: { ease: "power4.out" } });
      t.to(".h-overlay", { opacity: 0, duration: 1.6, ease: "power2.out" }, 0)
        .to(".h-img", { scale: 1.02, duration: 2.8, ease: "power3.out" }, 0)
        .to(".h-fade.pin", { y: 0, opacity: 1, duration: 1 }, 0.35)
        .to(".h-word", { yPercent: 0, rotate: 0, duration: 1.4, stagger: 0.1 }, 0.5)
        .to(".h-fade.para", { y: 0, opacity: 1, duration: 1 }, 1.0)
        .to(".h-chip", { y: 0, opacity: 1, scale: 1, duration: 0.8, stagger: 0.09, ease: "back.out(1.7)" }, 1.15)
        .to(".h-fade.cta", { y: 0, opacity: 1, duration: 1, stagger: 0.12 }, 1.4)
        .to(".h-star", { scale: 1, rotate: 0, duration: 0.6, stagger: 0.08, ease: "back.out(3)" }, 1.7)
        .to(".h-fade.rate", { y: 0, opacity: 1, duration: 0.8 }, 1.7)
        .to(".h-card", { x: 0, opacity: 1, duration: 1.2, stagger: 0.15 }, 1.6)
        .to(".h-bar", { y: 0, opacity: 1, duration: 1.1 }, 1.8)
        .to(p, { v: 189, duration: 2, ease: "power2.out", onUpdate: () => price.current && (price.current.textContent = `$${Math.round(p.v)}`) }, 1.5)
        .to(r, { v: 4.9, duration: 2, ease: "power2.out", onUpdate: () => rating.current && (rating.current.textContent = r.v.toFixed(1)) }, 1.7);
      tl.current = t;

      // ambient: embers floating up
      gsap.utils.toArray<HTMLElement>(".ember").forEach((el) => {
        const dur = gsap.utils.random(4, 9);
        gsap
          .timeline({ repeat: -1, delay: gsap.utils.random(0, 6) })
          .fromTo(
            el,
            { y: 0, x: 0 },
            { y: -gsap.utils.random(160, 420), x: gsap.utils.random(-60, 60), duration: dur, ease: "sine.inOut" },
            0
          )
          .fromTo(el, { opacity: 0 }, { opacity: gsap.utils.random(0.5, 1), duration: dur * 0.3, ease: "none" }, 0)
          .to(el, { opacity: 0, duration: dur * 0.7, ease: "none" }, dur * 0.3);
      });

      gsap.to(".h-float", { y: -12, duration: 3, repeat: -1, yoyo: true, ease: "sine.inOut", stagger: 0.6 });
      gsap.to(".h-scroll-dot", { y: 14, opacity: 0, duration: 1.4, repeat: -1, ease: "power2.inOut" });

      // scroll parallax
      gsap.to(".h-bg", {
        yPercent: 8,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to(".h-content", {
        y: -90,
        opacity: 0.1,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "20% top", end: "bottom top", scrub: true },
      });

      // mouse parallax on background
      const xTo = gsap.quickTo(".h-img", "x", { duration: 1.6, ease: "power3" });
      const yTo = gsap.quickTo(".h-img", "y", { duration: 1.6, ease: "power3" });
      const onMove = (e: MouseEvent) => {
        xTo((e.clientX / window.innerWidth - 0.5) * -26);
        yTo((e.clientY / window.innerHeight - 0.5) * -16);
      };
      window.addEventListener("mousemove", onMove);
      return () => window.removeEventListener("mousemove", onMove);
    }, root);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (ready) tl.current?.play();
  }, [ready]);

  return (
    <section id="home" ref={root} className="relative flex min-h-screen items-center overflow-hidden">
      <div className="h-bg absolute inset-x-0 -top-[10%] h-[120%]">
        <img src={pics.hero} alt="Luxury lakeside cabin at dusk" className="h-img h-full w-full object-cover" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/45 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/60" />
      <div className="h-overlay pointer-events-none absolute inset-0 bg-ink" />

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {embers.map((e, i) => (
          <span
            key={i}
            className="ember absolute rounded-full bg-gold opacity-0 shadow-[0_0_12px_3px_rgba(240,185,90,0.7)]"
            style={{ left: `${e.left}%`, top: `${e.top}%`, width: e.size, height: e.size }}
          />
        ))}
      </div>

      <div className="h-content relative mx-auto w-full max-w-[1500px] px-5 pb-44 pt-36 md:px-10">
        <div className="h-fade pin mb-7 flex items-center gap-2 text-sm text-white/90">
          <MapPin size={16} className="text-gold" fill="#f0b95a" fillOpacity={0.25} />
          Pacific Northwest, USA
        </div>

        <h1 className="font-display text-[clamp(2.8rem,7.2vw,6.4rem)] font-medium leading-[1.04] text-white">
          <span className="block">
            <SplitWords text="Luxury Living" className="h-word" />
          </span>
          <span className="block">
            <SplitWords text="in" className="h-word" />
            <SplitWords text="Perfect Places" className="h-word text-gold-gradient" />
          </span>
        </h1>

        <p className="h-fade para mt-7 max-w-md text-base leading-relaxed text-white/80 md:text-lg">
          Discover breathtaking rentals and exceptional property management services across the most beautiful destinations.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          {chips.map(({ icon: Icon, label }) => (
            <span key={label} className="h-chip glass inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-xs font-medium text-white">
              <Icon size={15} className="text-gold" /> {label}
            </span>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
          <div className="h-fade cta">
            <Magnetic>
              <Button onClick={() => scrollToId("#properties")}>Explore Properties</Button>
            </Magnetic>
          </div>
          <div className="h-fade cta text-sm text-white/85">
            Starting from <span ref={price} className="ml-1 font-display text-3xl font-semibold text-gold">$189</span> <span className="text-white/70">/ night</span>
          </div>
        </div>

        <div className="h-fade rate mt-9 flex items-center gap-3 text-sm text-white/80">
          <span className="flex gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={15} className="h-star fill-gold text-gold" />
            ))}
          </span>
          <span ref={rating} className="font-semibold text-white">4.9</span>
          <span className="h-4 w-px bg-white/30" />
          <span className="text-white/60">(1250+ Reviews)</span>
        </div>
      </div>

      {/* floating cards */}
      <div className="absolute right-10 top-[26%] hidden w-64 xl:block">
        <div className="h-card h-float glass rounded-2xl p-4">
          <div className="flex items-center gap-3">
            <img src={pics.living} alt="" className="h-14 w-14 rounded-xl object-cover" />
            <div>
              <div className="text-sm font-semibold text-white">Lakeview Lodge</div>
              <div className="mt-0.5 flex items-center gap-1 text-xs text-white/60">
                <Star size={11} className="fill-gold text-gold" /> 4.98 · Lake Chelan
              </div>
            </div>
          </div>
          <div className="mt-3 flex items-center justify-between text-xs">
            <span className="text-white/60">Tonight from</span>
            <span className="font-display text-lg text-gold">$289</span>
          </div>
        </div>
      </div>
      <div className="absolute right-24 top-[50%] hidden w-56 xl:block">
        <div className="h-card h-float glass rounded-2xl p-4">
          <div className="flex items-center gap-3">
            <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-gold/15 text-gold">
              <span className="absolute inset-0 rounded-full border border-gold" style={{ animation: "pulse-ring 2.2s infinite" }} />
              <TrendingUp size={18} />
            </span>
            <div>
              <div className="font-display text-xl text-white">98%</div>
              <div className="text-xs text-white/60">Average occupancy</div>
            </div>
          </div>
        </div>
      </div>

      {/* booking bar */}
      <div className="h-bar absolute inset-x-0 bottom-5 z-10 mx-auto w-[min(1100px,92%)] md:bottom-8">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSearch();
            scrollToId("#properties");
          }}
          className="glass grid grid-cols-2 items-center gap-2 rounded-2xl p-3 md:grid-cols-4"
        >
          <label className="col-span-2 flex min-w-0 items-center gap-3 border-b border-white/10 px-3 py-2 md:col-span-1 md:border-b-0 md:border-r md:px-5">
            <MapPin size={18} className="shrink-0 text-gold" />
            <span className="min-w-0 flex-1">
              <span className="block text-[10px] uppercase tracking-[0.18em] text-white/50">Destination</span>
              <select
                name="destination"
                value={search.destination}
                onChange={(e) => onSearchChange({ ...search, destination: e.currentTarget.value })}
                className="w-full cursor-pointer appearance-none bg-transparent text-sm font-medium text-white outline-none"
              >
                <option value="anywhere" className="bg-navy">Anywhere</option>
                <option value="Lake Chelan" className="bg-navy">Lake Chelan</option>
                <option value="Mt. Hood" className="bg-navy">Mt. Hood</option>
                <option value="Whitefish" className="bg-navy">Whitefish</option>
                <option value="Sun Valley" className="bg-navy">Sun Valley</option>
                <option value="Lake Tahoe" className="bg-navy">Lake Tahoe</option>
                <option value="Leavenworth" className="bg-navy">Leavenworth</option>
              </select>
            </span>
          </label>
          <label className="flex min-w-0 items-center gap-3 px-3 py-2 md:border-r md:border-white/10 md:px-5">
            <Users size={18} className="shrink-0 text-gold" />
            <span className="min-w-0 flex-1">
              <span className="block text-[10px] uppercase tracking-[0.18em] text-white/50">Guests</span>
              <select
                name="guests"
                value={search.guests}
                onChange={(e) => onSearchChange({ ...search, guests: Number(e.currentTarget.value) })}
                className="w-full cursor-pointer appearance-none bg-transparent text-sm font-medium text-white outline-none"
              >
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((count) => (
                  <option key={count} value={count} className="bg-navy">{count} {count === 1 ? "guest" : "guests"}</option>
                ))}
              </select>
            </span>
          </label>
          <Button type="submit" arrow={false} className="col-span-2 h-full w-full md:col-span-2">
            <Search size={16} /> Search
          </Button>
        </form>
      </div>

      <button onClick={() => scrollToId("#about")} aria-label="Scroll" className="absolute bottom-3 left-1/2 hidden -translate-x-1/2 text-white/60 md:block">
        <ChevronDown size={18} className="h-scroll-dot" />
      </button>
    </section>
  );
}
