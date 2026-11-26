import { useLayoutEffect, useRef, useState } from "react";
import { ArrowUp, Check } from "lucide-react";
import { gsap, scrollToId } from "../lib/gsap";
import { Logo, Social, Magnetic } from "./ui";

const cols = [
  { title: "Company", links: ["About Us", "Our Team", "Careers", "Contact Us"] },
  { title: "Services", links: ["Property Marketing", "Guest Services", "Maintenance", "Cleaning & Care"] },
  { title: "Destinations", links: ["Mountains", "Lakeside", "Coastal", "Countryside"] },
];

export default function Footer() {
  const root = useRef<HTMLElement>(null);
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".ft-giant span", {
        yPercent: 110,
        duration: 1.4,
        stagger: 0.06,
        ease: "power4.out",
        scrollTrigger: { trigger: ".ft-giant", start: "top 95%" },
      });
      gsap.from(".ft-col", {
        opacity: 0,
        y: 40,
        duration: 1,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: root.current, start: "top 75%" },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <footer id="contact" ref={root} className="relative overflow-hidden border-t border-gold/15 bg-navy pt-20">
      <div className="mx-auto grid max-w-[1500px] gap-12 px-5 md:px-10 lg:grid-cols-[1.3fr_0.8fr_0.9fr_0.8fr_1.3fr]">
        <div className="ft-col">
          <Logo />
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-white/60">Premium property management services for vacation rentals and residential properties.</p>
          <div className="mt-6 flex gap-3">
            {Object.entries(Social).map(([name, Icon]) => (
              <Magnetic key={name} strength={0.5}>
                <a href="#" aria-label={name} onClick={(e) => e.preventDefault()} className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/80 transition-all duration-300 hover:border-gold hover:bg-gold hover:text-ink">
                  <Icon />
                </a>
              </Magnetic>
            ))}
          </div>
        </div>

        {cols.map((c) => (
          <div key={c.title} className="ft-col">
            <h4 className="text-sm font-semibold text-white">{c.title}</h4>
            <ul className="mt-5 space-y-3">
              {c.links.map((l) => (
                <li key={l}>
                  <a href="#" onClick={(e) => e.preventDefault()} className="group relative inline-block text-sm text-white/60 transition-colors hover:text-gold">
                    {l}
                    <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-gold transition-all duration-300 group-hover:w-full" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div className="ft-col">
          <h4 className="text-sm font-semibold text-white">Newsletter</h4>
          <p className="mt-5 text-sm text-white/60">Subscribe to get updates and exclusive offers.</p>
          <form
            className="mt-5 space-y-3"
            onSubmit={(e) => {
              e.preventDefault();
              if (!email.includes("@")) return;
              setSent(true);
              setEmail("");
              setTimeout(() => setSent(false), 4000);
            }}
          >
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              placeholder="Your email address"
              className="w-full rounded-lg border border-white/15 bg-ink/60 px-4 py-3.5 text-sm text-white outline-none transition-colors placeholder:text-white/35 focus:border-gold"
            />
            <button className="btn-shine flex w-full items-center justify-center gap-2 rounded-lg bg-gold py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-gold-soft">
              {sent ? (
                <>
                  <Check size={16} /> Thank you for subscribing!
                </>
              ) : (
                "Subscribe"
              )}
            </button>
          </form>
        </div>
      </div>

      <div className="ft-giant mx-auto mt-16 max-w-[1500px] select-none overflow-hidden px-5 text-center font-display text-[clamp(3rem,15.5vw,15rem)] font-semibold leading-[0.95] md:px-10">
        {"NORTHVIEW".split("").map((c, i) => (
          <span key={i} className="outline-text inline-block transition-colors duration-500 hover:text-gold">
            {c}
          </span>
        ))}
      </div>

      <div className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-[1500px] flex-col items-center justify-between gap-4 px-5 py-6 text-xs text-white/50 md:flex-row md:px-10">
          <span>© 2026 Northview Property Management. All rights reserved.</span>
          <div className="flex items-center gap-4">
            <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-gold">Privacy Policy</a>
            <span className="h-3 w-px bg-white/25" />
            <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-gold">Terms & Conditions</a>
            <button onClick={() => scrollToId("#home")} aria-label="Back to top" className="ml-4 flex h-9 w-9 items-center justify-center rounded-full border border-gold/50 text-gold transition-colors hover:bg-gold hover:text-ink">
              <ArrowUp size={16} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
