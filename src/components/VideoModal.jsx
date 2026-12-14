import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Film, X } from "lucide-react";

export default function VideoModal({ videoItem, onClose }) {
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    setVideoFailed(false);
    if (!videoItem) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [videoItem, onClose]);

  return (
    <AnimatePresence>
      {videoItem && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[85] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl overflow-hidden border border-[var(--border-color)] bg-[var(--bg-card)] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[var(--border-color)] px-5 py-3.5">
              <div className="flex items-center gap-2.5">
                <Film className="h-4 w-4 text-[var(--accent-gold)]" />
                <span className="font-serif text-xl text-[var(--text-primary)]">
                  {videoItem.videoTitle || videoItem.name}
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close video preview"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-color)] text-[var(--text-primary)] hover:border-[var(--accent-gold)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative aspect-[4/5] max-h-[75vh] w-full bg-black">
              {!videoFailed && videoItem.video ? (
                <video
                  src={videoItem.video}
                  poster={videoItem.image}
                  controls
                  autoPlay
                  muted
                  loop
                  playsInline
                  onError={() => setVideoFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <img
                  src={videoItem.image}
                  alt={videoItem.name}
                  className="h-full w-full object-cover"
                />
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
