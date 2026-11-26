import { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "../lib/gsap";

export default function Preloader({ onReveal }: { onReveal: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const num = useRef<HTMLSpanElement>(null);
  const [gone, setGone] = useState(false);

  useLayoutEffect(() => {
    document.body.style.overflow = "hidden";
    const ctx = gsap.context(() => {
      const counter = { v: 0 };
      const tl = gsap.timeline();
      tl.from(".pl-draw", { strokeDashoffset: 1, duration: 1.8, ease: "power2.inOut", stagger: 0.12 }, 0)
        .from(".pl-name", { yPercent: 120, opacity: 0, duration: 0.9, ease: "power4.out", stagger: 0.12 }, 0.5)
        .to(counter, {
          v: 100,
          duration: 2,
          ease: "power2.inOut",
          onUpdate: () => {
            if (num.current) num.current.textContent = String(Math.round(counter.v)).padStart(2, "0");
          },
        }, 0)
        .to(".pl-bar", { scaleX: 1, duration: 2, ease: "power2.inOut" }, 0)
        .to(".pl-content", { opacity: 0, y: -30, duration: 0.5, ease: "power2.in" }, 2.2)
        .add(() => {
          onReveal();
        }, 2.45)
        .to(".pl-panel-l", { xPercent: -100, duration: 1.1, ease: "power4.inOut" }, 2.45)
        .to(".pl-panel-r", { xPercent: 100, duration: 1.1, ease: "power4.inOut" }, 2.45)
        .add(() => {
          document.body.style.overflow = "";
          setGone(true);
        });
    }, root);
    return () => ctx.revert();
  }, [onReveal]);

  if (gone) return null;

  return (
    <div ref={root} className="fixed inset-0 z-[200] flex items-center justify-center">
      <div className="pl-panel-l absolute inset-y-0 left-0 w-1/2 bg-ink" />
      <div className="pl-panel-r absolute inset-y-0 right-0 w-1/2 bg-ink" />
      <div className="pl-content relative flex flex-col items-center">
        <svg width="96" height="96" viewBox="0 0 48 48" fill="none" stroke="#f0b95a" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
          {["M6 24 24 7l18 17", "M10 22v19h28V22", "M24 14 14 24h20z", "M19 41V30h10v11"].map((d) => (
            <path key={d} d={d} pathLength={1} strokeDasharray={1} strokeDashoffset={0} className="pl-draw" />
          ))}
        </svg>
        <div className="mt-6 overflow-hidden">
          <div className="pl-name font-display text-3xl tracking-[0.15em] text-white">NORTHVIEW</div>
        </div>
        <div className="overflow-hidden">
          <div className="pl-name mt-1 text-[10px] tracking-[0.4em] text-white/60">PROPERTY MANAGEMENT</div>
        </div>
        <div className="mt-10 h-px w-56 overflow-hidden bg-white/10">
          <div className="pl-bar h-full origin-left scale-x-0 bg-gold" />
        </div>
        <span ref={num} className="mt-4 font-display text-sm tabular-nums text-gold">
          00
        </span>
      </div>
    </div>
  );
}
