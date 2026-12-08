"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles } from "lucide-react";
import { WISH_GARDEN } from "@/data/wishes";

function CuteFlowerSvg({
  petalColor,
  centerColor,
  bloomed,
}: {
  petalColor: string;
  centerColor: string;
  bloomed: boolean;
}) {
  return (
    <motion.svg
      viewBox="0 0 80 80"
      className="h-16 w-16"
      animate={bloomed ? { scale: [1, 1.15, 1.06], rotate: [0, 14, 0] } : { scale: 1, rotate: 0 }}
      transition={{ duration: 0.55 }}
    >
      {[0, 60, 120, 180, 240, 300].map((angle) => (
        <ellipse
          key={angle}
          cx="40"
          cy="22"
          rx="11"
          ry="16"
          fill={petalColor}
          stroke="#E99AAF"
          strokeWidth="1.2"
          transform={`rotate(${angle} 40 40)`}
        />
      ))}
      <circle
        cx="40"
        cy="40"
        r="11"
        fill={centerColor}
        stroke="#E99AAF"
        strokeWidth="1.5"
      />
    </motion.svg>
  );
}

export default function WishGarden() {
  const [bloomedIds, setBloomedIds] = useState<string[]>([]);

  const toggleBloom = (id: string) => {
    setBloomedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const allBloomed = bloomedIds.length === WISH_GARDEN.length;

  return (
    <section className="rounded-[2.2rem] border border-babypink/80 bg-white/90 p-6 shadow-card sm:p-9">
      <div className="flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
        <div>
          <span className="inline-block rounded-full bg-softpink px-3 py-1 text-xs font-bold uppercase tracking-wider text-brown">
            B · A Wish Garden
          </span>
          <h2 className="mt-2 font-heading text-2xl font-semibold text-darktext sm:text-3xl">
            Tap Each Flower For A Wish 🌸
          </h2>
        </div>

        <button
          type="button"
          onClick={() =>
            setBloomedIds(allBloomed ? [] : WISH_GARDEN.map((w) => w.id))
          }
          className="inline-flex items-center gap-1.5 rounded-full border border-babypink bg-cream px-4 py-2 text-xs font-semibold text-brown shadow-sm transition hover:bg-softpink/70"
        >
          <Sparkles className="h-3.5 w-3.5 text-rose" />
          <span>{allBloomed ? "Close all petals" : "Bloom all flowers"}</span>
        </button>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {WISH_GARDEN.map((item) => {
          const isBloomed = bloomedIds.includes(item.id);
          return (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => toggleBloom(item.id)}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.98 }}
              aria-expanded={isBloomed}
              className={`flex flex-col items-center rounded-3xl border p-5 text-center transition ${
                isBloomed
                  ? "border-rose bg-gradient-to-b from-softpink/45 to-white shadow-kawaii"
                  : "border-babypink/75 bg-blushbg/70 hover:border-rose/70 hover:bg-white"
              }`}
            >
              <CuteFlowerSvg
                petalColor={item.petalColor}
                centerColor={item.centerColor}
                bloomed={isBloomed}
              />

              <span className="mt-2 text-xs font-semibold text-brown/80">
                {item.flowerName}
              </span>

              <AnimatePresence mode="wait">
                {isBloomed ? (
                  <motion.div
                    key="open"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    className="mt-2 space-y-1.5"
                  >
                    <p className="font-heading text-base font-semibold text-darktext">
                      {item.wish}
                    </p>
                    <p className="font-hand text-lg text-brown">
                      {item.whisper}
                    </p>
                  </motion.div>
                ) : (
                  <motion.p
                    key="closed"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="mt-2 text-xs font-medium text-rose"
                  >
                    Tap to bloom ♡
                  </motion.p>
                )}
              </AnimatePresence>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}
