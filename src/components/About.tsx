import { pics } from "../lib/pics";
import { useLayoutEffect, useRef } from "react";
import { ConciergeBell, TrendingUp, Wrench, ShieldCheck, Clock, FileText } from "lucide-react";
import { gsap, scrollToId } from "../lib/gsap";
import { Button, Eyebrow, SplitWords } from "./ui";

const features = [
  { icon: ConciergeBell, label: "Guest Management" },
  { icon: TrendingUp, label: "High Occupancy" },
  { icon: Wrench, label: "Property Maintenance" },
  { icon: ShieldCheck, label: "Secure Payments" },
  { icon: Clock, label: "24/7 Support" },
  { icon: FileText, label: "Detailed Reports" },
];

// side = % of container width, cx/cy = center position
const diamonds = [
  { key: "lake", img: pics.lake, side: 35, cx: 36, cy: 38, ring: true },
  { key: "living", img: pics.living, side: 29, cx: 80, cy: 54, ring: true },
  { key: "bed", img: pics.bedroom, side: 23, cx: 47, cy: 82, ring: true },
  { key: "tub", img: pics.hottub, side: 14.5, cx: 12, cy: 73, ring: true },
];

export default function About() {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const st = { trigger: root.current, start: "top 65%" };

      gsap
        .timeline({ scrollTrigger: st, defaults: { ease: "power4.out" } })
        .from(".eyebrow-line", { scaleX: 0, duration: 1 })
        .from(".eyebrow-text", { opacity: 0, x: -20, duration: 0.8 }, 0.1)
        .from(".a-word", { yPercent: 120, rotate: 4, duration: 1.1, stagger: 0.08 }, 0.15)
        .from(".a-p", { opacity: 0, y: 30, duration: 1 }, 0.5)
        .from(".a-feat", { opacity: 0, y: 24, duration: 0.8, stagger: 0.08 }, 0.7)
        .from(".a-btn", { opacity: 0, y: 24, duration: 0.8 }, 1.1);

      gsap.from(".dm-wrap", {
        scale: 0,
        rotate: -120,
        opacity: 0,
        duration: 1.4,
        ease: "back.out(1.4)",
        stagger: 0.18,
        scrollTrigger: { trigger: ".dm-stage", start: "top 70%" },
      });
      gsap.from(".dm-emblem", {
        scale: 0,
        rotate: 180,
        duration: 1.2,
        delay: 0.8,
        ease: "back.out(2)",
        scrollTrigger: { trigger: ".dm-stage", start: "top 70%" },
      });
      gsap.from(".dm-ring", {
        scale: 0.6,
        opacity: 0,
        duration: 1.6,
        ease: "power3.out",
        scrollTrigger: { trigger: ".dm-stage", start: "top 70%" },
      });

      // continuous float with different rhythms
      gsap.utils.toArray<HTMLElement>(".dm-float").forEach((el, i) => {
        gsap.to(el, { y: i % 2 ? 14 : -14, duration: 3 + i * 0.6, repeat: -1, yoyo: true, ease: "sine.inOut" });
      });
      // inner image drift
      gsap.utils.toArray<HTMLElement>(".dm-img").forEach((el, i) => {
        gsap.fromTo(
          el,
          { scale: 1.45 },
          { scale: 1.65, duration: 8 + i, repeat: -1, yoyo: true, ease: "sine.inOut" }
        );
      });

      // scroll parallax per diamond
      gsap.utils.toArray<HTMLElement>(".dm-par").forEach((el, i) => {
        gsap.to(el, {
          y: (i % 2 ? -1 : 1) * (30 + i * 12),
          ease: "none",
          scrollTrigger: { trigger: ".dm-stage", start: "top bottom", end: "bottom top", scrub: 1 },
        });
      });

      // mouse tilt on stage
      const stage = root.current!.querySelector<HTMLElement>(".dm-stage")!;
      const rx = gsap.quickTo(".dm-all", "rotationY", { duration: 0.8, ease: "power3" });
      const ry = gsap.quickTo(".dm-all", "rotationX", { duration: 0.8, ease: "power3" });
      const mv = (e: MouseEvent) => {
        const r = stage.getBoundingClientRect();
        rx(((e.clientX - r.left) / r.width - 0.5) * 12);
        ry(-((e.clientY - r.top) / r.height - 0.5) * 12);
      };
      const lv = () => {
        rx(0);
        ry(0);
      };
      stage.addEventListener("mousemove", mv);
      stage.addEventListener("mouseleave", lv);
      return () => {
        stage.removeEventListener("mousemove", mv);
        stage.removeEventListener("mouseleave", lv);
      };
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={root} className="relative overflow-hidden bg-gradient-to-b from-navy to-[#071324] py-24 md:py-32">
      {/* topo lines decoration */}
      <svg className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.06]" xmlns="http://www.w3.org/2000/svg">
        {Array.from({ length: 9 }).map((_, i) => (
          <ellipse key={i} cx="75%" cy="50%" rx={120 + i * 90} ry={80 + i * 60} fill="none" stroke="#f0b95a" />
        ))}
      </svg>
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-gold/10 blur-[140px]" />

      <div className="relative mx-auto grid max-w-[1500px] items-center gap-16 px-5 md:px-10 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <Eyebrow>Why manage with us</Eyebrow>
          <h2 className="mt-6 font-display text-4xl leading-[1.12] text-white md:text-6xl">
            <span className="block"><SplitWords text="We Handle Everything" className="a-word" /></span>
            <span className="block"><SplitWords text="You Can Relax" className="a-word" /></span>
          </h2>
          <p className="a-p mt-6 max-w-md text-base leading-relaxed text-white/65">
            From marketing to maintenance, we take care of every detail so you can enjoy peace of mind while your property is in good hands.
          </p>

          <div className="mt-10 grid max-w-md grid-cols-2 gap-x-6 gap-y-6">
            {features.map(({ icon: Icon, label }) => (
              <div key={label} className="a-feat group flex items-center gap-4" data-hover>
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-gold/25 bg-gold/5 text-gold transition-all duration-500 group-hover:rotate-[360deg] group-hover:bg-gold group-hover:text-ink">
                  <Icon size={19} strokeWidth={1.6} />
                </span>
                <span className="text-sm text-white/85">{label}</span>
              </div>
            ))}
          </div>

          <div className="a-btn mt-12">
            <Button variant="outline" onClick={() => scrollToId("#services")}>Learn More About Us</Button>
          </div>
        </div>

        {/* diamond collage */}
        <div className="dm-stage relative mx-auto w-full max-w-[760px]" style={{ perspective: 1200 }}>
          <div className="dm-all relative w-full" style={{ aspectRatio: "1 / 0.98", transformStyle: "preserve-3d" }}>
            {/* decorative outlines */}
            <div
              className="dm-ring absolute border border-gold/20"
              style={{ left: "36%", top: "38%", width: "46%", aspectRatio: "1", translate: "-50% -50%", rotate: "45deg", animation: "none" }}
            />
            <div
              className="dm-ring absolute border border-dashed border-gold/20"
              style={{ left: "80%", top: "54%", width: "40%", aspectRatio: "1", translate: "-50% -50%", rotate: "45deg" }}
            />

            {diamonds.map((d, i) => (
              <div
                key={d.key}
                className="dm-par absolute"
                style={{ left: `${d.cx}%`, top: `${d.cy}%`, width: `${d.side}%`, aspectRatio: "1", translate: "-50% -50%" }}
              >
                <div className="dm-float h-full w-full" style={{ animationDelay: `${i}s` }}>
                  <div className="dm-wrap h-full w-full" data-hover>
                    <div
                      className="group relative h-full w-full overflow-hidden rounded-[6%] border border-gold/40 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.8)]"
                      style={{ rotate: "45deg" }}
                    >
                      <img
                        src={d.img}
                        alt={d.key}
                        loading="lazy"
                        className="dm-img absolute left-1/2 top-1/2 h-full w-full max-w-none -translate-x-1/2 -translate-y-1/2 object-cover transition-[filter] duration-700 group-hover:brightness-110"
                        style={{ rotate: "-45deg" }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-tr from-ink/40 via-transparent to-gold/10 opacity-70 transition-opacity duration-500 group-hover:opacity-0" />
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* emblem */}
            <div className="dm-emblem absolute z-10" style={{ left: "52%", top: "58%", width: "7.5%", aspectRatio: "1", translate: "-50% -50%" }}>
              <div className="relative h-full w-full">
                <span className="absolute inset-0 border border-gold" style={{ rotate: "45deg", borderRadius: "10%", animation: "pulse-ring 2.6s infinite" }} />
                <div
                  className="absolute inset-0 flex items-center justify-center border border-gold bg-ink shadow-[0_0_40px_rgba(240,185,90,0.35)]"
                  style={{ rotate: "45deg", borderRadius: "10%" }}
                >
                  <svg style={{ rotate: "-45deg" }} className="w-[62%]" viewBox="0 0 48 48" fill="none" stroke="#f0b95a" strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round">
                    <path d="M6 24 24 7l18 17" />
                    <path d="M10 22v19h28V22" />
                    <path d="M24 14 14 24h20z" />
                    <path d="M19 41V30h10v11" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
