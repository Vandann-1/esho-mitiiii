"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { MailOpen, Sparkles } from "lucide-react";
import { FaHeart } from "react-icons/fa";
import CuteButton from "./CuteButton";
import { FINAL_LAST_LETTER } from "@/data/letters";
import { PAGE_5_CONTENT, SITE_META } from "@/data/content";

interface Petal {
  id: number;
  left: number;
  delay: number;
  duration: number;
  size: number;
}

export default function FinalLetter() {
  const [opened, setOpened] = useState(false);
  const [openingEnvelope, setOpeningEnvelope] = useState(false);
  const [acknowledged, setAcknowledged] = useState(false);
  const [petals, setPetals] = useState<Petal[]>([]);
  const prefersReduced = useReducedMotion();

  const handleOpenLetter = () => {
    if (opened || openingEnvelope) return;
    setOpeningEnvelope(true);
    window.setTimeout(() => {
      setOpened(true);
    }, 680);
  };

  useEffect(() => {
    const generated = Array.from({ length: 14 }, (_, idx) => ({
      id: idx,
      left: (idx * 7.2 + Math.random() * 4) % 96 + 2,
      delay: Math.random() * 10,
      duration: 13 + Math.random() * 9,
      size: 10 + Math.floor(Math.random() * 7),
    }));
    setPetals(generated);
  }, []);

  return (
    <section className="relative min-h-screen overflow-hidden bg-gradient-to-b from-cream via-[#FFF6EB] to-softpink/35 px-4 pt-10 pb-12 sm:px-6 sm:pt-14">
      {/* Subtle Rose Petals */}
      {!prefersReduced && (
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
          {petals.map((petal) => (
            <span
              key={petal.id}
              className="rose-petal animate-petal-fall"
              style={{
                left: `${petal.left}%`,
                width: `${petal.size}px`,
                height: `${Math.round(petal.size * 1.35)}px`,
                animationDelay: `-${petal.delay}s`,
                animationDuration: `${petal.duration}s`,
              }}
            />
          ))}
        </div>
      )}

      <div className="relative z-10 mx-auto max-w-3xl">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#EAD9C7] bg-white/90 px-4 py-1 text-xs font-semibold text-brown shadow-sm">
            <Sparkles className="h-3.5 w-3.5 text-rose" />
            <span>{PAGE_5_CONTENT.subtitle}</span>
          </span>

          <h1 className="mt-4 font-heading text-3xl font-semibold text-darktext sm:text-5xl">
            {PAGE_5_CONTENT.heading}
          </h1>
        </motion.div>

        {/* Animated Envelope or Revealed Letter */}
        <AnimatePresence mode="wait">
          {!opened ? (
            <motion.div
              key="envelope-closed"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: -12 }}
              transition={{ duration: 0.45 }}
              className="mx-auto mt-10 flex max-w-lg flex-col items-center rounded-[2.2rem] border border-[#EDE0D1] bg-white/90 p-7 text-center shadow-paper sm:p-10"
            >
              {/* Crafted Animated Envelope */}
              <motion.div
                onClick={handleOpenLetter}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleOpenLetter();
                  }
                }}
                aria-label="Envelope containing Vandan's last letter, click to open"
                whileHover={openingEnvelope ? undefined : { y: -4, scale: 1.02 }}
                whileTap={openingEnvelope ? undefined : { scale: 0.98 }}
                className="relative my-4 h-48 w-72 cursor-pointer select-none sm:h-52 sm:w-80"
              >
                {/* Envelope back */}
                <div className="absolute inset-0 rounded-2xl border-2 border-[#E7CFC3] bg-[#FBF2E8] shadow-kawaii" />

                {/* Inner letter rising out on open */}
                <motion.div
                  animate={
                    openingEnvelope
                      ? { y: -46, scale: 1.03 }
                      : { y: [0, -5, 0] }
                  }
                  transition={
                    openingEnvelope
                      ? { duration: 0.55, ease: "easeOut" }
                      : { repeat: Infinity, duration: 3, ease: "easeInOut" }
                  }
                  className="absolute inset-x-4 top-3 z-10 h-28 rounded-t-xl border border-[#EFE3D4] bg-white px-4 pt-3 shadow-sm"
                >
                  <p className="font-hand text-lg text-brown">For Muskaan ♡</p>
                  <div className="mt-1.5 h-1.5 w-28 rounded-full bg-softpink" />
                  <div className="mt-1.5 h-1.5 w-20 rounded-full bg-softpink/70" />
                </motion.div>

                {/* Envelope front pocket */}
                <div
                  className="absolute inset-x-0 bottom-0 z-20 h-32 rounded-b-2xl border-t border-[#E6CFC5] bg-gradient-to-b from-[#FCE4EC] to-[#F6C9D5]"
                  style={{
                    clipPath: "polygon(0 0, 50% 42%, 100% 0, 100% 100%, 0 100%)",
                  }}
                />

                {/* Envelope top flap flipping open */}
                <motion.div
                  animate={
                    openingEnvelope
                      ? { rotateX: 175, opacity: 0.3 }
                      : { rotateX: 0, opacity: 0.95 }
                  }
                  transition={{ duration: 0.45, ease: "easeInOut" }}
                  style={{
                    transformOrigin: "top center",
                    clipPath: "polygon(0 0, 100% 0, 50% 85%)",
                  }}
                  className="absolute inset-x-0 top-0 z-30 h-24 rounded-t-2xl bg-gradient-to-b from-[#F8D8E2] to-[#F3C1CF] shadow-sm"
                />

                {/* Wax Heart Seal */}
                <motion.div
                  animate={
                    openingEnvelope
                      ? { scale: 0, opacity: 0 }
                      : { scale: [1, 1.08, 1], opacity: 1 }
                  }
                  transition={
                    openingEnvelope
                      ? { duration: 0.25 }
                      : { repeat: Infinity, duration: 2.2 }
                  }
                  className="absolute left-1/2 top-1/2 z-40 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-rose text-white shadow-md"
                >
                  <FaHeart className="h-5 w-5" />
                </motion.div>
              </motion.div>

              <p className="mt-4 font-hand text-2xl text-brown">
                {PAGE_5_CONTENT.envelopePrompt}
              </p>

              <div className="mt-6">
                <CuteButton onClick={handleOpenLetter} variant="primary">
                  <MailOpen className="h-4 w-4" />
                  <span>{PAGE_5_CONTENT.openButton}</span>
                </CuteButton>
              </div>
            </motion.div>
          ) : (
            <motion.article
              key="envelope-opened"
              initial={{ opacity: 0, y: 28, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="paper-cream relative mt-8 rounded-[2.2rem] px-6 py-9 sm:px-12 sm:py-12"
            >
              <div className="mb-6 flex items-center justify-between border-b border-[#EAD9C7] pb-4">
                <span className="font-hand text-2xl text-rose">One Last Letter 💌</span>
                <span className="rounded-full bg-softpink px-3 py-1 text-xs font-semibold text-brown">
                  From Vandan
                </span>
              </div>

              <div className="space-y-4 font-letter text-[17.5px] leading-[1.85] text-darktext sm:text-[19px]">
                <p className="font-semibold text-brown">
                  {FINAL_LAST_LETTER.greeting}
                </p>

                {FINAL_LAST_LETTER.paragraphs.map((line, idx) => (
                  <motion.p
                    key={idx}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: Math.min(idx * 0.04, 0.45) }}
                  >
                    {line}
                  </motion.p>
                ))}
              </div>

              {/* Signature */}
              <div className="mt-9 border-t border-[#EAD9C7] pt-6 text-right">
                <p className="font-hand text-2xl text-brown">
                  {FINAL_LAST_LETTER.signOff}
                </p>
                <p className="font-hand text-3xl font-bold text-darktext sm:text-4xl">
                  {FINAL_LAST_LETTER.signature}
                </p>
              </div>

              {/* Ending line & gentle non-pressuring acknowledgement */}
              <div className="mt-10 rounded-3xl border border-babypink/75 bg-white/85 p-6 text-center shadow-sm">
                <p className="font-heading text-2xl font-semibold text-darktext sm:text-3xl">
                  {PAGE_5_CONTENT.closingLine}
                </p>

                <div className="mt-5 flex flex-col items-center">
                  <CuteButton
                    onClick={() => setAcknowledged(true)}
                    variant={acknowledged ? "cream" : "secondary"}
                    ariaLabel="Optional gentle acknowledgement that you read the letter"
                  >
                    {acknowledged ? "Dil se shukriya 🤍" : PAGE_5_CONTENT.ackButton}
                  </CuteButton>

                  <AnimatePresence>
                    {acknowledged && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.4 }}
                        className="mt-4 max-w-md rounded-2xl border border-softpink bg-blushbg px-5 py-3.5 text-sm font-medium text-brown"
                      >
                        {PAGE_5_CONTENT.ackMessage}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              <p className="mt-8 text-center text-xs font-medium text-brown/70">
                {SITE_META.credit}
              </p>
            </motion.article>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
