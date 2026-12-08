"use client";

import { motion } from "framer-motion";
import { Feather } from "lucide-react";
import { APOLOGY_LETTER } from "@/data/letters";

export default function ApologyLetter() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <motion.article
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.6 }}
        className="paper-letter relative rounded-[2rem] px-6 py-8 sm:px-12 sm:py-12"
      >
        {/* Decorative sticker corner */}
        <div className="mb-6 flex items-center justify-between border-b border-babypink/60 pb-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-softpink text-rose">
              <Feather className="h-4 w-4" />
            </span>
            <h2 className="font-heading text-2xl font-semibold text-darktext sm:text-3xl">
              {APOLOGY_LETTER.title}
            </h2>
          </div>
          <span className="hidden font-hand text-xl text-rose sm:inline">with honesty</span>
        </div>

        <div className="space-y-5 font-letter text-[17px] leading-[1.85] text-darktext sm:text-[18.5px]">
          {APOLOGY_LETTER.paragraphs.map((para, idx) => (
            <motion.p
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: Math.min(idx * 0.05, 0.25) }}
              className={idx === 0 ? "font-semibold text-brown" : ""}
            >
              {para}
            </motion.p>
          ))}
        </div>

        <div className="mt-8 border-t border-babypink/60 pt-5 text-right">
          <p className="font-hand text-xl text-brown">{APOLOGY_LETTER.signOff}</p>
          <p className="font-hand text-3xl font-semibold text-darktext">
            {APOLOGY_LETTER.signature}
          </p>
        </div>
      </motion.article>
    </section>
  );
}
