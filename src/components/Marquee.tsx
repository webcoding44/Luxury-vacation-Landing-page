import { useLayoutEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "../lib/gsap";

const words = ["Mountain Retreats", "Lakefront Villas", "Coastal Escapes", "Forest Cabins", "Ski Chalets", "Countryside Estates"];

export default function Marquee() {
  const root = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tween = gsap.to(".mq-track", { xPercent: -50, duration: 38, ease: "none", repeat: -1 });
      ScrollTrigger.create({
        trigger: root.current,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          gsap.to(tween, { timeScale: 1 + Math.abs(self.getVelocity()) / 250, duration: 0.2, overwrite: true });
          gsap.to(tween, { timeScale: 1, duration: 1.2, delay: 0.2 });
        },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  const row = [...words, ...words];
  return (
    <div ref={root} className="relative overflow-hidden border-y border-gold/15 bg-navy py-6">
      <div className="mq-track flex w-max whitespace-nowrap">
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 items-center">
            {row.map((w, i) => (
              <span key={i} className="flex items-center">
                <span className="px-8 font-display text-3xl text-white/90 md:text-5xl">{w}</span>
                <span className="text-gold">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
