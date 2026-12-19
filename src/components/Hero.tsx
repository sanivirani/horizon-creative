"use client";

import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { emailLink, heroChips, whatsappLink } from "@/lib/site";
import { Magnetic } from "./motion";
import { WhatsAppIcon, MailIcon } from "./icons";

const ease = [0.22, 1, 0.36, 1] as const;
const lines = [
  { text: "Get seen.", gradient: false },
  { text: "Get chosen.", gradient: false },
  { text: "Get growing.", gradient: true },
];

const chipPos = [
  "left-[2%] top-[8%]",
  "right-[4%] top-[2%]",
  "right-[-2%] top-[46%]",
  "left-[-4%] top-[52%]",
  "left-[18%] bottom-[2%]",
  "right-[14%] bottom-[6%]",
];

export default function Hero() {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 15 });
  const sy = useSpring(my, { stiffness: 60, damping: 15 });
  const imgX = useTransform(sx, (v) => v * 24);
  const imgY = useTransform(sy, (v) => v * 18);
  const chipX = useTransform(sx, (v) => v * -40);
  const chipY = useTransform(sy, (v) => v * -30);
  const blobX = useTransform(sx, (v) => v * 60);
  const blobY = useTransform(sy, (v) => v * 40);

  return (
    <section
      className="relative overflow-hidden"
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== "mouse") return;
        mx.set(e.clientX / window.innerWidth - 0.5);
        my.set(e.clientY / window.innerHeight - 0.5);
      }}
    >
      {/* Animated gradient blobs */}
      <motion.div aria-hidden style={reduce ? undefined : { x: blobX, y: blobY }} className="pointer-events-none absolute inset-0">
        <div className="blob blob-1" />
        <div className="blob blob-2" />
        <div className="blob blob-3" />
      </motion.div>
      <div aria-hidden className="grid-fade pointer-events-none absolute inset-0" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pt-12 pb-20 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:pt-20 lg:pb-28">
        <div>
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="mb-7 inline-flex items-center gap-2 rounded-full border border-brand/20 bg-white/70 px-4 py-2 text-xs font-semibold text-brand backdrop-blur"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand" />
            </span>
            Digital marketing agency · India & worldwide
          </motion.p>

          <h1 className="font-display text-[42px] leading-[1.02] font-black tracking-tight uppercase sm:text-6xl lg:text-[70px]">
            {lines.map((line, i) => (
              <span key={line.text} className="block overflow-hidden pb-1">
                <motion.span
                  className={`block ${line.gradient ? "text-gradient" : ""}`}
                  initial={reduce ? false : { y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.8, ease, delay: 0.15 + i * 0.12 }}
                >
                  {line.text}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.55 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-muted"
          >
            We build <strong className="font-semibold text-ink">brands</strong>,{" "}
            <strong className="font-semibold text-ink">websites and Shopify stores</strong>, and run the{" "}
            <strong className="font-semibold text-ink">social media and ads</strong> that bring businesses real
            customers. One team, from first impression to first sale.
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.7 }}
            className="mt-9 flex flex-col gap-3 sm:flex-row"
          >
            <Magnetic
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gradient inline-flex items-center justify-center gap-2.5 rounded-full px-8 py-4 font-display font-bold tracking-wide text-white uppercase"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Chat on WhatsApp
            </Magnetic>
            <Magnetic
              href={emailLink}
              className="inline-flex items-center justify-center gap-2.5 rounded-full border-2 border-ink bg-white/60 px-8 py-[14px] font-semibold backdrop-blur transition-colors hover:bg-ink hover:text-white"
            >
              <MailIcon className="h-5 w-5" />
              Email us
            </Magnetic>
          </motion.div>
          <motion.p
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="mt-4 text-sm text-muted"
          >
            Ask for a <span className="font-semibold text-brand">free growth audit</span>. No obligation.
          </motion.p>
        </div>

        <div className="relative">
          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.9, rotate: -3 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, ease, delay: 0.3 }}
            style={reduce ? undefined : { x: imgX, y: imgY }}
            className="blend"
          >
            <Image
              src="/img/hero.webp"
              alt="3D illustration of a rocket launching from a laptop, surrounded by growth, idea and settings icons"
              width={1000}
              height={667}
              priority
              className="float relative h-auto w-full"
            />
          </motion.div>
          <motion.div aria-hidden style={reduce ? undefined : { x: chipX, y: chipY }} className="absolute inset-0 hidden sm:block">
            {heroChips.map((chip, i) => (
              <motion.span
                key={chip}
                initial={reduce ? false : { opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.9 + i * 0.1, type: "spring", stiffness: 260, damping: 16 }}
                className={`chip absolute ${chipPos[i]}`}
                style={{ animationDelay: `${i * 0.6}s` }}
              >
                {chip}
              </motion.span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
