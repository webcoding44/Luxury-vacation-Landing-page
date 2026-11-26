import { useEffect, useRef, type ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { gsap } from "../lib/gsap";

export function Magnetic({
  children,
  strength = 0.35,
  className = "",
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(pointer: coarse)").matches) return;
    const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "elastic.out(1, 0.5)" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "elastic.out(1, 0.5)" });
    const move = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - (r.left + r.width / 2)) * strength);
      yTo((e.clientY - (r.top + r.height / 2)) * strength);
    };
    const leave = () => {
      xTo(0);
      yTo(0);
    };
    el.addEventListener("mousemove", move);
    el.addEventListener("mouseleave", leave);
    return () => {
      el.removeEventListener("mousemove", move);
      el.removeEventListener("mouseleave", leave);
    };
  }, [strength]);
  return (
    <div ref={ref} className={`inline-block ${className}`}>
      {children}
    </div>
  );
}

export function Button({
  children,
  variant = "gold",
  onClick,
  className = "",
  type = "button",
  arrow = true,
}: {
  children: ReactNode;
  variant?: "gold" | "outline";
  onClick?: () => void;
  className?: string;
  type?: "button" | "submit";
  arrow?: boolean;
}) {
  const base =
    "btn-shine group inline-flex items-center justify-center gap-3 rounded-lg px-7 py-4 text-sm font-semibold tracking-wide transition-colors duration-300";
  const styles =
    variant === "gold"
      ? "bg-gold text-[#07111f] hover:bg-gold-soft shadow-[0_10px_40px_-10px_rgba(240,185,90,0.6)]"
      : "border border-gold/60 text-gold hover:bg-gold hover:text-[#07111f]";
  return (
    <button type={type} onClick={onClick} className={`${base} ${styles} ${className}`}>
      {children}
      {arrow && <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1.5" />}
    </button>
  );
}

export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`flex items-center gap-4 ${className}`}>
      <span className="eyebrow-line block h-px w-10 origin-left bg-gold" />
      <span className="eyebrow-text text-[11px] font-semibold uppercase tracking-[0.25em] text-gold">{children}</span>
    </div>
  );
}

/** Words wrapped for masked reveal. Animate `.sw` inside the parent. */
export function SplitWords({ text, className = "" }: { text: string; className?: string }) {
  return (
    <>
      {text.split(" ").map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.12em] align-bottom">
          <span className={`sw inline-block ${className}`}>{w}&nbsp;</span>
        </span>
      ))}
    </>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <a href="#home" className={`flex items-center gap-3 ${className}`} aria-label="Northview Property Management">
      <svg width="44" height="44" viewBox="0 0 48 48" fill="none" stroke="#f0b95a" strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round">
        <path d="M6 24 24 7l18 17" />
        <path d="M10 22v19h28V22" />
        <path d="M24 14 14 24h20z" />
        <path d="M19 41V30h10v11" />
        <path d="M24 30v11M19 35.5h10" strokeWidth="1.4" />
      </svg>
      <span className="leading-none">
        <span className="block font-display text-xl font-semibold tracking-[0.08em] text-white">NORTHVIEW</span>
        <span className="mt-1 block text-[8.5px] font-medium tracking-[0.32em] text-white/70">PROPERTY MANAGEMENT</span>
      </span>
    </a>
  );
}

export const Social = {
  Facebook: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 22v-8h2.7l.5-3.3h-3.2V8.6c0-1 .4-1.8 1.9-1.8h1.5V4a19 19 0 0 0-2.4-.2c-2.6 0-4.3 1.6-4.3 4.4v2.5H7.5V14h2.7v8z" /></svg>
  ),
  Instagram: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" /></svg>
  ),
  Linkedin: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M4.5 9h3.7v11H4.5zM6.3 3.5a2.1 2.1 0 1 1 0 4.2 2.1 2.1 0 0 1 0-4.2zM10.2 9h3.5v1.5c.5-.9 1.7-1.8 3.5-1.8 3.7 0 4.3 2.4 4.3 5.5V20h-3.7v-5.1c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.700V20h-3.700z" /></svg>
  ),
  Youtube: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.200 5 12 5 12 5s-6.200 0-7.800.4A2.500 2.500 0 0 0 2.400 7.200C2 8.800 2 12 2 12s0 3.200.4 4.800a2.500 2.500 0 0 0 1.800 1.800C5.800 19 12 19 12 19s6.200 0 7.800-.4a2.500 2.500 0 0 0 1.800-1.800c.4-1.600.4-4.800.4-4.800s0-3.200-.4-4.800zM10 15V9l5.200 3z" /></svg>
  ),
};
