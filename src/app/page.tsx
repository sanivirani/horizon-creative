import Image from "next/image";
import Header from "@/components/Header";
import AuditForm from "@/components/AuditForm";
import { auditIncludes, faqs, nav, process, reasons, services, site, whatsappLink } from "@/lib/site";

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-4 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.25em] text-brand uppercase">
      <span className="h-px w-8 bg-brand" />
      {children}
    </p>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-display text-3xl leading-[1.1] font-extrabold tracking-tight uppercase sm:text-4xl lg:text-5xl">
      {children}
    </h2>
  );
}

export default function Home() {
  return (
    <>
      <Header />
      <main id="top">
        {/* HERO */}
        <section className="relative overflow-hidden">
          <div className="arc-ring -top-40 -right-40 hidden h-[560px] w-[560px] border-[56px] opacity-[0.04] lg:block" />
          <div className="arc-ring -top-4 -right-4 hidden h-[288px] w-[288px] border-[28px] opacity-[0.04] lg:block" />
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 pt-10 pb-16 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:pt-16 lg:pb-24">
            <div>
              <p className="fade-up mb-6 inline-flex items-center gap-2 rounded-full bg-brand-soft px-4 py-2 text-xs font-semibold text-brand">
                <span className="h-2 w-2 rounded-full bg-brand" />
                Digital marketing agency · India & worldwide
              </p>
              <h1 className="fade-up fade-up-2 font-display text-[40px] leading-[1.02] font-black tracking-tight uppercase sm:text-6xl lg:text-[68px]">
                Get seen.
                <br />
                Get chosen.
                <br />
                <span className="text-brand">Get growing.</span>
              </h1>
              <p className="fade-up fade-up-3 mt-6 max-w-xl text-lg leading-relaxed text-muted">
                We build <strong className="font-semibold text-ink">brands</strong>,{" "}
                <strong className="font-semibold text-ink">websites and Shopify stores</strong>, and run the{" "}
                <strong className="font-semibold text-ink">social media and ads</strong> that bring businesses real
                customers. One team, from first impression to first sale.
              </p>
              <div className="fade-up fade-up-3 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#get-audit"
                  className="rounded-full bg-brand px-8 py-4 text-center font-display font-bold tracking-wide text-white uppercase transition hover:bg-brand-dark"
                >
                  Get a free growth audit
                </a>
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border-2 border-ink px-8 py-[14px] text-center font-semibold transition hover:bg-ink hover:text-white"
                >
                  WhatsApp us
                </a>
              </div>
            </div>
            <div className="relative">
              <Image
                src="/img/hero.webp"
                alt="3D illustration of a rocket launching from a laptop, surrounded by growth, idea and settings icons"
                width={1000}
                height={667}
                priority
                className="blend float h-auto w-full"
              />
            </div>
          </div>
        </section>

        {/* SERVICE STRIP */}
        <div className="hidden border-y border-line bg-ink py-5 text-white sm:block">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-8 gap-y-2 px-5 font-display text-sm font-bold tracking-widest uppercase sm:text-base">
            {services.map((s, i) => (
              <span key={s.title} className="flex items-center gap-8">
                {s.title}
                {i < services.length - 1 && <span className="text-brand">✦</span>}
              </span>
            ))}
          </div>
        </div>

        {/* SERVICES */}
        <section id="services" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
          <div className="max-w-2xl">
            <Eyebrow>What we do</Eyebrow>
            <SectionTitle>
              Everything your business needs to <span className="text-brand">grow online</span>
            </SectionTitle>
            <p className="mt-5 text-lg text-muted">
              Pick one service or let us run the whole thing. Either way, it all looks and sounds like one brand.
            </p>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <article
                key={s.title}
                className="group rounded-3xl border border-line bg-white p-7 transition hover:-translate-y-1 hover:border-brand/40 hover:shadow-[0_24px_60px_-30px_rgba(20,132,239,0.45)]"
              >
                <div className="relative mb-4 aspect-[16/10] overflow-hidden rounded-2xl bg-white">
                  <Image
                    src={s.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 320px, (min-width: 640px) 45vw, 90vw"
                    className="blend object-contain transition duration-500 group-hover:scale-105"
                  />
                </div>
                <h3 className="font-display text-xl font-extrabold">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{s.text}</p>
                <ul className="mt-5 space-y-2 border-t border-line pt-5">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-center gap-2.5 text-sm font-medium">
                      <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                      {p}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* FREE AUDIT INFO */}
        <section id="audit-info" className="bg-brand-soft/60">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:py-28">
            <div className="order-2 lg:order-1">
              <Image
                src="/img/checklist.webp"
                alt="3D illustration of a checklist next to a plane ready for take-off"
                width={1000}
                height={667}
                className="blend h-auto w-full"
              />
            </div>
            <div className="order-1 lg:order-2">
              <Eyebrow>Free growth audit</Eyebrow>
              <SectionTitle>
                Find out what&apos;s <span className="text-brand">holding you back</span>
              </SectionTitle>
              <p className="mt-5 text-lg text-muted">
                Before you spend on ads or a new website, let us take an honest look at what you already have. Here&apos;s
                what we check:
              </p>
              <ul className="mt-8 space-y-5">
                {auditIncludes.map((item, i) => (
                  <li key={item.title} className="flex gap-4">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand font-display text-sm font-bold text-white">
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="font-semibold">{item.title}</h3>
                      <p className="text-[15px] text-muted">{item.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <a
                href="#get-audit"
                className="mt-9 inline-flex rounded-full bg-ink px-8 py-4 font-display font-bold tracking-wide text-white uppercase transition hover:bg-brand"
              >
                Request my audit
              </a>
            </div>
          </div>
        </section>

        {/* PROCESS */}
        <section id="process" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
          <div className="max-w-2xl">
            <Eyebrow>How we work</Eyebrow>
            <SectionTitle>
              Four steps. <span className="text-brand">No guesswork.</span>
            </SectionTitle>
          </div>
          <ol className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((p) => (
              <li key={p.step} className="relative rounded-3xl border border-line p-7">
                <span className="font-display text-5xl font-black text-brand/15">{p.step}</span>
                <h3 className="mt-3 font-display text-xl font-extrabold uppercase">{p.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{p.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* WHY US */}
        <section className="bg-ink text-white">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:py-28">
            <div>
              <Eyebrow>Why Horizon Creative</Eyebrow>
              <h2 className="font-display text-3xl leading-[1.1] font-extrabold tracking-tight uppercase sm:text-4xl lg:text-5xl">
                One team. <span className="text-brand">Every piece</span> of your growth.
              </h2>
              <div className="mt-10 rounded-3xl bg-white p-4">
                <Image
                  src="/img/team.webp"
                  alt="3D puzzle pieces showing shopping, ads, design and video fitting together"
                  width={1000}
                  height={563}
                  className="blend h-auto w-full"
                />
              </div>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              {reasons.map((r) => (
                <div key={r.title} className="rounded-3xl border border-white/10 bg-white/[0.03] p-7">
                  <span className="mb-5 block h-1 w-10 rounded bg-brand" />
                  <h3 className="font-display text-lg font-bold">{r.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-white/65">{r.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="mx-auto max-w-3xl px-5 py-20 sm:px-8 lg:py-28">
          <div className="text-center">
            <Eyebrow>FAQ</Eyebrow>
            <SectionTitle>Questions, answered</SectionTitle>
          </div>
          <div className="mt-12 divide-y divide-line border-y border-line">
            {faqs.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-semibold [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line text-brand transition group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 pr-12 leading-relaxed text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* AUDIT FORM */}
        <section id="get-audit" className="relative overflow-hidden bg-brand-soft/60">
          <div className="arc-ring -bottom-48 -left-48 hidden h-[520px] w-[520px] border-[52px] opacity-[0.04] lg:block" />
          <div className="relative mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:py-28">
            <div>
              <Eyebrow>Free growth audit</Eyebrow>
              <SectionTitle>
                Let&apos;s grow <span className="text-brand">your business</span>
              </SectionTitle>
              <p className="mt-5 text-lg text-muted">
                Tell us a little about your business. We&apos;ll review it and send you the three changes we&apos;d make
                first, free.
              </p>
              <div className="mt-10 space-y-4">
                <a href={`mailto:${site.email}`} className="flex items-center gap-4 font-semibold hover:text-brand">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-brand">@</span>
                  {site.email}
                </a>
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 font-semibold hover:text-brand"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-brand">☏</span>
                  {site.phoneDisplay} (WhatsApp)
                </a>
              </div>
            </div>
            <AuditForm />
          </div>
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
              <a key={n.href} href={n.href} className="text-muted hover:text-brand">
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

      {/* Floating WhatsApp button on mobile */}
      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="fixed right-4 bottom-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg md:hidden"
      >
        <svg viewBox="0 0 24 24" className="h-7 w-7 fill-current" aria-hidden="true">
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 4.54 0 8.24 3.7 8.24 8.24 0 4.55-3.7 8.24-8.24 8.24Zm4.52-6.17c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.16.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.16-.48-.29Z" />
        </svg>
      </a>
    </>
  );
}
