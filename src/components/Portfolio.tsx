"use client";

import Image from "next/image";
import { AnimatePresence, animate, motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import { brands, categories, nextIndustries, type Brand, type Category } from "@/lib/portfolio";
import { ArrowIcon, InstagramIcon } from "./icons";
import { TiltCard } from "./motion";

/* ── Count-up number ─────────────────────────────────────── */
export function CountUp({
  value,
  prefix = "",
  suffix = "",
  decimals = 0,
  className,
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();
  const format = (n: number) =>
    `${prefix}${n.toLocaleString("en-IN", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}${suffix}`;

  useEffect(() => {
    if (!inView || !ref.current) return;
    if (reduce) {
      ref.current.textContent = format(value);
      return;
    }
    const controls = animate(0, value, {
      duration: 1.8,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = format(v);
      },
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, value, reduce]);

  return (
    <span ref={ref} className={className}>
      {format(value)}
    </span>
  );
}

/* ── Logo renderer ───────────────────────────────────────── */
export function BrandLogo({ brand, size = "md" }: { brand: Brand; size?: "sm" | "md" | "lg" }) {
  const box = { sm: "h-12", md: "h-20", lg: "h-28 sm:h-32" }[size];
  if (!brand.logo) {
    return <span className={`flex ${box} items-center font-display text-lg font-black`}>{brand.name}</span>;
  }
  if (brand.logoStyle === "badge") {
    const sq = { sm: "h-14 w-14", md: "h-20 w-20", lg: "h-32 w-32 sm:h-36 sm:w-36" }[size];
    return (
      <Image
        src={brand.logo}
        alt={`${brand.name} logo`}
        width={240}
        height={240}
        className={`${sq} rounded-2xl object-cover shadow-[0_8px_24px_-12px_rgba(0,0,0,0.45)]`}
      />
    );
  }
  return (
    <Image
      src={brand.logo}
      alt={`${brand.name} logo`}
      width={360}
      height={180}
      unoptimized={brand.logo.endsWith(".svg")}
      className={`${box} w-auto max-w-[85%] object-contain`}
    />
  );
}

function logoBg(brand: Brand) {
  return brand.logoStyle === "dark" ? "bg-[#111]" : "bg-white";
}

function BrandLinks({ brand }: { brand: Brand }) {
  return (
    <div className="flex shrink-0 items-center gap-2">
      {brand.instagram && (
        <a
          href={brand.instagram}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${brand.name} on Instagram`}
          className="ig-badge flex h-10 w-10 items-center justify-center rounded-full text-white transition-transform duration-300 hover:scale-110"
        >
          <InstagramIcon className="h-4 w-4" />
        </a>
      )}
      {brand.url && (
        <a
          href={brand.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Visit ${brand.name} website`}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white text-brand transition-all duration-300 hover:rotate-[-45deg] hover:border-transparent hover:bg-brand hover:text-white"
        >
          <ArrowIcon className="h-4 w-4" />
        </a>
      )}
    </div>
  );
}

/* ── Built & scaled: all brands with industry filter ─────── */
export function BrandGrid() {
  const [filter, setFilter] = useState<"All" | Category>("All");
  const [showAll, setShowAll] = useState(false);

  const counts = useMemo(() => {
    const c: Record<string, number> = { All: brands.length };
    for (const b of brands) c[b.category] = (c[b.category] ?? 0) + 1;
    return c;
  }, []);
  const tabs: ("All" | Category)[] = ["All", ...categories.map((c) => c.name).filter((n) => counts[n])];

  const filtered = brands.filter((b) => filter === "All" || b.category === filter);
  const visible = filter === "All" && !showAll ? filtered.slice(0, 9) : filtered;

  return (
    <div className="mt-12">
      <div className="-mx-5 overflow-x-auto px-5 pb-2 sm:mx-0 sm:px-0">
        <div className="flex w-max gap-2 sm:w-auto sm:flex-wrap" role="tablist" aria-label="Filter brands by industry">
          {tabs.map((f) => {
            const active = filter === f;
            return (
              <button
                key={f}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setFilter(f);
                  setShowAll(false);
                }}
                className={`relative rounded-full px-4 py-2.5 text-sm font-semibold whitespace-nowrap transition-colors ${
                  active ? "text-white" : "border border-line bg-white text-ink/80 hover:border-brand hover:text-brand"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="brand-filter"
                    className="btn-gradient absolute inset-0 rounded-full"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative">
                  {f} <span className={active ? "text-white/70" : "text-muted"}>{counts[f]}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <motion.div layout className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((b) => (
            <motion.div
              key={b.name}
              layout
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <TiltCard className="h-full rounded-3xl" max={6}>
                <article className="gradient-border flex h-full flex-col overflow-hidden rounded-3xl">
                  <div className={`relative flex aspect-[16/9] items-center justify-center overflow-hidden ${logoBg(b)}`}>
                    <div
                      aria-hidden
                      className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(20,132,239,0.14),transparent_60%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    />
                    <div className="relative flex w-full items-center justify-center transition-transform duration-500 group-hover:scale-110">
                      <BrandLogo brand={b} size="lg" />
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-3 border-t border-line p-5">
                    <div className="min-w-0">
                      <h3 className="truncate font-display text-lg font-extrabold">{b.name}</h3>
                      <p className="mt-0.5 text-xs font-semibold tracking-wider text-brand uppercase">{b.category}</p>
                    </div>
                    <BrandLinks brand={b} />
                  </div>
                </article>
              </TiltCard>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {filter === "All" && !showAll && (
        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={() => setShowAll(true)}
            className="rounded-full border-2 border-ink px-8 py-3.5 font-semibold transition-colors hover:bg-ink hover:text-white"
          >
            View all {brands.length} brands
          </button>
        </div>
      )}
    </div>
  );
}

/* ── Trusted-by slider ───────────────────────────────────── */
function SliderRow({ items, reverse }: { items: Brand[]; reverse?: boolean }) {
  return (
    <div className="relative overflow-hidden py-3 [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
      <div className={`marquee ${reverse ? "marquee-reverse" : ""}`} style={{ animationDuration: "60s" }}>
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0" aria-hidden={k === 1}>
            {items.map((b) => (
              <div
                key={b.name}
                className="mx-2.5 flex w-80 shrink-0 items-center gap-4 rounded-2xl border border-line bg-white p-3.5 transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-[0_18px_40px_-22px_rgba(20,132,239,0.55)]"
              >
                <div className={`flex h-20 w-32 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-line/60 ${logoBg(b)}`}>
                  <BrandLogo brand={b} size="sm" />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-base font-bold">{b.name}</p>
                  <p className="truncate text-sm font-medium text-brand">{b.category}</p>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function TrustedSlider() {
  const half = Math.ceil(brands.length / 2);
  return (
    <div className="mt-12 space-y-1">
      <SliderRow items={brands.slice(0, half)} />
      <SliderRow items={brands.slice(half)} reverse />
    </div>
  );
}

/* ── Industries we work in ───────────────────────────────── */
export function Industries() {
  return (
    <>
      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((c, i) => {
          const list = brands.filter((b) => b.category === c.name);
          return (
            <motion.div
              key={c.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: (i % 3) * 0.08, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <TiltCard className="h-full rounded-3xl" max={6}>
                <div className="relative h-full overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur transition-colors duration-300 group-hover:border-[#00c2ff]/40 group-hover:bg-white/[0.07]">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-display text-xl font-extrabold text-white">{c.name}</h3>
                    <span className="text-gradient font-display text-3xl font-black">
                      {String(list.length).padStart(2, "0")}
                    </span>
                  </div>
                  <p className="mt-2 text-[15px] leading-relaxed text-white/60">{c.blurb}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {list.map((b) => (
                      <span key={b.name} className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white/85">
                        {b.name}
                      </span>
                    ))}
                  </div>
                  <span className="bg-gradient-brand absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100" />
                </div>
              </TiltCard>
            </motion.div>
          );
        })}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mt-10 rounded-3xl border border-dashed border-white/25 p-7 sm:p-9"
      >
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-md">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#00c2ff] uppercase">Next on our horizon</p>
            <h3 className="mt-2 font-display text-2xl font-extrabold text-white">Eager to grow into new industries</h3>
            <p className="mt-2 text-[15px] text-white/60">
              The playbook that scales jewellery, fashion and consumer brands works far beyond them. If your industry isn&apos;t
              listed yet, let&apos;s make you the first.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 lg:max-w-xl lg:justify-end">
            {nextIndustries.map((n, i) => (
              <motion.span
                key={n}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.05, type: "spring", stiffness: 260, damping: 18 }}
                whileHover={{ y: -3 }}
                className="rounded-full border border-white/20 px-4 py-2 text-sm font-medium text-white/85 transition-colors hover:border-[#00c2ff] hover:text-white"
              >
                + {n}
              </motion.span>
            ))}
          </div>
        </div>
      </motion.div>
    </>
  );
}
