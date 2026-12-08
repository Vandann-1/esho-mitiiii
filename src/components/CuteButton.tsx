"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface CuteButtonProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "cream";
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  ariaLabel?: string;
}

export default function CuteButton({
  children,
  onClick,
  variant = "primary",
  className = "",
  type = "button",
  disabled = false,
  ariaLabel,
}: CuteButtonProps) {
  const styles = {
    primary:
      "bg-gradient-to-r from-[#E99AAF] via-[#EE8BA6] to-[#E99AAF] text-white shadow-kawaii border border-[#E68DA4] hover:brightness-105",
    secondary:
      "bg-white/95 text-darktext border border-babypink shadow-card hover:bg-softpink/60",
    cream:
      "bg-cream text-brown border border-[#EAD9C7] shadow-card hover:bg-softpink/50",
  }[variant];

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      whileHover={disabled ? undefined : { scale: 1.03, y: -2 }}
      whileTap={disabled ? undefined : { scale: 0.97 }}
      transition={{ type: "spring", stiffness: 360, damping: 22 }}
      className={`inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-6 py-3 font-heading text-base font-medium tracking-wide transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose disabled:cursor-not-allowed disabled:opacity-60 ${styles} ${className}`}
    >
      {children}
    </motion.button>
  );
}
