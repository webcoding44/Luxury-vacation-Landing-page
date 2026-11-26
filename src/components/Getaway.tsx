import { pics } from "../lib/pics";
import { useLayoutEffect, useRef, useState } from "react";
import { CheckCircle2, Users, BedDouble, Bath } from "lucide-react";
import { gsap } from "../lib/gsap";
import { Button, Eyebrow, Magnetic, SplitWords } from "./ui";

const perks = ["Cozy cabins & modern villas", "Perfect for families & groups", "Flexible stay & easy booking"];

export default function Getaway() {
  const root = useRef<HTMLElement>(null);
  const price = useRef<HTMLSpanElement>(null);
  const [state, setState] = useState<"idle" | "loading" | "done">("idle");

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".g-bg",
        { yPercent: -8, scale: 1.12 },
        { yPercent: 8, scale: 1.02, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } }
      );

      gsap
        .timeline({ scrollTrigger: { trigger: root.current, start: "top 60%" }, defaults: { ease: "power4.out" } })
        .from(".eyebrow-line", { scaleX: 0, duration: 1 })
        .from(".eyebrow-text", { opacity: 0, x: -20, duration: 0.8 }, 0.1)
        .from(".g-word", { yPercent: 120, rotate: 4, duration: 1.1, stagger: 0.08 }, 0.15)
        .from(".g-perk", { opacity: 0, x: -40, duration: 0.9, stagger: 0.12 }, 0.6)
        .from(".g-card", { opacity: 0, y: 80, scale: 0.94, duration: 1.3 }, 0.4)
        .from(".g-stat", { opacity: 0, y: 20, duration: 0.8, stagger: 0.1 }, 1.0);

      const o = { v: 0 };
      gsap.to(o, {
        v: 189,
        duration: 2,
        ease: "power2.out",
        scrollTrigger: { trigger: ".g-card", start: "top 80%" },
        onUpdate: () => price.current && (price.current.textContent = `$${Math.round(o.v)}`),
      });

      // 3D tilt card
      const card = root.current!.querySelector<HTMLElement>(".g-card")!;
      const rx = gsap.quickTo(card, "rotationY", { duration: 0.6, ease: "power3" });
      const ry = gsap.quickTo(card, "rotationX", { duration: 0.6, ease: "power3" });
      const mv = (e: MouseEvent) => {
        const r = card.getBoundingClientRect();
        rx(((e.clientX - r.left) / r.width - 0.5) * 14);
        ry(-((e.clientY - r.top) / r.height - 0.5) * 14);
      };
      const lv = () => {
        rx(0);
        ry(0);
      };
      card.addEventListener("mousemove", mv);
      card.addEventListener("mouseleave", lv);

      gsap.to(".g-glow", { opacity: 0.9, scale: 1.2, duration: 2.5, repeat: -1, yoyo: true, ease: "sine.inOut" });
      return () => {
        card.removeEventListener("mousemove", mv);
        card.removeEventListener("mouseleave", lv);
      };
    }, root);
    return () => ctx.revert();
  }, []);

  const check = () => {
    if (state !== "idle") return;
    setState("loading");
    setTimeout(() => {
      setState("done");
      setTimeout(() => setState("idle"), 3000);
    }, 1400);
  };

  return (
    <section ref={root} id="getaway" className="relative flex min-h-[760px] items-center overflow-hidden py-24">
      <div className="absolute inset-0 overflow-hidden">
        <img src={pics.getaway} alt="Fire pit by the lake" className="g-bg h-full w-full object-cover" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/50 to-ink/30" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#071324] via-transparent to-ink" />
      <div className="g-glow pointer-events-none absolute bottom-[-10%] left-[30%] h-72 w-72 rounded-full bg-orange-500/30 opacity-50 blur-[120px]" />

      <div className="relative mx-auto grid w-full max-w-[1500px] items-center gap-14 px-5 md:px-10 lg:grid-cols-2">
        <div>
          <Eyebrow>Featured getaway</Eyebrow>
          <h2 className="mt-6 font-display text-4xl leading-[1.12] text-white md:text-6xl">
            <span className="block"><SplitWords text="Your Next Getaway" className="g-word" /></span>
            <span className="block"><SplitWords text="is Closer Than You Think" className="g-word" /></span>
          </h2>
          <ul className="mt-9 space-y-4">
            {perks.map((p) => (
              <li key={p} className="g-perk flex items-center gap-3 text-white/90">
                <CheckCircle2 size={20} className="text-gold" /> {p}
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:justify-self-end" style={{ perspective: 1000 }}>
          <div className="g-card glass w-full max-w-md rounded-3xl p-8 shadow-[0_40px_90px_-30px_rgba(0,0,0,0.9)]" style={{ transformStyle: "preserve-3d" }}>
            <div className="text-center text-white/80">
              From <span ref={price} className="mx-1 font-display text-4xl font-semibold text-gold">$189</span> / night
            </div>
            <div className="mt-8 grid grid-cols-3 divide-x divide-white/15">
              {[
                { icon: Users, label: "4 Guests" },
                { icon: BedDouble, label: "2 Bedrooms" },
                { icon: Bath, label: "2 Bathrooms" },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="g-stat flex flex-col items-center gap-2 text-sm text-white/85">
                  <Icon size={22} className="text-gold" strokeWidth={1.5} />
                  {label}
                </div>
              ))}
            </div>
            <div className="mt-8">
              <Magnetic className="w-full" strength={0.15}>
                <Button onClick={check} className="w-full" arrow={state === "idle"}>
                  {state === "idle" && "Check Availability"}
                  {state === "loading" && (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-ink/30 border-t-ink" /> Checking dates…
                    </>
                  )}
                  {state === "done" && "✓ Available this weekend!"}
                </Button>
              </Magnetic>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
