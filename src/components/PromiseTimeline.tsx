"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Crown, HeartHandshake } from "lucide-react";
import { FaHeart } from "react-icons/fa";
import { PAGE_3_CONTENT } from "@/data/content";

export default function PromiseTimeline() {
  const timelineRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>(".promise-step");
      gsap.from(items, {
        opacity: 0,
        y: 16,
        duration: 0.5,
        stagger: 0.08,
        ease: "power2.out",
        immediateRender: false,
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: timelineRef.current,
          start: "top 85%",
          once: true,
        },
      });
    }, timelineRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      {/* Vandan's Promise To Himself */}
      <div
        ref={timelineRef}
        className="rounded-[2.2rem] border border-babypink/80 bg-cream/95 p-6 shadow-card sm:p-10"
      >
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-babypink bg-white px-4 py-1 text-xs font-semibold text-brown shadow-sm">
            <HeartHandshake className="h-3.5 w-3.5 text-rose" />
            <span>Growing Step by Step</span>
          </span>
          <h2 className="mt-3 font-heading text-2xl font-semibold text-darktext sm:text-3xl">
            {PAGE_3_CONTENT.promiseTitle}
          </h2>
          <p className="mt-1.5 text-sm text-brown/85">
            {PAGE_3_CONTENT.promiseSubtitle}
          </p>
        </div>

        {/* Vertical Timeline */}
        <div className="relative mt-8 space-y-5 pl-6 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-0.5 before:bg-gradient-to-b before:from-rose before:via-babypink before:to-softpink sm:pl-8">
          {PAGE_3_CONTENT.timelineItems.map((item, idx) => (
            <div
              key={idx}
              className="promise-step relative rounded-2xl border border-babypink/70 bg-white/95 p-4 shadow-sm sm:p-5"
            >
              <span
                aria-hidden="true"
                className="absolute -left-[25px] top-5 flex h-5 w-5 items-center justify-center rounded-full border-2 border-white bg-rose text-[10px] font-bold text-white shadow sm:-left-[33px]"
              >
                {idx + 1}
              </span>
              <h3 className="font-heading text-base font-semibold text-darktext sm:text-lg">
                {item.title}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-brown">
                {item.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Hinglish Promise Quote */}
        <motion.blockquote
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="mt-8 rounded-3xl border border-rose/50 bg-gradient-to-r from-softpink/70 via-white to-softpink/60 p-6 text-center font-letter text-lg italic leading-relaxed text-darktext shadow-sm sm:p-8 sm:text-xl"
        >
          &ldquo;{PAGE_3_CONTENT.promiseQuote}&rdquo;
        </motion.blockquote>
      </div>

      {/* Special Section: To My Bubu, My Princess... */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="mt-10 rounded-[2.2rem] border border-babypink bg-gradient-to-br from-white via-softpink/45 to-cream p-6 shadow-kawaii sm:p-10"
      >
        <div className="text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-softpink text-rose shadow-sm">
            <Crown className="h-6 w-6" />
          </div>
          <h2 className="mt-3 font-heading text-2xl font-semibold text-darktext sm:text-3xl">
            {PAGE_3_CONTENT.princessTitle}
          </h2>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          {PAGE_3_CONTENT.princessWishes.map((wish, idx) => (
            <div
              key={idx}
              className="flex items-start gap-3 rounded-2xl border border-babypink/75 bg-white/90 p-4 shadow-sm"
            >
              <span className="mt-1 shrink-0 text-rose">
                <FaHeart className="h-4 w-4" />
              </span>
              <p className="font-letter text-base font-medium leading-relaxed text-darktext sm:text-lg">
                {wish}
              </p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
