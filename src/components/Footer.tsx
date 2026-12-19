"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { emailLink, nav, site, whatsappLink } from "@/lib/site";
import { FacebookIcon, InstagramIcon, LinkedInIcon, MailIcon, PhoneIcon, WhatsAppIcon } from "./icons";

export default function Footer() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  // 0 when the big-logo stage enters the viewport, 1 when it has scrolled out the top
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const bigScale = useTransform(scrollYProgress, [0, 0.4, 0.85], [0.7, 1, 0.5]);
  const bigOpacity = useTransform(scrollYProgress, [0, 0.25, 0.55, 0.8], [0, 1, 1, 0]);
  const bigY = useTransform(scrollYProgress, [0.4, 0.9], ["0%", "45%"]);

  return (
    <div className="relative bg-white">
      {/* Big logo stage */}
      <div ref={ref} className="relative flex h-[60vh] min-h-[360px] items-center justify-center overflow-hidden sm:h-[70vh]">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_60%,rgba(20,132,239,0.12),transparent_60%)]" />
        <motion.div
          style={reduce ? undefined : { scale: bigScale, opacity: bigOpacity, y: bigY }}
          className="relative flex flex-col items-center px-6 text-center"
        >
          <Image
            src="/horizon-logo.png"
            alt="Horizon Creative"
            width={634}
            height={691}
            className="h-auto w-48 sm:w-64 lg:w-80"
          />
          <p className="mt-6 max-w-xl font-display text-lg font-bold tracking-tight text-ink/80 uppercase sm:text-2xl">
            Building brands that <span className="text-gradient">grow beyond the horizon</span>
          </p>
        </motion.div>
      </div>

      {/* Footer */}
      <footer className="relative border-t border-line bg-white">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 28, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ amount: 0.6 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <Image src="/horizon-logo.png" alt="Horizon Creative" width={160} height={174} className="h-auto w-32" />
            <p className="mt-5 max-w-xs text-base leading-relaxed text-muted">
              A full-service digital growth agency from {site.location}, partnering with brands across India and
              worldwide.
            </p>
          </motion.div>

          <div>
            <h3 className="font-display text-sm font-bold tracking-[0.2em] text-ink uppercase">Explore</h3>
            <ul className="mt-5 space-y-3">
              {nav.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="text-base text-muted transition-colors hover:text-brand">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold tracking-[0.2em] text-ink uppercase">Follow us</h3>
            <ul className="mt-5 space-y-3">
              {[
                { href: site.instagram, label: "Instagram", Icon: InstagramIcon },
                { href: site.facebook, label: "Facebook", Icon: FacebookIcon },
                { href: site.linkedin, label: "LinkedIn", Icon: LinkedInIcon },
              ].map(({ href, label, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-3 text-base text-muted transition-colors hover:text-brand"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-transparent group-hover:bg-gradient-brand group-hover:text-white group-hover:shadow-lg group-hover:shadow-brand/30">
                      <Icon className="h-4 w-4" />
                    </span>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold tracking-[0.2em] text-ink uppercase">Get in touch</h3>
            <ul className="mt-5 space-y-3">
              <li>
                <a href={emailLink} className="inline-flex items-center gap-2.5 text-base font-semibold hover:text-brand">
                  <MailIcon className="h-5 w-5 text-brand" /> {site.email}
                </a>
              </li>
              <li>
                <a href={`tel:${site.phoneE164}`} className="inline-flex items-center gap-2.5 text-base font-semibold hover:text-brand">
                  <PhoneIcon className="h-5 w-5 text-brand" /> {site.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gradient mt-2 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white"
                >
                  <WhatsAppIcon className="h-4 w-4" /> Chat on WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-line">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-5 pt-6 pb-24 text-center text-sm text-muted sm:px-8 lg:flex-row lg:pb-6 lg:text-left">
            <span>© Horizon Creative. All rights reserved.</span>
            <span>Branding · Websites · Performance Marketing · Content</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
