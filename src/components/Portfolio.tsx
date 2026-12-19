"use client";

import Image from "next/image";
import { AnimatePresence, animate, motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import { brands, serviceFilters, type Brand, type Service } from "@/lib/portfolio";
import { ArrowIcon } from "./icons";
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

function initials(name: string) {
  return name
    .replace(/&/g, "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

/* ── Placeholder / image tile ───────────────────────────── */
function BrandVisual({ brand, large }: { brand: Brand; large?: boolean }) {
  if (brand.image) {
    return (
      <Image
        src={brand.image}
        alt={`${brand.name} work`}
        fill
        sizes="(min-width: 1024px) 380px, (min-width: 640px) 45vw, 90vw"
        className="object-cover transition duration-700 group-hover:scale-105"
      />
    );
  }
  return (
    <div
      className="absolute inset-0 flex items-center justify-center overflow-hidden"
      style={{ background: `linear-gradient(135deg, ${brand.tone[0]}, ${brand.tone[1]})` }}
    >
      <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full border-[24px] border-white/10 transition-transform duration-700 group-hover:scale-125" />
      <div className="absolute -bottom-16 -left-10 h-48 w-48 rounded-full border-[28px] border-white/10 transition-transform duration-700 group-hover:scale-110" />
      {brand.logo ? (
        <Image src={brand.logo} alt={`${brand.name} logo`} width={200} height={100} className="relative h-auto max-h-20 w-auto max-w-[60%] brightness-0 invert" />
      ) : (
        <span
          className={`relative font-display font-black tracking-tight text-white/95 transition-transform duration-500 group-hover:scale-110 ${
            large ? "text-6xl" : "text-5xl"
          }`}
        >
          {initials(brand.name)}
        </span>
      )}
    </div>
  );
}

/* ── Filterable work grid ───────────────────────────────── */
export function WorkGrid() {
  const [filter, setFilter] = useState<"All" | Service>("All");
  const [showAll, setShowAll] = useState(false);

  const counts = useMemo(() => {
    const c: Record<string, number> = { All: brands.length };
    for (const b of brands) for (const s of b.services) c[s] = (c[s] ?? 0) + 1;
    return c;
  }, []);

  const filtered = brands.filter((b) => filter === "All" || b.services.includes(filter));
  const visible = filter === "All" && !showAll ? filtered.filter((b) => b.featured) : filtered;

  return (
    <div className="mt-12">
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter work by service">
        {serviceFilters.map((f) => {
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
              className={`relative rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
                active ? "text-white" : "border border-line bg-white text-ink/80 hover:border-brand hover:text-brand"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="work-filter"
                  className="btn-gradient absolute inset-0 rounded-full"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative">
                {f} <span className={active ? "text-white/70" : "text-muted"}>({counts[f] ?? 0})</span>
              </span>
            </button>
          );
        })}
      </div>

      <motion.div layout className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <BrandVisual brand={b} large={b.featured} />
                    <div className="absolute top-4 left-4 flex flex-wrap gap-1.5">
                      {b.services.map((s) => (
                        <span key={s} className="rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-ink backdrop-blur">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-display text-xl font-extrabold">{b.name}</h3>
                        {b.industry && <p className="mt-0.5 text-xs font-semibold tracking-wider text-brand uppercase">{b.industry}</p>}
                      </div>
                      {b.url && (
                        <a
                          href={b.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Visit ${b.name}`}
                          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line text-brand transition-all duration-300 hover:rotate-[-45deg] hover:border-transparent hover:bg-brand hover:text-white"
                        >
                          <ArrowIcon className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                    <p className="mt-3 text-[15px] leading-relaxed text-muted">{b.summary}</p>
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

/* ── Logo wall ──────────────────────────────────────────── */
export function LogoWall() {
  return (
    <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
      {brands.map((b, i) => (
        <motion.div
          key={b.name}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ delay: (i % 5) * 0.06, duration: 0.5 }}
          whileHover={{ y: -6 }}
          className="group relative flex aspect-[3/2] flex-col items-center justify-center gap-3 overflow-hidden rounded-2xl border border-line bg-white p-4 text-center transition-shadow hover:shadow-[0_20px_50px_-25px_rgba(20,132,239,0.55)]"
        >
          <div
            className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            style={{ background: `linear-gradient(135deg, ${b.tone[0]}14, ${b.tone[1]}22)` }}
          />
          {b.logo ? (
            <Image
              src={b.logo}
              alt={`${b.name} logo`}
              width={160}
              height={80}
              className="relative h-auto max-h-12 w-auto max-w-[75%] grayscale transition duration-300 group-hover:grayscale-0"
            />
          ) : (
            <span
              className="relative flex h-12 w-12 items-center justify-center rounded-xl font-display text-lg font-black text-white transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6"
              style={{ background: `linear-gradient(135deg, ${b.tone[0]}, ${b.tone[1]})` }}
            >
              {initials(b.name)}
            </span>
          )}
          <span className="relative text-sm leading-tight font-semibold">{b.name}</span>
        </motion.div>
      ))}
    </div>
  );
}
