"use client";

import { useEffect, useState, type ChangeEvent } from "react";
import { motion } from "framer-motion";
import { Camera, ImagePlus, RotateCcw, Pencil, Check } from "lucide-react";
import { DEFAULT_MEMORIES, type MemoryCardData } from "@/data/memories";

const STORAGE_KEY = "muskki-memory-wall-v1";

export default function MemoryWall() {
  const [cards, setCards] = useState<MemoryCardData[]>(DEFAULT_MEMORIES);
  const [editingId, setEditingId] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as MemoryCardData[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          setCards(parsed);
        }
      }
    } catch {
      // Ignore storage read errors
    }
  }, []);

  const persist = (next: MemoryCardData[]) => {
    setCards(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore quota errors on large images
    }
  };

  const handlePhotoUpload = (id: string, e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        const next = cards.map((card) =>
          card.id === id ? { ...card, src: reader.result as string } : card
        );
        persist(next);
      }
    };
    reader.readAsDataURL(file);
  };

  const updateField = (
    id: string,
    field: "caption" | "dateLabel" | "note",
    value: string
  ) => {
    const next = cards.map((card) =>
      card.id === id ? { ...card, [field]: value } : card
    );
    persist(next);
  };

  const resetWall = () => {
    persist(DEFAULT_MEMORIES);
    setEditingId(null);
  };

  return (
    <section className="rounded-[2.2rem] border border-babypink/80 bg-cream/90 p-6 shadow-card sm:p-9">
      <div className="flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
        <div>
          <span className="inline-block rounded-full bg-softpink px-3 py-1 text-xs font-bold uppercase tracking-wider text-brown">
            C · A Memory Wall
          </span>
          <h2 className="mt-2 font-heading text-2xl font-semibold text-darktext sm:text-3xl">
            Polaroid Space For Real Photos 📸
          </h2>
          <p className="mt-1 text-xs text-brown/85 sm:text-sm">
            Editable cards — add real photos whenever you want, no fake dates or made-up memories.
          </p>
        </div>

        <button
          type="button"
          onClick={resetWall}
          className="inline-flex items-center gap-1.5 rounded-full border border-babypink bg-white px-4 py-2 text-xs font-semibold text-brown shadow-sm transition hover:bg-softpink/60"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Reset placeholders</span>
        </button>
      </div>

      <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-3">
        {cards.map((card) => {
          const isEditing = editingId === card.id;
          return (
            <motion.div
              key={card.id}
              whileHover={{ y: -4, rotate: 0 }}
              style={{ rotate: `${card.rotation}deg` }}
              className="flex flex-col rounded-2xl border border-[#EFE3D4] bg-white p-3.5 pb-5 shadow-polaroid transition"
            >
              {/* Photo slot */}
              <div className="relative flex aspect-[4/4.2] w-full items-center justify-center overflow-hidden rounded-xl border border-dashed border-babypink bg-blushbg/70">
                {card.src ? (
                  <img
                    src={card.src}
                    alt={card.caption}
                    className="h-full w-full object-contain"
                  />
                ) : (
                  <div className="flex flex-col items-center px-4 text-center text-brown/75">
                    <Camera className="mb-2 h-8 w-8 text-rose/80" />
                    <p className="font-heading text-xs font-medium">
                      Photo Placeholder
                    </p>
                    <p className="mt-0.5 text-[11px]">
                      Upload a photo or set in memories.ts
                    </p>
                  </div>
                )}

                <label className="absolute bottom-2.5 right-2.5 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-babypink bg-white/95 px-3 py-1.5 text-[11px] font-semibold text-darktext shadow-sm transition hover:bg-softpink">
                  <ImagePlus className="h-3.5 w-3.5 text-rose" />
                  <span>{card.src ? "Change" : "Add photo"}</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handlePhotoUpload(card.id, e)}
                    className="sr-only"
                  />
                </label>
              </div>

              {/* Polaroid caption & note */}
              <div className="mt-3.5 flex-1 space-y-2 px-1">
                {isEditing ? (
                  <>
                    <input
                      type="text"
                      value={card.caption}
                      onChange={(e) =>
                        updateField(card.id, "caption", e.target.value)
                      }
                      aria-label="Photo caption"
                      className="w-full rounded-lg border border-babypink px-2.5 py-1 text-sm font-semibold text-darktext focus:border-rose focus:outline-none"
                    />
                    <input
                      type="text"
                      value={card.dateLabel}
                      onChange={(e) =>
                        updateField(card.id, "dateLabel", e.target.value)
                      }
                      aria-label="Date label"
                      className="w-full rounded-lg border border-babypink px-2.5 py-1 text-xs text-brown focus:border-rose focus:outline-none"
                    />
                    <textarea
                      rows={2}
                      value={card.note}
                      onChange={(e) =>
                        updateField(card.id, "note", e.target.value)
                      }
                      aria-label="Memory note"
                      className="w-full rounded-lg border border-babypink px-2.5 py-1 font-hand text-lg text-brown focus:border-rose focus:outline-none"
                    />
                  </>
                ) : (
                  <>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-heading text-sm font-semibold text-darktext">
                        {card.caption}
                      </h3>
                      <span className="shrink-0 rounded-full bg-softpink/70 px-2 py-0.5 text-[10px] font-semibold text-brown">
                        {card.dateLabel}
                      </span>
                    </div>
                    <p className="font-hand text-xl leading-snug text-brown">
                      {card.note}
                    </p>
                  </>
                )}
              </div>

              <button
                type="button"
                onClick={() => setEditingId(isEditing ? null : card.id)}
                className="mt-3 inline-flex items-center justify-center gap-1.5 self-end rounded-full border border-babypink/80 bg-blushbg px-3 py-1 text-[11px] font-semibold text-brown transition hover:bg-softpink"
              >
                {isEditing ? (
                  <>
                    <Check className="h-3 w-3 text-rose" />
                    <span>Done</span>
                  </>
                ) : (
                  <>
                    <Pencil className="h-3 w-3 text-rose" />
                    <span>Edit note</span>
                  </>
                )}
              </button>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
