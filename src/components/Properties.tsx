import { pics } from "../lib/pics";
import { useLayoutEffect, useRef, useState } from "react";
import { Heart, Star, Users, BedDouble, ShowerHead, MapPin, ArrowRight, X } from "lucide-react";
import { gsap } from "../lib/gsap";
import { Eyebrow, SplitWords } from "./ui";
import type { PropertySearch } from "../lib/propertySearch";

const props = [
  { name: "Lakeview Lodge", loc: "Lake Chelan, WA", img: pics.hero, price: 289, rating: 4.98, guests: 8, beds: 4, baths: 3, tag: "Lake View", pos: "70% 50%" },
  { name: "Cedar Ridge Cabin", loc: "Mt. Hood, OR", img: pics.living, price: 219, rating: 4.95, guests: 6, beds: 3, baths: 2, tag: "Fireplace", pos: "50% 50%" },
  { name: "Mirror Lake Retreat", loc: "Whitefish, MT", img: pics.lake, price: 249, rating: 4.92, guests: 6, beds: 3, baths: 2, tag: "Mountain", pos: "50% 50%" },
  { name: "Aspen Hollow", loc: "Sun Valley, ID", img: pics.hottub, price: 329, rating: 4.97, guests: 10, beds: 5, baths: 4, tag: "Hot Tub", pos: "50% 50%" },
  { name: "Firepit Point Villa", loc: "Lake Tahoe, CA", img: pics.getaway, price: 189, rating: 4.9, guests: 4, beds: 2, baths: 2, tag: "Best Value", pos: "50% 60%" },
  { name: "Pinecrest Hideaway", loc: "Leavenworth, WA", img: pics.bedroom, price: 199, rating: 4.94, guests: 4, beds: 2, baths: 1, tag: "Cozy", pos: "50% 50%" },
];

export default function Properties({ search, onClearSearch }: { search: PropertySearch | null; onClearSearch: () => void }) {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [liked, setLiked] = useState<Record<string, boolean>>({});
  const visibleProperties = props.filter((property) => {
    const matchesDestination = !search || search.destination === "anywhere" || property.loc.toLowerCase().includes(search.destination.toLowerCase());
    const matchesGuests = !search || property.guests >= search.guests;
    return matchesDestination && matchesGuests;
  });

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        if (visibleProperties.length < 3) return;
        const dist = () => track.current!.scrollWidth - window.innerWidth + 80;
        const tween = gsap.to(track.current, {
          x: () => -dist(),
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => "+=" + dist(),
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              gsap.set(".pp-progress", { scaleX: self.progress });
              const n = document.querySelector<HTMLElement>(".pp-count");
              if (n) n.textContent = String(Math.min(visibleProperties.length, Math.floor(self.progress * visibleProperties.length) + 1)).padStart(2, "0");
            },
          },
        });
        // cards tilt in as they travel
        gsap.utils.toArray<HTMLElement>(".pp-card").forEach((card) => {
          gsap.fromTo(
            card.querySelector(".pp-img"),
            { xPercent: -8 },
            {
              xPercent: 8,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                containerAnimation: tween,
                start: "left right",
                end: "right left",
                scrub: true,
              },
            }
          );
        });
      });

      gsap.from(".pp-intro > *", {
        opacity: 0,
        y: 40,
        duration: 1,
        stagger: 0.12,
        ease: "power4.out",
        scrollTrigger: { trigger: root.current, start: "top 70%" },
      });
      if (visibleProperties.length > 0) {
        gsap.from(".pp-card", {
          opacity: 0,
          x: 120,
          duration: 1.2,
          stagger: 0.12,
          ease: "power4.out",
          scrollTrigger: { trigger: root.current, start: "top 60%" },
        });
      }

      return () => mm.revert();
    }, root);
    return () => ctx.revert();
  }, [visibleProperties.length]);

  return (
    <section id="properties" ref={root} className={`relative overflow-hidden bg-ink py-20 lg:flex lg:items-center ${visibleProperties.length >= 3 ? "lg:h-screen lg:py-0" : "lg:min-h-screen lg:py-24"}`}>
      <div className="pointer-events-none absolute left-1/4 top-0 h-80 w-80 rounded-full bg-gold/[0.06] blur-[120px]" />
      <div ref={track} className={`relative flex flex-col gap-10 px-5 md:px-10 lg:items-center lg:gap-8 lg:pr-20 ${visibleProperties.length >= 3 ? "lg:w-max lg:flex-row" : "lg:w-full lg:flex-row lg:flex-wrap"}`}>
        <div className="pp-intro shrink-0 lg:w-[420px] lg:pr-8">
          <Eyebrow>Featured properties</Eyebrow>
          <h2 className="mt-6 font-display text-4xl leading-[1.12] text-white md:text-6xl">
            <SplitWords text="Stay Somewhere" className="" />
            <br />
            <span className="text-gold-gradient">Extraordinary</span>
          </h2>
          <p className="mt-6 max-w-sm text-white/60">Hand-picked homes with unforgettable views, designed for slow mornings and glowing evenings.</p>
          <div className="mt-5 flex flex-wrap items-center gap-2 text-sm text-white/60" aria-live="polite">
            <span className="rounded-full border border-gold/25 bg-gold/10 px-3 py-1 text-gold">
              {visibleProperties.length} {visibleProperties.length === 1 ? "stay" : "stays"} found
            </span>
            {search && (
              <button onClick={onClearSearch} className="inline-flex items-center gap-1 rounded-full px-2 py-1 transition-colors hover:text-white">
                Clear search <X size={14} />
              </button>
            )}
          </div>
          <div className="mt-10 hidden items-center gap-5 lg:flex">
            <span className="font-display text-3xl text-white">
              <span className="pp-count">01</span>
              <span className="text-white/30"> / 0{visibleProperties.length}</span>
            </span>
            <div className="h-px w-40 bg-white/15">
              <div className="pp-progress h-full origin-left scale-x-0 bg-gold" />
            </div>
            <span className="flex items-center gap-2 text-xs uppercase tracking-widest text-white/40">
              Scroll <ArrowRight size={14} className="text-gold" />
            </span>
          </div>
        </div>

        <div className="flex gap-6 overflow-x-auto pb-4 lg:contents lg:overflow-visible lg:pb-0 [&::-webkit-scrollbar]:hidden">
          {visibleProperties.map((p) => (
            <article
              key={p.name}
              data-hover
              className="pp-card group relative h-[470px] w-[310px] shrink-0 overflow-hidden rounded-3xl border border-white/10 bg-navy md:w-[360px] lg:h-[560px] lg:w-[400px]"
            >
              <div className="absolute inset-0 overflow-hidden">
                <img
                  src={p.img}
                  alt={p.name}
                  loading="lazy"
                  style={{ objectPosition: p.pos }}
                  className="pp-img absolute -inset-x-[12%] inset-y-0 h-full w-[124%] max-w-none object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
              <div className="absolute inset-x-0 top-0 flex items-center justify-between p-5">
                <span className="glass rounded-full px-3.5 py-1.5 text-[11px] font-medium tracking-wide text-white">{p.tag}</span>
                <button
                  aria-label={`Save ${p.name}`}
                  onClick={() => {
                    setLiked((l) => ({ ...l, [p.name]: !l[p.name] }));
                  }}
                  className="glass flex h-10 w-10 items-center justify-center rounded-full text-white transition-transform duration-300 hover:scale-110"
                >
                  <Heart size={16} className={liked[p.name] ? "fill-gold text-gold" : ""} />
                </button>
              </div>
              <div className="absolute inset-x-0 bottom-0 p-6">
                <div className="flex items-center gap-1.5 text-xs text-white/70">
                  <MapPin size={13} className="text-gold" /> {p.loc}
                  <span className="ml-auto flex items-center gap-1 text-white">
                    <Star size={13} className="fill-gold text-gold" /> {p.rating}
                  </span>
                </div>
                <h3 className="mt-2 font-display text-2xl text-white lg:text-3xl">{p.name}</h3>
                <div className="mt-4 flex items-center gap-5 border-t border-white/15 pt-4 text-xs text-white/70">
                  <span className="flex items-center gap-1.5"><Users size={14} className="text-gold" />{p.guests}</span>
                  <span className="flex items-center gap-1.5"><BedDouble size={14} className="text-gold" />{p.beds}</span>
                  <span className="flex items-center gap-1.5"><ShowerHead size={14} className="text-gold" />{p.baths}</span>
                  <span className="ml-auto text-right">
                    <span className="font-display text-xl text-gold">${p.price}</span> / night
                  </span>
                </div>
                <div className="grid grid-rows-[0fr] transition-all duration-500 group-hover:grid-rows-[1fr]">
                  <div className="overflow-hidden">
                    <div className="mt-4 flex items-center justify-between rounded-xl bg-gold px-4 py-3 text-sm font-semibold text-ink">
                      View Details <ArrowRight size={16} />
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
          {visibleProperties.length === 0 && (
            <div className="flex min-h-[300px] w-full max-w-xl flex-col justify-center rounded-3xl border border-white/10 bg-navy/70 p-8 md:p-12">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">No stays found</span>
              <h3 className="mt-4 font-display text-3xl text-white">Try a different search</h3>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/60">
                We couldn’t find a home for {search?.guests} {search?.guests === 1 ? "guest" : "guests"} in that destination. Clear your filters to see every stay.
              </p>
              <button onClick={onClearSearch} className="mt-7 inline-flex w-fit items-center gap-2 rounded-full bg-gold px-5 py-3 text-sm font-semibold text-ink transition-transform hover:scale-[1.03]">
                Show all properties <ArrowRight size={16} />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
