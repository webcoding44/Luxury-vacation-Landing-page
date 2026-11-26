import { useLayoutEffect, useRef } from "react";
import { gsap } from "../lib/gsap";
import { Eyebrow, SplitWords, Button } from "./ui";
import { scrollToId } from "../lib/gsap";

const steps = [
  { t: "Free Consultation", d: "We assess your property, goals and local market to build a custom revenue plan." },
  { t: "List & Launch", d: "Pro photography, staging and a high-converting listing go live across top platforms." },
  { t: "We Host & Care", d: "Bookings, guests, cleaning and maintenance — fully handled, around the clock." },
  { t: "You Get Paid", d: "Monthly payouts and transparent reports. Sit back and watch your returns grow." },
];

export default function Owners() {
  const root = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap
        .timeline({ scrollTrigger: { trigger: ".ow-head", start: "top 75%" }, defaults: { ease: "power4.out" } })
        .from(".eyebrow-line", { scaleX: 0, duration: 1 })
        .from(".eyebrow-text", { opacity: 0, x: -20, duration: 0.8 }, 0.1)
        .from(".ow-word", { yPercent: 120, rotate: 4, duration: 1.1, stagger: 0.08 }, 0.15);

      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        gsap.from(".ow-line", { scaleX: 0, ease: "none", scrollTrigger: { trigger: ".ow-steps", start: "top 70%", end: "bottom 60%", scrub: true } });
      });
      mm.add("(max-width: 1023px)", () => {
        gsap.from(".ow-vline", { scaleY: 0, ease: "none", scrollTrigger: { trigger: ".ow-steps", start: "top 70%", end: "bottom 60%", scrub: true } });
      });
      gsap.utils.toArray<HTMLElement>(".ow-step").forEach((el, i) => {
        gsap.from(el, { opacity: 0, y: 60, duration: 1, delay: (i % 4) * 0.05, ease: "power4.out", scrollTrigger: { trigger: el, start: "top 88%" } });
        gsap.from(el.querySelector(".ow-dot"), { scale: 0, duration: 0.8, ease: "back.out(3)", scrollTrigger: { trigger: el, start: "top 85%" } });
      });
      gsap.from(".ow-cta", { opacity: 0, y: 40, duration: 1, ease: "power4.out", scrollTrigger: { trigger: ".ow-cta", start: "top 92%" } });
      return () => mm.revert();
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="owners" ref={root} className="relative overflow-hidden bg-gradient-to-b from-ink to-navy py-24 md:py-32">
      <div className="relative mx-auto max-w-[1500px] px-5 md:px-10">
        <div className="ow-head text-center">
          <Eyebrow className="justify-center">For property owners</Eyebrow>
          <h2 className="mt-6 font-display text-4xl leading-[1.12] text-white md:text-6xl">
            <SplitWords text="Earn More." className="ow-word" />
            <SplitWords text="Stress Less." className="ow-word text-gold-gradient" />
          </h2>
        </div>

        <div className="ow-steps relative mt-20 grid gap-12 lg:grid-cols-4 lg:gap-8">
          <div className="ow-line absolute left-0 right-0 top-[27px] hidden h-px origin-left bg-gradient-to-r from-gold via-gold/60 to-gold/10 lg:block" />
          <div className="ow-vline absolute bottom-0 left-[27px] top-0 w-px origin-top bg-gradient-to-b from-gold to-gold/10 lg:hidden" />
          {steps.map((s, i) => (
            <div key={s.t} className="ow-step relative pl-20 lg:pl-0 lg:pt-20" data-hover>
              <span className="ow-dot absolute left-0 top-0 flex h-14 w-14 items-center justify-center rounded-full border border-gold bg-ink font-display text-lg text-gold shadow-[0_0_30px_rgba(240,185,90,0.25)]">
                {i + 1}
              </span>
              <h3 className="font-display text-2xl text-white">{s.t}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/60">{s.d}</p>
            </div>
          ))}
        </div>

        <div className="ow-cta mt-20 flex flex-col items-center justify-between gap-6 rounded-3xl border border-gold/25 bg-gradient-to-r from-gold/10 via-navy-2 to-navy-2 p-8 md:flex-row md:p-12">
          <div>
            <h3 className="font-display text-3xl text-white md:text-4xl">What could your property earn?</h3>
            <p className="mt-2 text-white/60">Get a free, no-obligation revenue estimate within 24 hours.</p>
          </div>
          <Button onClick={() => scrollToId("#contact")}>Get My Estimate</Button>
        </div>
      </div>
    </section>
  );
}
