"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { NAV_STEPS } from "@/data/content";
import type { ReactNode } from "react";

export default function Navigation() {
  const pathname = usePathname();
  const currentIndex = Math.max(
    0,
    NAV_STEPS.findIndex((s) => s.path === pathname)
  );
  const progressPercent = ((currentIndex + 1) / NAV_STEPS.length) * 100;

  // Clean, distraction-free reading progress line only (no top/bottom nav bar)
  return (
    <div
      className="fixed top-0 left-0 right-0 z-50 h-[3px] bg-softpink/50"
      aria-hidden="true"
    >
      <motion.div
        className="h-full bg-gradient-to-r from-babypink via-rose to-[#E5839D]"
        initial={false}
        animate={{ width: `${progressPercent}%` }}
        transition={{ duration: 0.45, ease: "easeOut" }}
      />
    </div>
  );
}

export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function ChapterFooterNav({
  prevHref,
  prevLabel,
  nextHref,
  nextLabel,
}: {
  prevHref?: string;
  prevLabel?: string;
  nextHref?: string;
  nextLabel?: string;
}) {
  return (
    <div className="mx-auto mt-14 mb-16 flex max-w-3xl flex-col gap-3 border-t border-babypink/60 pt-8 sm:flex-row sm:items-center sm:justify-between">
      {prevHref && prevLabel ? (
        <Link
          href={prevHref}
          className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-babypink bg-white/90 px-5 py-2.5 text-sm font-semibold text-brown shadow-sm transition hover:-translate-x-0.5 hover:bg-softpink/60 hover:text-darktext"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{prevLabel}</span>
        </Link>
      ) : (
        <div />
      )}

      {nextHref && nextLabel && (
        <Link
          href={nextHref}
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#E99AAF] to-[#EE8BA6] px-6 py-2.5 font-heading text-sm font-medium text-white shadow-kawaii transition hover:translate-x-0.5 hover:brightness-105"
        >
          <span>{nextLabel}</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      )}
    </div>
  );
}
