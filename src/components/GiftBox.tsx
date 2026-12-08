"use client";

import { useState, type ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { Gift, Sparkles, Flower2 } from "lucide-react";
import { FaHeart } from "react-icons/fa";
import CuteButton from "./CuteButton";
import { PAGE_4_CONTENT } from "@/data/content";
import { GIFT_LOVE_LETTER } from "@/data/letters";

export default function GiftBox({ children }: { children: ReactNode }) {
  const [opened, setOpened] = useState(false);
  const [openingAnim, setOpeningAnim] = useState(false);

  const handleOpenGift = () => {
    if (opened || openingAnim) return;
    setOpeningAnim(true);

    if (
      typeof window !== "undefined" &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      confetti({
        particleCount: 80,
        spread: 80,
        origin: { y: 0.52 },
        colors: ["#E99AAF", "#F6C9D5", "#FCE4EC", "#FFF9F0", "#F7D9A8"],
      });
      window.setTimeout(() => {
        confetti({
          particleCount: 45,
          angle: 60,
          spread: 55,
          origin: { x: 0.15, y: 0.65 },
          colors: ["#E99AAF", "#F6C9D5", "#FFF9F0"],
        });
        confetti({
          particleCount: 45,
          angle: 120,
          spread: 55,
          origin: { x: 0.85, y: 0.65 },
          colors: ["#E99AAF", "#F6C9D5", "#FFF9F0"],
        });
      }, 250);
    }

    window.setTimeout(() => {
      setOpened(true);
    }, 520);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 pt-8 pb-6 sm:px-6 sm:pt-12">
      {/* Opening / Revealed Gift Hero */}
      <motion.div
        layout
        className="relative overflow-hidden rounded-[2.2rem] border border-babypink bg-gradient-to-b from-white via-softpink/45 to-cream p-6 text-center shadow-kawaii sm:p-10"
      >
        <AnimatePresence mode="wait">
          {!opened ? (
            <motion.div
              key="closed-gift"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.45 }}
              className="flex flex-col items-center"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full border border-babypink bg-white px-4 py-1 text-xs font-semibold text-brown shadow-sm">
                <Gift className="h-3.5 w-3.5 text-rose" />
                <span>Chhota Sa Surprise</span>
              </span>

              <h1 className="mt-4 font-heading text-3xl font-semibold text-darktext sm:text-4xl">
                {PAGE_4_CONTENT.openingHeading}
              </h1>
              <p className="mt-2 max-w-md text-sm text-brown sm:text-base">
                {PAGE_4_CONTENT.openingSubtitle}
              </p>

              {/* Wrapped Pink Gift Box */}
              <motion.div
                onClick={handleOpenGift}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleOpenGift();
                  }
                }}
                aria-label="Wrapped pink gift box, click to open"
                whileHover={{ scale: 1.05, rotate: [-1, 1.5, -1, 0] }}
                whileTap={{ scale: 0.96 }}
                className="relative my-8 cursor-pointer select-none"
              >
                <Sparkles className="absolute -left-7 -top-4 h-6 w-6 text-rose animate-twinkle" />
                <Sparkles
                  className="absolute -right-7 top-4 h-5 w-5 text-rose/80 animate-twinkle"
                  style={{ animationDelay: "0.9s" }}
                />

                {/* Bow & Lid lift together on open */}
                <motion.div
                  animate={
                    openingAnim
                      ? { y: -42, rotate: -14, opacity: 0 }
                      : { y: 0, rotate: 0, opacity: 1 }
                  }
                  transition={{ duration: 0.5, ease: "easeOut" }}
                >
                  {/* Bow */}
                  <div className="relative mx-auto flex w-28 justify-center">
                    <div className="h-7 w-12 -rotate-12 rounded-full border-4 border-[#DF7B96] bg-[#F6C9D5]" />
                    <div className="-ml-2 h-7 w-12 rotate-12 rounded-full border-4 border-[#DF7B96] bg-[#F6C9D5]" />
                    <div className="absolute top-3 h-5 w-5 rounded-full border-2 border-[#DF7B96] bg-white shadow-sm" />
                  </div>

                  {/* Box Lid */}
                  <div className="relative z-10 mx-auto -mt-1 h-8 w-44 rounded-2xl border-2 border-[#E693AA] bg-gradient-to-r from-[#F6C9D5] via-[#FCE4EC] to-[#F6C9D5] shadow-md">
                    <div className="mx-auto h-full w-7 bg-[#E99AAF]" />
                  </div>
                </motion.div>

                {/* Box Base */}
                <div className="relative mx-auto -mt-1 flex h-32 w-40 items-center justify-center rounded-b-3xl border-2 border-t-0 border-[#E693AA] bg-gradient-to-b from-[#FCE4EC] to-[#F6C9D5] shadow-kawaii">
                  <div className="absolute inset-y-0 w-7 bg-[#E99AAF]" />
                  <div className="absolute inset-x-0 h-6 bg-[#E99AAF]/85" />
                  <span className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white text-rose shadow">
                    <FaHeart className="h-4 w-4" />
                  </span>
                </div>
              </motion.div>

              <CuteButton onClick={handleOpenGift} variant="primary">
                {PAGE_4_CONTENT.openButton}
              </CuteButton>
            </motion.div>
          ) : (
            <motion.div
              key="opened-gift"
              initial={{ opacity: 0, scale: 0.92, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              className="flex flex-col items-center"
            >
              <div className="mb-3 flex items-center gap-2 text-rose">
                <Flower2 className="h-6 w-6 animate-float-slow" />
                <FaHeart className="h-5 w-5 animate-bounce" />
                <Flower2 className="h-6 w-6 animate-float-slow" />
              </div>

              <span className="inline-flex items-center gap-1.5 rounded-full bg-softpink px-4 py-1 text-xs font-semibold text-darktext">
                {PAGE_4_CONTENT.revealedBadge}
              </span>

              <h1 className="mt-3 font-heading text-3xl font-semibold text-darktext sm:text-4xl">
                {PAGE_4_CONTENT.revealedHeading}
              </h1>
              <p className="mt-2 max-w-lg text-sm text-brown sm:text-base">
                {PAGE_4_CONTENT.revealedIntro}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Revealed Gift Sections */}
      <AnimatePresence>
        {opened && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-10 space-y-12"
          >
            {/* A. A Little Love Letter */}
            <section className="paper-letter relative mx-auto max-w-2xl rounded-[2rem] px-6 py-8 sm:px-10 sm:py-10">
              <div className="mb-4 flex items-center justify-between border-b border-babypink/70 pb-3">
                <span className="rounded-full bg-softpink px-3 py-1 text-xs font-bold uppercase tracking-wider text-brown">
                  A · {GIFT_LOVE_LETTER.title}
                </span>
                <FaHeart className="h-4 w-4 text-rose" />
              </div>

              <div className="space-y-4 font-hand text-2xl leading-relaxed text-darktext sm:text-[27px]">
                {GIFT_LOVE_LETTER.lines.map((line, i) => (
                  <p key={i} className={i === 0 ? "font-bold text-brown" : ""}>
                    {line}
                  </p>
                ))}
              </div>

              <p className="mt-6 text-right font-hand text-2xl font-semibold text-rose">
                {GIFT_LOVE_LETTER.signature}
              </p>
            </section>

            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
