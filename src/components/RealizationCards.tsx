"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Moon, ChevronDown, Sparkles } from "lucide-react";
import { PAGE_3_CONTENT } from "@/data/content";

export default function RealizationCards() {
  const [openIds, setOpenIds] = useState<number[]>([1]);

  const toggleId = (id: number) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const allOpen = openIds.length === PAGE_3_CONTENT.realizations.length;

  const toggleAll = () => {
    if (allOpen) {
      setOpenIds([]);
    } else {
      setOpenIds(PAGE_3_CONTENT.realizations.map((r) => r.id));
    }
  };

  return (
    <section className="mx-auto max-w-4xl px-4 pt-8 pb-6 sm:px-6 sm:pt-12">
      {/* Night-sky soft hero card with Thinking Bear */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden rounded-[2.2rem] border border-[#DFC7D2] bg-gradient-to-br from-[#2C334E] via-[#3A3752] to-[#523E4D] p-6 text-white shadow-kawaii sm:p-10"
      >
        {/* Twinkling night stars */}
        <Sparkles
          aria-hidden="true"
          className="absolute right-8 top-8 h-5 w-5 text-babypink/75 animate-twinkle"
        />
        <Sparkles
          aria-hidden="true"
          className="absolute left-10 bottom-10 h-4 w-4 text-softpink/65 animate-twinkle"
          style={{ animationDelay: "1.2s" }}
        />

        <div className="grid grid-cols-1 items-center gap-7 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="mx-auto flex aspect-[736/801] max-w-[270px] items-center justify-center overflow-hidden rounded-3xl border border-white/20 bg-[#1B2238] p-2 shadow-lg">
              <img
                src="/assets/thinking-bear.webp"
                alt={PAGE_3_CONTENT.bearAlt}
                className="h-full w-full rounded-2xl object-contain"
              />
            </div>
          </div>

          <div className="text-center md:col-span-7 md:text-left">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-semibold text-softpink">
              <Moon className="h-3.5 w-3.5" />
              <span>Late-Night Realizations</span>
            </span>

            <h1 className="mt-4 font-heading text-3xl font-semibold leading-snug text-white sm:text-4xl">
              {PAGE_3_CONTENT.heading}
            </h1>

            <p className="mt-3 text-sm leading-relaxed text-softpink/90 sm:text-base">
              {PAGE_3_CONTENT.subheading}
            </p>
          </div>
        </div>
      </motion.div>

      {/* 6 Realization Cards */}
      <div className="mt-10 flex items-center justify-between gap-4">
        <h2 className="font-heading text-xl font-semibold text-darktext sm:text-2xl">
          Six Truths I Finally Sat With
        </h2>
        <button
          type="button"
          onClick={toggleAll}
          className="rounded-full border border-babypink bg-white px-4 py-1.5 text-xs font-semibold text-brown shadow-sm transition hover:bg-softpink/60"
        >
          {allOpen ? "Collapse all" : "Open all thoughts"}
        </button>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
        {PAGE_3_CONTENT.realizations.map((item, idx) => {
          const isOpen = openIds.includes(item.id);
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className={`rounded-3xl border transition-colors ${
                isOpen
                  ? "border-rose bg-white shadow-kawaii"
                  : "border-babypink/75 bg-white/85 shadow-card hover:border-rose/70"
              }`}
            >
              <button
                type="button"
                onClick={() => toggleId(item.id)}
                aria-expanded={isOpen}
                className="flex w-full items-start justify-between gap-3 p-5 text-left"
              >
                <div>
                  <span className="inline-block rounded-full bg-softpink px-3 py-0.5 text-[11px] font-semibold text-brown">
                    0{item.id} · {item.tag}
                  </span>
                  <h3 className="mt-2 font-heading text-lg font-medium leading-snug text-darktext">
                    {item.title}
                  </h3>
                </div>
                <ChevronDown
                  className={`mt-1 h-5 w-5 shrink-0 text-rose transition-transform duration-300 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.28 }}
                    className="overflow-hidden"
                  >
                    <p className="border-t border-softpink px-5 pt-3 pb-5 text-sm leading-relaxed text-brown">
                      {item.reflection}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
