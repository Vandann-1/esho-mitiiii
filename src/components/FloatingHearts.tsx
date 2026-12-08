"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { FaHeart } from "react-icons/fa";
import { Sparkles } from "lucide-react";

interface FloatingItem {
  id: number;
  left: number;
  size: number;
  duration: number;
  delay: number;
  drift: number;
  kind: "heart" | "sparkle";
  opacity: number;
}

export default function FloatingHearts({
  count = 14,
  variant = "pink",
}: {
  count?: number;
  variant?: "pink" | "night" | "cream";
}) {
  const prefersReduced = useReducedMotion();
  const [items, setItems] = useState<FloatingItem[]>([]);

  useEffect(() => {
    const generated: FloatingItem[] = Array.from({ length: count }, (_, idx) => ({
      id: idx,
      left: (idx * (100 / count) + Math.random() * 6) % 96 + 2,
      size: 10 + Math.floor(Math.random() * 10),
      duration: 12 + Math.random() * 10,
      delay: Math.random() * 10,
      drift: (Math.random() - 0.5) * 36,
      kind: idx % 4 === 0 ? "sparkle" : "heart",
      opacity: variant === "night" ? 0.25 + Math.random() * 0.2 : 0.22 + Math.random() * 0.28,
    }));
    setItems(generated);
  }, [count, variant]);

  if (prefersReduced || items.length === 0) return null;

  const heartColor =
    variant === "night"
      ? "text-babypink"
      : variant === "cream"
      ? "text-rose"
      : "text-rose";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {items.map((item) => (
        <motion.div
          key={item.id}
          initial={{ y: "106vh", x: 0, opacity: 0 }}
          animate={{
            y: ["106vh", "-12vh"],
            x: [0, item.drift, -item.drift * 0.5, item.drift * 0.6],
            opacity: [0, item.opacity, item.opacity, 0],
            rotate: [0, 12, -10, 8],
          }}
          transition={{
            duration: item.duration,
            delay: -item.delay,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{ left: `${item.left}%` }}
          className={`absolute ${heartColor}`}
        >
          {item.kind === "heart" ? (
            <FaHeart style={{ width: item.size, height: item.size }} />
          ) : (
            <Sparkles style={{ width: item.size + 2, height: item.size + 2 }} />
          )}
        </motion.div>
      ))}
    </div>
  );
}
