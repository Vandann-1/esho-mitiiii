"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaHeart } from "react-icons/fa";
import { Pause, Play, Sparkles } from "lucide-react";
import CuteButton from "./CuteButton";
import { PAGE_2_CONTENT } from "@/data/content";

interface TinyHeart {
  id: number;
  x: number;
  y: number;
}

export default function SorryAnimation() {
  const [bowCount, setBowCount] = useState(0);
  const [isBowing, setIsBowing] = useState(false);
  const [apologyIndex, setApologyIndex] = useState<number | null>(null);
  const [hearts, setHearts] = useState<TinyHeart[]>([]);
  const [videoPlaying, setVideoPlaying] = useState(true);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const releaseHearts = () => {
    const batch: TinyHeart[] = Array.from({ length: 10 }, (_, idx) => ({
      id: Date.now() + idx + Math.random(),
      x: (Math.random() - 0.5) * 200,
      y: -50 - Math.random() * 140,
    }));
    setHearts(batch);
  };

  const handleMaafClick = () => {
    setBowCount((c) => c + 1);
    setIsBowing(true);
    releaseHearts();
    window.setTimeout(() => setIsBowing(false), 1100);
  };

  const handleAnotherSorry = () => {
    setApologyIndex((prev) =>
      prev === null ? 0 : (prev + 1) % PAGE_2_CONTENT.dynamicApologies.length
    );
    releaseHearts();
  };

  const toggleVideo = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => {});
      setVideoPlaying(true);
    } else {
      vid.pause();
      setVideoPlaying(false);
    }
  };

  const currentDynamicSorry =
    apologyIndex !== null ? PAGE_2_CONTENT.dynamicApologies[apologyIndex] : null;

  return (
    <section className="mx-auto max-w-4xl px-4 pt-8 pb-6 sm:px-6 sm:pt-12">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
        className="text-center"
      >
        <span className="inline-flex items-center gap-1.5 rounded-full border border-babypink bg-white/90 px-4 py-1 text-xs font-semibold text-brown shadow-sm">
          <Sparkles className="h-3.5 w-3.5 text-rose" />
          <span>Dil Se Maafi</span>
        </span>

        <h1 className="mt-4 font-heading text-3xl font-semibold text-darktext sm:text-5xl">
          {PAGE_2_CONTENT.heading}
        </h1>
        <p className="mt-2 font-hand text-2xl text-rose sm:text-3xl">
          {PAGE_2_CONTENT.subheading}
        </p>
      </motion.div>

      {/* Media showcase: Sorry Bear Illustration + Looping Sorry Video */}
      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
        {/* Uploaded Sorry Bear Illustration */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="relative flex flex-col items-center rounded-[2rem] border border-babypink/80 bg-white/95 p-4 shadow-kawaii sm:p-5"
        >
          <motion.div
            animate={
              isBowing
                ? {
                    rotate: [0, 12, 16, 12, 0],
                    y: [0, 10, 14, 10, 0],
                    scale: [1, 0.97, 0.96, 0.98, 1],
                  }
                : { rotate: 0, y: 0, scale: 1 }
            }
            transition={{ duration: 0.95, ease: "easeInOut" }}
            className="relative aspect-square w-full max-w-[300px] overflow-hidden rounded-3xl bg-[#1D2B44]/5"
          >
            <img
              src="/assets/sorry-bear.webp"
              alt="Cute brown bear standing at the door holding a paper saying SORRY and a flower"
              className="h-full w-full object-contain"
            />
          </motion.div>

          <AnimatePresence>
            {isBowing && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -6, scale: 0.95 }}
                className="mt-3 rounded-full bg-softpink px-4 py-1 text-xs font-semibold text-darktext shadow-sm"
              >
                {PAGE_2_CONTENT.bowBadge}
              </motion.div>
            )}
          </AnimatePresence>

          <p className="mt-3 text-center font-hand text-lg text-brown">
            {PAGE_2_CONTENT.bearCaption}
          </p>
        </motion.div>

        {/* Uploaded Looping Sorry Video */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.2 }}
          className="relative flex flex-col items-center justify-between rounded-[2rem] border border-babypink/80 bg-cream/95 p-4 shadow-kawaii sm:p-5"
        >
          <div className="relative flex aspect-square w-full max-w-[300px] items-center justify-center overflow-hidden rounded-3xl border border-babypink/60 bg-white">
            <video
              ref={videoRef}
              src="/assets/sorry-animation.mp4"
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              aria-label="Animated character with repeating Sorry sorry message"
              className="h-full w-full object-contain"
            />
            <button
              type="button"
              onClick={toggleVideo}
              aria-label={videoPlaying ? "Pause sorry animation" : "Play sorry animation"}
              className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full border border-babypink bg-white/90 text-darktext shadow-sm transition hover:bg-softpink"
            >
              {videoPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            </button>
          </div>

          <p className="mt-3 text-center font-hand text-lg text-brown">
            {PAGE_2_CONTENT.videoCaption}
          </p>
        </motion.div>
      </div>

      {/* Interactive Cute Apology Buttons & Dynamic Messages */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.25 }}
        className="relative mt-8 rounded-[2rem] border border-babypink/80 bg-white/90 p-6 text-center shadow-card sm:p-8"
      >
        {/* Burst hearts container */}
        <div className="pointer-events-none absolute inset-x-0 top-1/2 flex justify-center">
          <AnimatePresence>
            {hearts.map((h) => (
              <motion.span
                key={h.id}
                initial={{ opacity: 1, x: 0, y: 0, scale: 0.5 }}
                animate={{ opacity: 0, x: h.x, y: h.y, scale: 1.15 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9, ease: "easeOut" }}
                className="absolute text-rose"
              >
                <FaHeart className="h-4 w-4" />
              </motion.span>
            ))}
          </AnimatePresence>
        </div>

        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
          <CuteButton onClick={handleMaafClick} variant="primary" className="w-full sm:w-auto">
            {PAGE_2_CONTENT.primaryButton}
          </CuteButton>

          <CuteButton
            onClick={handleAnotherSorry}
            variant="secondary"
            className="w-full sm:w-auto"
          >
            {PAGE_2_CONTENT.secondaryButton}
          </CuteButton>
        </div>

        {/* Gentle message after clicking "Maaf Kar De? 🥺" */}
        <AnimatePresence mode="wait">
          {bowCount > 0 && (
            <motion.div
              key={`bow-${bowCount}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.35 }}
              className="mx-auto mt-5 max-w-xl rounded-2xl border border-softpink bg-blushbg px-5 py-3.5 text-sm font-medium text-darktext"
            >
              {PAGE_2_CONTENT.maafClickMessage}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Dynamic message after clicking "Ek baar aur sorry bolu?" */}
        <AnimatePresence mode="wait">
          {currentDynamicSorry && (
            <motion.div
              key={`dyn-${apologyIndex}`}
              initial={{ opacity: 0, scale: 0.94, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -6 }}
              transition={{ type: "spring", stiffness: 320, damping: 24 }}
              className="mx-auto mt-4 inline-flex items-center gap-2 rounded-full border border-babypink bg-softpink/65 px-5 py-2 font-heading text-base font-medium text-darktext shadow-sm"
            >
              <span>🐻</span>
              <span>{currentDynamicSorry}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
