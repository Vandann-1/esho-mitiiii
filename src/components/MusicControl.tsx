"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Volume2, VolumeX, Music, Pause } from "lucide-react";

export default function MusicControl() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.65;
    audio.muted = isMuted;
  }, [isMuted]);

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      try {
        audio.volume = 0.65;
        audio.muted = isMuted;
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-50 flex items-center gap-2 sm:bottom-6 sm:right-6">
      {/* Persistent audio element across all 5 pages (OFF by default) */}
      <audio
        ref={audioRef}
        src="/assets/song.mp3"
        loop
        preload="metadata"
        onEnded={() => setIsPlaying(false)}
      />

      <AnimatePresence>
        {isPlaying && (
          <motion.div
            initial={{ opacity: 0, x: 12, scale: 0.92 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 12, scale: 0.92 }}
            className="glass-kawaii flex items-center gap-2 rounded-full px-3 py-1.5 shadow-kawaii"
          >
            <div className="flex h-3.5 items-end gap-0.5" aria-hidden="true">
              <motion.span
                animate={{
                  height: isMuted ? "4px" : ["4px", "14px", "6px", "12px", "4px"],
                }}
                transition={{ repeat: Infinity, duration: 1.1 }}
                className="w-0.5 rounded-full bg-rose"
              />
              <motion.span
                animate={{
                  height: isMuted ? "4px" : ["10px", "5px", "14px", "6px", "10px"],
                }}
                transition={{ repeat: Infinity, duration: 0.9 }}
                className="w-0.5 rounded-full bg-rose"
              />
              <motion.span
                animate={{
                  height: isMuted ? "4px" : ["6px", "13px", "4px", "11px", "6px"],
                }}
                transition={{ repeat: Infinity, duration: 1.25 }}
                className="w-0.5 rounded-full bg-rose"
              />
            </div>

            <span className="hidden text-xs font-semibold text-darktext sm:inline">
              {isMuted ? "Muted" : "Kaagaz Ke Phool"}
            </span>

            <button
              type="button"
              onClick={() => setIsMuted((m) => !m)}
              aria-label={isMuted ? "Unmute song" : "Mute song"}
              className="rounded-full p-1 text-brown transition hover:bg-softpink hover:text-darktext"
            >
              {isMuted ? (
                <VolumeX className="h-3.5 w-3.5" />
              ) : (
                <Volume2 className="h-3.5 w-3.5" />
              )}
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={toggleMusic}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        aria-label={isPlaying ? "Pause song" : "Play song"}
        aria-pressed={isPlaying}
        className={`flex items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-semibold shadow-kawaii transition ${
          isPlaying
            ? "border-rose bg-rose text-white"
            : "border-babypink bg-white/95 text-darktext hover:bg-softpink"
        }`}
      >
        {isPlaying ? (
          <Pause className="h-3.5 w-3.5" />
        ) : (
          <Music className="h-3.5 w-3.5 text-rose" />
        )}
        <span>{isPlaying ? "Playing ♪" : "Play Song ♡"}</span>
      </motion.button>
    </div>
  );
}
