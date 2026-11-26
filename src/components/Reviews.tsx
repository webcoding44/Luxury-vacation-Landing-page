import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Quote, Star, ChevronLeft, ChevronRight } from "lucide-react";
import { gsap } from "../lib/gsap";
import { Eyebrow } from "./ui";

const reviews = [
  { q: "We've stayed at dozens of rentals, but nothing compares. Waking up to mist over the lake with the fire still glowing — pure magic.", n: "Sarah & Tom Whitfield", r: "Stayed at Lakeview Lodge", i: "SW" },
  { q: "As an owner, Northview doubled my bookings in the first season. The reporting is crystal clear and I never worry about a thing.", n: "Michael Alvarez", r: "Property Owner, Mt. Hood", i: "MA" },
  { q: "Our family reunion of 12 was effortless. Spotless home, thoughtful touches, and support that replied in minutes.", n: "Priya Raman", r: "Stayed at Aspen Hollow", i: "PR" },
];

export default function Reviews() {
  const root = useRef<HTMLElement>(null);
  const [idx, setIdx] = useState(0);
  const first = useRef(true);
  const timer = useRef<number | null>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap
        .timeline({ scrollTrigger: { trigger: root.current, start: "top 70%" }, defaults: { ease: "power4.out" } })
        .from(".eyebrow-line", { scaleX: 0, duration: 1 })
        .from(".eyebrow-text", { opacity: 0, x: -20, duration: 0.8 }, 0.1)
        .from(".rv-box", { opacity: 0, y: 60, duration: 1.2 }, 0.2)
        .from(".rv-quote-ico", { scale: 0, rotate: -90, duration: 1, ease: "back.out(2)" }, 0.5);
    }, root);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    gsap.fromTo(".rv-text", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.9, ease: "power4.out", stagger: 0.1 });
  }, [idx]);

  const go = useCallback((dir: number) => {
    setIdx((i) => (i + dir + reviews.length) % reviews.length);
  }, []);

  useEffect(() => {
    timer.current = window.setInterval(() => go(1), 7000);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [go, idx]);

  const r = reviews[idx];
  return (
    <section id="reviews" ref={root} className="relative overflow-hidden bg-navy py-24 md:py-32">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/[0.07] blur-[140px]" />
      <div className="relative mx-auto max-w-4xl px-5 text-center md:px-10">
        <Eyebrow className="justify-center">Guest & owner stories</Eyebrow>
        <div className="rv-box mt-10">
          <Quote className="rv-quote-ico mx-auto text-gold" size={48} strokeWidth={1.2} />
          <div className="mt-6 flex justify-center gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={16} className="rv-text fill-gold text-gold" />
            ))}
          </div>
          <blockquote className="rv-text mt-8 min-h-[190px] font-display text-2xl leading-relaxed text-white md:min-h-[170px] md:text-4xl">“{r.q}”</blockquote>
          <div className="rv-text mt-6 flex items-center justify-center gap-4">
            <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/50 bg-gold/10 font-semibold text-gold">{r.i}</span>
            <div className="text-left">
              <div className="text-sm font-semibold text-white">{r.n}</div>
              <div className="text-xs text-white/50">{r.r}</div>
            </div>
          </div>
          <div className="mt-10 flex items-center justify-center gap-4">
            <button onClick={() => go(-1)} aria-label="Previous" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-gold hover:bg-gold hover:text-ink">
              <ChevronLeft size={18} />
            </button>
            <div className="flex gap-2">
              {reviews.map((_, i) => (
                <button key={i} onClick={() => setIdx(i)} aria-label={`Review ${i + 1}`} className={`h-1.5 rounded-full transition-all duration-500 ${i === idx ? "w-8 bg-gold" : "w-1.5 bg-white/25"}`} />
              ))}
            </div>
            <button onClick={() => go(1)} aria-label="Next" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-gold hover:bg-gold hover:text-ink">
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
