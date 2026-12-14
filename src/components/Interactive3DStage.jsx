import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Pause, Play, Rotate3d } from "lucide-react";

const ANGLE_LABELS = ["Front Studio", "Angle 120°", "Craft Detail 240°"];

export default function Interactive3DStage({
  images = [],
  alt = "Handcrafted piece",
  onOpenVideo,
  hasVideo = false,
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoRotate, setAutoRotate] = useState(true);
  const [dragTilt, setDragTilt] = useState({ x: 0, y: 0 });

  const safeImages = images.length ? images : [];

  useEffect(() => {
    setActiveIndex(0);
  }, [images]);

  useEffect(() => {
    if (!autoRotate || safeImages.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % safeImages.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [autoRotate, safeImages.length]);

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 18;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -14;
    setDragTilt({ x, y });
  };

  const resetTilt = () => setDragTilt({ x: 0, y: 0 });

  const handleScrubSlider = (e) => {
    setAutoRotate(false);
    const val = Number(e.target.value);
    const mapped = Math.min(
      safeImages.length - 1,
      Math.floor((val / 360) * safeImages.length)
    );
    setActiveIndex(mapped);
    setDragTilt({ x: ((val % 120) - 60) * 0.25, y: 0 });
  };

  return (
    <div className="space-y-4">
      <div
        onMouseMove={handlePointerMove}
        onMouseLeave={resetTilt}
        className="perspective-1200 relative aspect-[4/5] w-full overflow-hidden border border-[var(--border-color)] bg-[var(--bg-card)] shadow-[var(--shadow-luxury)]"
      >
        <motion.div
          animate={{
            rotateY: dragTilt.x,
            rotateX: dragTilt.y,
          }}
          transition={{ type: "spring", stiffness: 160, damping: 22 }}
          className="preserve-3d relative h-full w-full"
        >
          {safeImages.map((src, idx) => (
            <motion.img
              key={idx}
              src={src}
              alt={`${alt} — ${ANGLE_LABELS[idx] || `View ${idx + 1}`}`}
              animate={{
                opacity: activeIndex === idx ? 1 : 0,
                scale: activeIndex === idx ? 1 : 1.04,
              }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 h-full w-full object-cover"
            />
          ))}
        </motion.div>

        {/* Top Stage Bar */}
        <div className="absolute inset-x-4 top-4 flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-black/65 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-[#F5F0E8] backdrop-blur-md">
            <Rotate3d className="h-3.5 w-3.5 text-[var(--accent-gold)]" />
            <span>360° Interactive View</span>
          </span>

          <div className="flex items-center gap-2">
            {hasVideo && (
              <button
                type="button"
                onClick={onOpenVideo}
                className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-gold)] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#171715]"
              >
                <Play className="h-3 w-3 fill-current" />
                <span>Play Film</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setAutoRotate((v) => !v)}
              aria-label={autoRotate ? "Pause 360 rotation" : "Resume 360 rotation"}
              className="flex h-7 w-7 items-center justify-center rounded-full bg-black/65 text-[#F5F0E8] backdrop-blur-md hover:text-[var(--accent-gold)]"
            >
              {autoRotate ? (
                <Pause className="h-3 w-3" />
              ) : (
                <Play className="h-3 w-3" />
              )}
            </button>
          </div>
        </div>

        {/* Bottom 360° Scrubber */}
        {safeImages.length > 1 && (
          <div className="absolute inset-x-4 bottom-4 rounded-full bg-black/65 px-4 py-2 backdrop-blur-md">
            <div className="flex items-center gap-3">
              <span className="text-[10px] uppercase tracking-[0.16em] text-[#F5F0E8]/80">
                Orbit
              </span>
              <input
                type="range"
                min={0}
                max={359}
                value={Math.round((activeIndex / safeImages.length) * 360)}
                onChange={handleScrubSlider}
                aria-label="Scrub 360 degree product angle"
                className="h-1 flex-1 cursor-pointer accent-[#C6A46A]"
              />
              <span className="text-[10px] text-[var(--accent-gold)]">
                {ANGLE_LABELS[activeIndex] || `Angle ${activeIndex + 1}`}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Thumbnail Angle Strip */}
      {safeImages.length > 1 && (
        <div className="grid grid-cols-3 gap-3">
          {safeImages.map((src, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => {
                setAutoRotate(false);
                setActiveIndex(idx);
              }}
              className={`group relative aspect-[4/3] overflow-hidden border transition-all ${
                activeIndex === idx
                  ? "border-[var(--accent-gold)] ring-1 ring-[var(--accent-gold)]"
                  : "border-[var(--border-color)] opacity-65 hover:opacity-100"
              }`}
            >
              <img
                src={src}
                alt={`${alt} thumbnail ${idx + 1}`}
                className="h-full w-full object-cover"
              />
              <span className="absolute inset-x-0 bottom-0 bg-black/65 py-1 text-[9px] uppercase tracking-[0.16em] text-[#F5F0E8]">
                {ANGLE_LABELS[idx] || `View ${idx + 1}`}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
