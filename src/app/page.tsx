import Image from "next/image";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Faq from "@/components/Faq";
import { CountUp, LogoWall, WorkGrid } from "@/components/Portfolio";
import { brands, caseStudies, headlineStats, sectors } from "@/lib/portfolio";
import {
  Magnetic,
  Parallax,
  ProgressLine,
  Reveal,
  ScrollProgress,
  Stagger,
  StaggerItem,
  TiltCard,
} from "@/components/motion";
import { ArrowIcon, MailIcon, PhoneIcon, WhatsAppIcon } from "@/components/icons";
import {
  auditIncludes,
  emailLink,
  industries,
  nav,
  process,
  reasons,
  services,
  site,
  whatsappLink,
} from "@/lib/site";

function Eyebrow({ children, light }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p
      className={`mb-4 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold tracking-[0.2em] uppercase ${
        light ? "bg-white/10 text-white" : "bg-brand-soft text-brand"
      }`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${light ? "bg-[#00c2ff]" : "bg-brand"}`} />
      {children}
    </p>
  );
}

function SectionTitle({ children, light }: { children: React.ReactNode; light?: boolean }) {
  return (
    <h2
      className={`font-display text-3xl leading-[1.08] font-extrabold tracking-tight uppercase sm:text-4xl lg:text-5xl ${
        light ? "text-white" : ""
      }`}
    >
      {children}
    </h2>
  );
}

function CtaButtons({ center, light }: { center?: boolean; light?: boolean }) {
  return (
    <div className={`flex flex-col gap-3 sm:flex-row ${center ? "sm:justify-center" : ""}`}>
      <Magnetic
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex items-center justify-center gap-2.5 rounded-full px-8 py-4 font-display font-bold tracking-wide uppercase ${
          light ? "bg-white text-ink shadow-xl hover:bg-white/90" : "btn-gradient text-white"
        }`}
      >
        <WhatsAppIcon className="h-5 w-5 text-[#25D366]" />
        WhatsApp us
      </Magnetic>
      <Magnetic
        href={emailLink}
        className={`inline-flex items-center justify-center gap-2.5 rounded-full border-2 px-8 py-[14px] font-semibold transition-colors ${
          light
            ? "border-white/70 text-white hover:bg-white hover:text-ink"
            : "border-ink hover:bg-ink hover:text-white"
        }`}
      >
        <MailIcon className="h-5 w-5" />
        Email us
      </Magnetic>
    </div>
  );
}

const marqueeItems = [...services.map((s) => s.title), "Free growth audit", "Shopify experts"];

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Header />
      <main id="top">
        <Hero />

        {/* MARQUEE */}
        <div className="bg-gradient-brand relative -rotate-1 overflow-hidden py-5 shadow-[0_20px_50px_-20px_rgba(20,132,239,0.6)]">
          <div className="marquee font-display text-lg font-extrabold tracking-wider whitespace-nowrap text-white uppercase sm:text-2xl">
            {[0, 1].map((k) => (
              <div key={k} className="flex shrink-0 items-center" aria-hidden={k === 1}>
                {marqueeItems.map((t) => (
                  <span key={t} className="flex items-center gap-8 px-4">
                    {t}
                    <span className="text-white/60">✦</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>


        {/* HEADLINE STATS */}
        <section aria-label="Results" className="mx-auto max-w-6xl px-5 pt-20 sm:px-8">
          <Stagger className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {headlineStats.map((st) => (
              <StaggerItem key={st.label}>
                <div className="group h-full rounded-3xl border border-line bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-transparent hover:shadow-[0_25px_60px_-30px_rgba(20,132,239,0.6)]">
                  <CountUp
                    value={st.value}
                    prefix={st.prefix}
                    suffix={st.suffix}
                    decimals={st.decimals}
                    className="text-gradient block font-display text-3xl font-black tracking-tight sm:text-4xl lg:text-5xl"
                  />
                  <p className="mt-2 text-sm leading-snug text-muted">{st.label}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </section>

        {/* SERVICES */}
        <section id="services" className="relative mx-auto max-w-6xl px-5 py-24 sm:px-8 lg:py-32">
          <div className="grid items-end gap-6 lg:grid-cols-2">
            <Reveal>
              <Eyebrow>What we do</Eyebrow>
              <SectionTitle>
                Everything your business needs to <span className="text-gradient">grow online</span>
              </SectionTitle>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-lg text-muted lg:pb-2">
                Pick one service or let us run the whole thing. Either way, it all looks and sounds like one brand.
              </p>
            </Reveal>
          </div>
          <Stagger className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <StaggerItem key={s.title}>
                <TiltCard className="h-full rounded-3xl">
                  <article className="gradient-border relative h-full rounded-3xl p-7 transition-shadow duration-300 group-hover:shadow-[0_30px_70px_-30px_rgba(20,132,239,0.55)]">
                    <div className="relative mb-5 aspect-[16/10] overflow-hidden rounded-2xl bg-gradient-to-br from-brand-soft via-white to-[#f1efff]">
                      <Image
                        src={s.image}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 320px, (min-width: 640px) 45vw, 90vw"
                        className="blend object-contain transition duration-500 group-hover:scale-110 group-hover:-rotate-3"
                      />
                    </div>
                    <h3 className="font-display text-xl font-extrabold">{s.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-muted">{s.text}</p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {s.points.map((p) => (
                        <li
                          key={p}
                          className="rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold text-brand transition-colors group-hover:bg-brand group-hover:text-white"
                        >
                          {p}
                        </li>
                      ))}
                    </ul>
                  </article>
                </TiltCard>
              </StaggerItem>
            ))}
          </Stagger>
        </section>


        {/* WORK */}
        <section id="work" className="bg-gradient-to-b from-white via-brand-soft/50 to-white">
          <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 lg:py-32">
            <div className="grid items-end gap-6 lg:grid-cols-2">
              <Reveal>
                <Eyebrow>Selected work</Eyebrow>
                <SectionTitle>
                  Brands we&apos;ve <span className="text-gradient">built and scaled</span>
                </SectionTitle>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="text-lg text-muted lg:pb-2">
                  From high-converting Shopify storefronts to performance campaigns measured in revenue, here is a
                  selection of the brands we partner with.
                </p>
              </Reveal>
            </div>
            <WorkGrid />
          </div>
        </section>

        {/* RESULTS */}
        <section id="results" className="noise-dark relative overflow-hidden text-white">
          <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 lg:py-32">
            <Reveal className="max-w-3xl">
              <Eyebrow light>Proven results</Eyebrow>
              <SectionTitle light>
                Growth you can <span className="text-gradient">measure in revenue</span>
              </SectionTitle>
              <p className="mt-5 text-lg text-white/65">
                We run campaigns with a strict focus on profitability and aggressive growth. The numbers speak for
                themselves.
              </p>
            </Reveal>
            <div className="mt-14 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
              {caseStudies.map((cs, idx) => (
                <Reveal key={cs.brand} delay={idx * 0.12}>
                  <TiltCard className="h-full rounded-[28px]" max={5}>
                    <article className="relative h-full overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.04] p-7 backdrop-blur sm:p-9">
                      <div aria-hidden className="bg-gradient-brand absolute -top-24 -right-24 h-56 w-56 rounded-full opacity-30 blur-3xl" />
                      <p className="relative text-xs font-semibold tracking-[0.2em] text-[#00c2ff] uppercase">{cs.tag}</p>
                      <h3 className="relative mt-3 font-display text-3xl font-black uppercase">{cs.brand}</h3>
                      <p className="relative mt-1 text-lg font-semibold text-white/90">{cs.headline}</p>
                      <div className={`relative mt-8 grid gap-4 ${cs.stats.length > 2 ? "grid-cols-2" : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-1"}`}>
                        {cs.stats.map((st) => (
                          <div
                            key={st.label}
                            className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition-colors duration-300 hover:border-[#00c2ff]/50 hover:bg-white/[0.08]"
                          >
                            <CountUp
                              value={st.value}
                              prefix={"prefix" in st ? st.prefix : ""}
                              suffix={st.suffix}
                              decimals={st.decimals}
                              className="text-gradient block font-display text-3xl font-black sm:text-4xl"
                            />
                            <p className="mt-1 text-sm text-white/60">{st.label}</p>
                          </div>
                        ))}
                      </div>
                      <p className="relative mt-6 text-[15px] leading-relaxed text-white/65">{cs.text}</p>
                    </article>
                  </TiltCard>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* CLIENT LOGOS */}
        <section id="clients" className="mx-auto max-w-6xl px-5 py-24 sm:px-8 lg:py-32">
          <Reveal className="mx-auto max-w-3xl text-center">
            <Eyebrow>Our clients</Eyebrow>
            <SectionTitle>
              Trusted by <span className="text-gradient">{brands.length}+ brands</span>
            </SectionTitle>
            <p className="mt-5 text-lg text-muted">
              From emerging startups to established players across {sectors.slice(0, -1).join(", ")} and{" "}
              {sectors[sectors.length - 1]}.
            </p>
          </Reveal>
          <LogoWall />
        </section>

        {/* FROM SCATTERED TO SORTED */}
        <section className="noise-dark relative overflow-hidden text-white">
          <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 lg:py-32">
            <Reveal className="mx-auto max-w-3xl text-center">
              <Eyebrow light>The difference</Eyebrow>
              <SectionTitle light>
                From scattered online <span className="text-gradient">to sorted and selling</span>
              </SectionTitle>
              <p className="mt-5 text-lg text-white/65">
                Most businesses juggle a slow website, random posts and ads nobody tracks. We bring it all into one clear
                system.
              </p>
            </Reveal>
            <div className="mt-16 grid items-center gap-8 lg:grid-cols-[1fr_auto_1fr]">
              <Reveal x={-40} y={0}>
                <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-3">
                  <Image
                    src="/img/chaos.webp"
                    alt="A phone buried in messages, cards and boxes, next to a tidy online store"
                    width={1000}
                    height={667}
                    className="h-auto w-full rounded-2xl"
                  />
                  <p className="px-3 pt-4 pb-2 text-sm font-semibold tracking-widest text-white/50 uppercase">Before</p>
                </div>
              </Reveal>
              <Reveal delay={0.2} className="flex justify-center">
                <span className="btn-gradient flex h-16 w-16 items-center justify-center rounded-full text-white lg:rotate-0">
                  <ArrowIcon className="h-7 w-7 rotate-90 lg:rotate-0" />
                </span>
              </Reveal>
              <Reveal x={40} y={0} delay={0.15}>
                <div className="overflow-hidden rounded-3xl border border-white/10 bg-white p-3">
                  <Image
                    src="/img/shopkeeper.webp"
                    alt="A happy shop owner stepping out of a phone showing their online store"
                    width={1000}
                    height={667}
                    className="blend h-auto w-full rounded-2xl"
                  />
                  <p className="px-3 pt-4 pb-2 text-sm font-semibold tracking-widest text-brand uppercase">After</p>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* WHO WE HELP */}
        <section id="who" className="mx-auto max-w-6xl px-5 py-24 sm:px-8 lg:py-32">
          <Reveal className="max-w-2xl">
            <Eyebrow>Who we help</Eyebrow>
            <SectionTitle>
              Built for <span className="text-gradient">every kind of business</span>
            </SectionTitle>
          </Reveal>
          <Stagger className="mt-14 grid gap-6 md:grid-cols-2">
            {industries.map((ind) => (
              <StaggerItem key={ind.title}>
                <div className="group relative flex h-full flex-col overflow-hidden rounded-3xl bg-gradient-to-br from-brand-soft via-white to-[#f1efff] p-2 transition-transform duration-500 hover:-translate-y-1.5">
                  <div className="relative aspect-[16/9] overflow-hidden rounded-[20px] bg-white">
                    <Image
                      src={ind.image}
                      alt=""
                      fill
                      sizes="(min-width: 768px) 540px, 90vw"
                      className="blend object-contain transition duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex items-start justify-between gap-4 p-6">
                    <div>
                      <h3 className="font-display text-xl font-extrabold">{ind.title}</h3>
                      <p className="mt-2 text-[15px] text-muted">{ind.text}</p>
                    </div>
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line bg-white text-brand transition-all duration-300 group-hover:rotate-[-45deg] group-hover:border-transparent group-hover:bg-brand group-hover:text-white">
                      <ArrowIcon className="h-5 w-5" />
                    </span>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </section>

        {/* FREE AUDIT */}
        <section id="audit" className="relative overflow-hidden bg-gradient-to-b from-white via-brand-soft/70 to-white">
          <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 py-24 sm:px-8 lg:grid-cols-2 lg:py-32">
            <Parallax distance={40} className="blend order-2 lg:order-1">
              <div className="relative">
                <Image
                  src="/img/checklist.webp"
                  alt="3D illustration of a checklist next to a plane ready for take-off"
                  width={1000}
                  height={667}
                  className="relative h-auto w-full"
                />
              </div>
            </Parallax>
            <div className="order-1 lg:order-2">
              <Reveal>
                <Eyebrow>Free growth audit</Eyebrow>
                <SectionTitle>
                  Find out what&apos;s <span className="text-gradient">holding you back</span>
                </SectionTitle>
                <p className="mt-5 text-lg text-muted">
                  Send us your website or Instagram link. We&apos;ll take an honest look and tell you what to fix first.
                  Here&apos;s what we check:
                </p>
              </Reveal>
              <Stagger className="mt-8 space-y-3">
                {auditIncludes.map((item, i) => (
                  <StaggerItem key={item.title}>
                    <div className="flex gap-4 rounded-2xl border border-transparent bg-white/70 p-4 transition-all hover:translate-x-1.5 hover:border-brand/25 hover:bg-white hover:shadow-[0_15px_40px_-20px_rgba(20,132,239,0.5)]">
                      <span className="btn-gradient flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-display text-sm font-bold text-white">
                        {i + 1}
                      </span>
                      <div>
                        <h3 className="font-semibold">{item.title}</h3>
                        <p className="text-[15px] text-muted">{item.text}</p>
                      </div>
                    </div>
                  </StaggerItem>
                ))}
              </Stagger>
              <Reveal delay={0.1} className="mt-9">
                <CtaButtons />
              </Reveal>
            </div>
          </div>
        </section>

        {/* PROCESS */}
        <section id="process" className="mx-auto max-w-6xl px-5 py-24 sm:px-8 lg:py-32">
          <Reveal className="max-w-2xl">
            <Eyebrow>How we work</Eyebrow>
            <SectionTitle>
              Four steps. <span className="text-gradient">No guesswork.</span>
            </SectionTitle>
          </Reveal>
          <ProgressLine className="mt-14 hidden lg:block" />
          <Stagger className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4" gap={0.15}>
            {process.map((p) => (
              <StaggerItem key={p.step}>
                <div className="group relative h-full overflow-hidden rounded-3xl border border-line bg-white p-7 transition-all duration-300 hover:-translate-y-2 hover:border-transparent hover:shadow-[0_30px_60px_-30px_rgba(106,92,255,0.5)]">
                  <div className="bg-gradient-brand absolute inset-x-0 top-0 h-1 origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100" />
                  <span className="text-gradient font-display text-6xl font-black opacity-30 transition-opacity group-hover:opacity-100">
                    {p.step}
                  </span>
                  <h3 className="mt-3 font-display text-xl font-extrabold uppercase">{p.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{p.text}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </section>

        {/* WHY US */}
        <section className="noise-dark text-white">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-24 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:py-32">
            <div>
              <Reveal>
                <Eyebrow light>Why Horizon Creative</Eyebrow>
                <SectionTitle light>
                  One team. <span className="text-gradient">Every piece</span> of your growth.
                </SectionTitle>
              </Reveal>
              <Reveal delay={0.15}>
                <TiltCard className="mt-10 rounded-3xl" max={10}>
                  <div className="rounded-3xl bg-white p-3">
                    <Image
                      src="/img/magnifier.webp"
                      alt="A magnifying glass checking an online store on a phone"
                      width={1000}
                      height={667}
                      className="h-auto w-full rounded-2xl"
                    />
                  </div>
                </TiltCard>
              </Reveal>
            </div>
            <Stagger className="grid gap-5 sm:grid-cols-2">
              {reasons.map((r) => (
                <StaggerItem key={r.title}>
                  <TiltCard className="h-full rounded-3xl">
                    <div className="h-full rounded-3xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur transition-colors duration-300 group-hover:border-[#00c2ff]/40 group-hover:bg-white/[0.07]">
                      <span className="bg-gradient-brand mb-5 block h-1 w-10 rounded transition-all duration-500 group-hover:w-20" />
                      <h3 className="font-display text-lg font-bold">{r.title}</h3>
                      <p className="mt-2 text-[15px] leading-relaxed text-white/65">{r.text}</p>
                    </div>
                  </TiltCard>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="mx-auto max-w-3xl px-5 py-24 sm:px-8 lg:py-32">
          <Reveal className="text-center">
            <Eyebrow>FAQ</Eyebrow>
            <SectionTitle>Questions, answered</SectionTitle>
          </Reveal>
          <Faq />
        </section>

        {/* FINAL CTA */}
        <section id="contact" className="px-5 pb-24 sm:px-8">
          <Reveal y={40}>
            <div className="bg-gradient-brand relative mx-auto max-w-6xl overflow-hidden rounded-[36px] px-6 py-16 text-center text-white sm:px-12 lg:py-24">
              <div aria-hidden className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full border-[40px] border-white/10" />
              <div aria-hidden className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full border-[50px] border-white/10" />
              <div aria-hidden className="pointer-events-none absolute top-1/2 left-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/10 blur-3xl" />
              <div className="relative">
                <p className="mb-5 inline-flex rounded-full bg-white/15 px-4 py-1.5 text-xs font-semibold tracking-[0.2em] uppercase">
                  Free growth audit
                </p>
                <h2 className="mx-auto max-w-3xl font-display text-4xl leading-[1.05] font-black tracking-tight uppercase sm:text-5xl lg:text-6xl">
                  Ready to grow your business?
                </h2>
                <p className="mx-auto mt-5 max-w-xl text-lg text-white/85">
                  Message us your website or Instagram link and we&apos;ll send you the three changes we&apos;d make first.
                  Free, no obligation.
                </p>
                <div className="mt-10">
                  <CtaButtons center light />
                </div>
                <div className="mt-10 flex flex-col items-center justify-center gap-4 text-sm font-semibold sm:flex-row sm:gap-8">
                  <a href={`mailto:${site.email}`} className="flex items-center gap-2 hover:underline">
                    <MailIcon className="h-4 w-4" />
                    {site.email}
                  </a>
                  <a href={`tel:${site.phoneE164}`} className="flex items-center gap-2 hover:underline">
                    <PhoneIcon className="h-4 w-4" />
                    {site.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-line bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 py-14 sm:px-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-xs">
            <Image src="/horizon-logo.png" alt="Horizon Creative" width={120} height={131} className="h-auto w-28" />
            <p className="mt-4 text-sm text-muted">
              Digital marketing agency from {site.location}, working with businesses in India and worldwide.
            </p>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-12 gap-y-3 text-sm">
            {nav.map((n) => (
              <a key={n.href} href={n.href} className="text-muted transition-colors hover:text-brand">
                {n.label}
              </a>
            ))}
            <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-brand">
              Instagram
            </a>
            <a href={site.facebook} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-brand">
              Facebook
            </a>
          </nav>
          <div className="text-sm">
            <a href={`mailto:${site.email}`} className="block font-semibold hover:text-brand">
              {site.email}
            </a>
            <a href={`tel:${site.phoneE164}`} className="mt-2 block font-semibold hover:text-brand">
              {site.phoneDisplay}
            </a>
          </div>
        </div>
        <div className="border-t border-line py-6 text-center text-xs text-muted">
          © Horizon Creative. All rights reserved.
        </div>
      </footer>

      {/* Floating WhatsApp button */}
      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="group fixed right-5 bottom-5 z-40 flex h-14 items-center gap-2 rounded-full bg-[#25D366] px-4 text-white shadow-[0_12px_30px_-8px_rgba(37,211,102,0.7)] transition-transform hover:scale-105"
      >
        <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-25" aria-hidden />
        <WhatsAppIcon className="relative h-7 w-7" />
        <span className="relative hidden max-w-0 overflow-hidden text-sm font-semibold whitespace-nowrap transition-all duration-300 group-hover:max-w-40 md:inline">
          Chat with us
        </span>
      </a>
    </>
  );
}
