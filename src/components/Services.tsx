import { useLayoutEffect, useRef } from "react";
import { Megaphone, Camera, ConciergeBell, Wrench, Sparkles, BarChart3 } from "lucide-react";
import { gsap, ScrollTrigger, spotlightMove } from "../lib/gsap";
import { Eyebrow, SplitWords } from "./ui";

const services = [
  { icon: Megaphone, title: "Property Marketing", text: "Multi-channel listings, dynamic pricing and professional storytelling that fills your calendar." },
  { icon: Camera, title: "Photography & Staging", text: "Cinematic photography and design-led staging that makes every property unforgettable." },
  { icon: ConciergeBell, title: "Guest Services", text: "Five-star communication, seamless check-ins and concierge experiences guests rave about." },
  { icon: Wrench, title: "Maintenance", text: "Proactive inspections and a trusted network of local pros keep your home flawless." },
  { icon: Sparkles, title: "Cleaning & Care", text: "Hotel-grade turnovers, linen programs and quality checks after every single stay." },
  { icon: BarChart3, title: "Owner Reporting", text: "Transparent monthly statements and live dashboards so you always know your returns." },
];

const stats = [
  { n: 1250, suffix: "+", label: "Verified guest reviews" },
  { n: 98, suffix: "%", label: "Average occupancy" },
  { n: 320, suffix: "+", label: "Properties managed" },
  { n: 24, suffix: "/7", label: "Dedicated support" },
];

export default function Services() {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap
        .timeline({ scrollTrigger: { trigger: ".sv-head", start: "top 75%" }, defaults: { ease: "power4.out" } })
        .from(".eyebrow-line", { scaleX: 0, duration: 1 })
        .from(".eyebrow-text", { opacity: 0, x: -20, duration: 0.8 }, 0.1)
        .from(".sv-word", { yPercent: 120, rotate: 4, duration: 1.1, stagger: 0.08 }, 0.15);

      ScrollTrigger.batch(".sv-card", {
        start: "top 88%",
        onEnter: (els) => gsap.fromTo(els, { y: 70, opacity: 0, rotateX: -12 }, { y: 0, opacity: 1, rotateX: 0, duration: 1.1, stagger: 0.12, ease: "power4.out" }),
      });
      gsap.set(".sv-card", { opacity: 0 });

      // stats counters
      gsap.utils.toArray<HTMLElement>(".st-num").forEach((el) => {
        const target = Number(el.dataset.n);
        const o = { v: 0 };
        gsap.to(o, {
          v: target,
          duration: 2.4,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 90%" },
          onUpdate: () => (el.textContent = Math.round(o.v).toLocaleString()),
        });
      });
      gsap.from(".st-item", { opacity: 0, y: 40, duration: 1, stagger: 0.12, ease: "power3.out", scrollTrigger: { trigger: ".st-grid", start: "top 85%" } });
      gsap.from(".st-line", { scaleX: 0, duration: 1.6, ease: "power3.inOut", scrollTrigger: { trigger: ".st-grid", start: "top 85%" } });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="services" ref={root} className="relative overflow-hidden bg-[#071324] py-24 md:py-32">
      <div className="pointer-events-none absolute right-0 top-0 h-[500px] w-[500px] rounded-full bg-gold/[0.07] blur-[150px]" />
      <div className="relative mx-auto max-w-[1500px] px-5 md:px-10">
        <div className="sv-head flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <Eyebrow>What we do</Eyebrow>
            <h2 className="mt-6 font-display text-4xl leading-[1.12] text-white md:text-6xl">
              <span className="block"><SplitWords text="Full-Service Care," className="sv-word" /></span>
              <span className="block"><SplitWords text="Crafted for Owners" className="sv-word" /></span>
            </h2>
          </div>
          <p className="max-w-sm text-white/60">A complete hospitality team behind every property — from the first listing photo to the final guest review.</p>
        </div>

        <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3" style={{ perspective: 1000 }}>
          {services.map(({ icon: Icon, title, text }, i) => (
            <article
              key={title}
              onMouseMove={spotlightMove}
              data-hover
              className="sv-card spotlight group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-navy-2 to-navy p-8 transition-colors duration-500 hover:border-gold/40"
            >
              <span className="absolute right-6 top-4 font-display text-6xl text-white/[0.04] transition-colors duration-500 group-hover:text-gold/20">0{i + 1}</span>
              <span className="relative flex h-14 w-14 items-center justify-center rounded-xl border border-gold/30 bg-gold/5 text-gold transition-all duration-500 group-hover:-translate-y-1 group-hover:bg-gold group-hover:text-ink">
                <Icon size={24} strokeWidth={1.5} />
              </span>
              <h3 className="relative mt-7 font-display text-2xl text-white">{title}</h3>
              <p className="relative mt-3 text-sm leading-relaxed text-white/60">{text}</p>
              <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-gold transition-all duration-700 group-hover:w-full" />
            </article>
          ))}
        </div>

        <div className="st-grid relative mt-24">
          <div className="st-line absolute left-0 right-0 top-0 h-px origin-left bg-gradient-to-r from-gold/60 via-gold/20 to-transparent" />
          <div className="grid grid-cols-2 gap-y-10 pt-12 lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="st-item border-l border-white/10 pl-6">
                <div className="font-display text-5xl text-white md:text-6xl">
                  <span className="st-num" data-n={s.n}>0</span>
                  <span className="text-gold">{s.suffix}</span>
                </div>
                <div className="mt-2 text-sm text-white/55">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
