"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, ArrowRight, Eye } from "lucide-react";
import { FaHeart } from "react-icons/fa";
import CuteButton from "./CuteButton";
import { NAV_STEPS, PAGE_1_CONTENT, SITE_META } from "@/data/content";

interface BurstHeart {
  id: number;
  x: number;
  y: number;
  scale: number;
  rotate: number;
}

export default function PandaHero() {
  const router = useRouter();
  const [waving, setWaving] = useState(false);
  const [showPeek, setShowPeek] = useState(false);
  const [burstHearts, setBurstHearts] = useState<BurstHeart[]>([]);

  const triggerHeartBurst = () => {
    const batch: BurstHeart[] = Array.from({ length: 16 }, (_, i) => ({
      id: Date.now() + i,
      x: (Math.random() - 0.5) * 260,
      y: -60 - Math.random() * 190,
      scale: 0.7 + Math.random() * 0.9,
      rotate: (Math.random() - 0.5) * 50,
    }));
    setBurstHearts(batch);
  };

  const handleLetsGo = () => {
    if (waving) return;
    setWaving(true);
    triggerHeartBurst();
    window.setTimeout(() => {
      router.push("/sorry");
    }, 850);
  };

  const handlePeek = () => {
    setShowPeek((prev) => !prev);
  };

  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-blushbg via-softpink/55 to-cream px-4 py-12 pb-20 sm:px-6">
      {/* Soft pink decorative clouds */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-16 top-12 h-40 w-64 rounded-full bg-white/75 blur-2xl animate-cloud-drift"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 top-28 h-44 w-72 rounded-full bg-softpink/80 blur-2xl animate-cloud-drift"
        style={{ animationDelay: "-4s" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 left-1/4 h-36 w-72 rounded-full bg-white/70 blur-2xl"
      />

      {/* Twinkling sparkles */}
      <Sparkles
        aria-hidden="true"
        className="pointer-events-none absolute left-[12%] top-[18%] h-5 w-5 text-rose/65 animate-twinkle"
      />
      <Sparkles
        aria-hidden="true"
        className="pointer-events-none absolute right-[14%] top-[22%] h-6 w-6 text-rose/60 animate-twinkle"
        style={{ animationDelay: "1.1s" }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-2xl flex-col items-center text-center">
        {/* Top pill badge */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-5 inline-flex items-center gap-2 rounded-full border border-babypink bg-white/90 px-4 py-1.5 text-xs font-semibold text-brown shadow-sm"
        >
          <span>✨</span>
          <span>{SITE_META.subtitle}</span>
        </motion.div>

        {/* Uploaded Hello Panda Illustration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={
            waving
              ? {
                  opacity: 1,
                  scale: [1, 1.07, 1.02, 1.08, 1],
                  rotate: [0, -6, 6, -4, 0],
                  y: [0, -14, -4, -10, 0],
                }
              : { opacity: 1, scale: 1 }
          }
          transition={
            waving
              ? { duration: 0.8, ease: "easeInOut" }
              : { duration: 0.65, ease: [0.22, 1, 0.36, 1] }
          }
          className="relative mb-6"
        >
          {/* Floating heart burst on click */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <AnimatePresence>
              {burstHearts.map((heart) => (
                <motion.span
                  key={heart.id}
                  initial={{ opacity: 1, x: 0, y: 0, scale: 0.4 }}
                  animate={{
                    opacity: 0,
                    x: heart.x,
                    y: heart.y,
                    scale: heart.scale,
                    rotate: heart.rotate,
                  }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.9, ease: "easeOut" }}
                  className="absolute text-rose"
                >
                  <FaHeart className="h-5 w-5" />
                </motion.span>
              ))}
            </AnimatePresence>
          </div>

          <div
            onClick={triggerHeartBurst}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                triggerHeartBurst();
              }
            }}
            aria-label="Cute panda saying Hello with a heart"
            className="group relative mx-auto cursor-pointer rounded-[2rem] border-2 border-white bg-white p-3 shadow-kawaii transition hover:shadow-xl sm:p-4"
          >
            <div className="animate-gentle-bounce relative flex h-64 w-52 items-center justify-center overflow-hidden rounded-[1.5rem] bg-white sm:h-72 sm:w-56">
              <img
                src="/assets/hello-panda.webp"
                alt="White panda peeking and saying Hello with a little pink heart"
                className="h-full w-full object-contain"
              />
            </div>
            <span className="mt-2 inline-block font-hand text-lg text-brown/85">
              {waving ? "Yay! Chalo Muskki ♡" : "tap panda for tiny hearts ♡"}
            </span>
          </div>
        </motion.div>

        {/* Headings & Text */}
        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.55 }}
          className="font-heading text-4xl font-semibold tracking-tight text-darktext sm:text-5xl"
        >
          {PAGE_1_CONTENT.heading}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.55 }}
          className="mt-3 font-hand text-2xl text-brown sm:text-3xl"
        >
          {PAGE_1_CONTENT.line1}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.55 }}
          className="mt-2 max-w-md text-base font-medium text-darktext/85 sm:text-lg"
        >
          {PAGE_1_CONTENT.line2}
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.55 }}
          className="mt-7 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row"
        >
          <CuteButton
            onClick={handleLetsGo}
            variant="primary"
            className="w-full sm:w-auto sm:min-w-[200px]"
          >
            <span>{waving ? "Chalo Muskki... ♡" : PAGE_1_CONTENT.primaryButton}</span>
            <ArrowRight className="h-4 w-4" />
          </CuteButton>

          <CuteButton
            onClick={handlePeek}
            variant="secondary"
            className="w-full sm:w-auto sm:min-w-[180px]"
          >
            <Eye className="h-4 w-4 text-rose" />
            <span>{PAGE_1_CONTENT.secondaryButton}</span>
          </CuteButton>
        </motion.div>

        {/* Playful subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="mt-5 rounded-full bg-white/75 px-4 py-1.5 text-xs font-semibold text-brown/90 shadow-sm sm:text-sm"
        >
          ⚠️ {PAGE_1_CONTENT.playfulSubtitle}
        </motion.p>

        {/* Interactive Preview Panel when "Thoda sa dekhu?" is clicked */}
        <AnimatePresence>
          {showPeek && (
            <motion.div
              initial={{ opacity: 0, height: 0, y: 12 }}
              animate={{ opacity: 1, height: "auto", y: 0 }}
              exit={{ opacity: 0, height: 0, y: 8 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="mt-7 w-full overflow-hidden"
            >
              <div className="glass-kawaii rounded-3xl p-5 text-left shadow-card sm:p-6">
                <div className="mb-4 text-center">
                  <h2 className="font-heading text-lg font-semibold text-darktext">
                    {PAGE_1_CONTENT.peekTitle}
                  </h2>
                  <p className="mt-1 text-xs text-brown/85 sm:text-sm">
                    {PAGE_1_CONTENT.peekSubtitle}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {NAV_STEPS.map((stop) => (
                    <Link
                      key={stop.path}
                      href={stop.path}
                      className="flex items-center gap-3 rounded-2xl border border-babypink/70 bg-white/90 px-4 py-3 transition hover:-translate-y-0.5 hover:border-rose hover:bg-softpink/40"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-softpink text-lg">
                        {stop.emoji}
                      </span>
                      <div className="min-w-0">
                        <p className="font-heading text-sm font-semibold text-darktext">
                          {stop.step}. {stop.label}
                        </p>
                        <p className="truncate text-xs text-brown/80">{stop.subtitle}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer credit */}
        <p className="mt-8 text-xs font-medium text-brown/70">
          {SITE_META.credit}
        </p>
      </div>
    </section>
  );
}
