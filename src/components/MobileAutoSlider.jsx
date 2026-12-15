import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

/**
 * Reusable zero-dependency mobile horizontal auto-slider.
 * - Shows 1 full card + next-card peek via flex width (w-[82%]) & CSS scroll-snap
 * - Infinite seamless loop via 3x virtual buffer + silent middle re-centering
 * - Auto-advances every 3000ms; pauses cleanly on touch, pointer, hover, or focus
 */
export default function MobileAutoSlider({
  items = [],
  renderItem,
  getKey,
  intervalMs = 3000,
  label = "Horizontal showcase slider",
  topPadding = false,
}) {
  const trackRef = useRef(null);
  const settleTimerRef = useRef(null);
  const resumeTimerRef = useRef(null);
  const isProgrammaticResetRef = useRef(false);

  const count = items.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const loopItems = useMemo(() => {
    if (count <= 1) return items;
    return [...items, ...items, ...items];
  }, [count, items]);

  const getStep = useCallback(() => {
    const track = trackRef.current;
    if (!track || track.children.length < 2) return 0;
    const first = track.children[0];
    const second = track.children[1];
    return second.offsetLeft - first.offsetLeft;
  }, []);

  const jumpSilentlyToVirtual = useCallback(
    (virtualIndex) => {
      const track = trackRef.current;
      const step = getStep();
      if (!track || !step) return;

      isProgrammaticResetRef.current = true;
      track.style.scrollSnapType = "none";
      track.scrollLeft = virtualIndex * step;
      window.requestAnimationFrame(() => {
        if (trackRef.current) {
          trackRef.current.style.scrollSnapType = "x mandatory";
        }
        window.setTimeout(() => {
          isProgrammaticResetRef.current = false;
        }, 40);
      });
    },
    [getStep]
  );

  // Position cleanly at the start of the middle copy on mount / resize
  useEffect(() => {
    if (count <= 1) return;
    const init = () => jumpSilentlyToVirtual(count);
    const raf = window.requestAnimationFrame(init);

    const track = trackRef.current;
    let observer;
    if (track && typeof ResizeObserver !== "undefined") {
      observer = new ResizeObserver(() => {
        const step = getStep();
        if (step && trackRef.current) {
          jumpSilentlyToVirtual(count + activeIndex);
        }
      });
      observer.observe(track);
    }

    return () => {
      window.cancelAnimationFrame(raf);
      observer?.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [count]);

  const recenterIfNeeded = useCallback(() => {
    if (count <= 1) return;
    const track = trackRef.current;
    const step = getStep();
    if (!track || !step) return;

    const vIdx = Math.round(track.scrollLeft / step);
    const realIdx = ((vIdx % count) + count) % count;

    if (vIdx < count || vIdx >= count * 2) {
      jumpSilentlyToVirtual(count + realIdx);
    }
  }, [count, getStep, jumpSilentlyToVirtual]);

  const handleScroll = () => {
    if (isProgrammaticResetRef.current || count <= 1) return;
    const track = trackRef.current;
    const step = getStep();
    if (!track || !step) return;

    const vIdx = Math.round(track.scrollLeft / step);
    const realIdx = ((vIdx % count) + count) % count;
    setActiveIndex(realIdx);

    if (settleTimerRef.current) window.clearTimeout(settleTimerRef.current);
    settleTimerRef.current = window.setTimeout(recenterIfNeeded, 160);
  };

  const pauseAutoplay = useCallback(() => {
    if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current);
    setIsPaused(true);
  }, []);

  const scheduleResumeAutoplay = useCallback(() => {
    if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = window.setTimeout(() => {
      setIsPaused(false);
    }, 3200);
  }, []);

  const scrollByStep = useCallback(
    (delta) => {
      if (count <= 1) return;
      const track = trackRef.current;
      const step = getStep();
      if (!track || !step) return;

      const currentVIdx = Math.round(track.scrollLeft / step);
      let nextVIdx = currentVIdx + delta;

      if (nextVIdx < 1 || nextVIdx >= count * 3 - 1) {
        const realIdx = ((currentVIdx % count) + count) % count;
        jumpSilentlyToVirtual(count + realIdx);
        nextVIdx = count + realIdx + delta;
      }

      track.scrollTo({
        left: nextVIdx * step,
        behavior: "smooth",
      });
    },
    [count, getStep, jumpSilentlyToVirtual]
  );

  const goToRealIndex = (targetIdx) => {
    pauseAutoplay();
    const track = trackRef.current;
    const step = getStep();
    if (!track || !step) return;
    track.scrollTo({
      left: (count + targetIdx) * step,
      behavior: "smooth",
    });
    setActiveIndex(targetIdx);
    scheduleResumeAutoplay();
  };

  // 3-second infinite autoplay loop (respecting reduced-motion & user interaction)
  useEffect(() => {
    if (count <= 1 || isPaused) return;
    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    const timer = window.setInterval(() => {
      scrollByStep(1);
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [count, intervalMs, isPaused, scrollByStep]);

  useEffect(() => {
    return () => {
      if (settleTimerRef.current) window.clearTimeout(settleTimerRef.current);
      if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current);
    };
  }, []);

  if (count === 0) return null;

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onTouchStart={pauseAutoplay}
      onTouchEnd={scheduleResumeAutoplay}
      onTouchCancel={scheduleResumeAutoplay}
      onPointerDown={pauseAutoplay}
      onPointerUp={scheduleResumeAutoplay}
      onMouseEnter={pauseAutoplay}
      onMouseLeave={scheduleResumeAutoplay}
      onFocusCapture={pauseAutoplay}
      onBlurCapture={scheduleResumeAutoplay}
    >
      {/* Negative horizontal margin breaks cleanly into edge-to-edge swipe peek while aligning first card */}
      <div
        ref={trackRef}
        onScroll={handleScroll}
        className={`no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 ${
          topPadding ? "pt-4 pb-2" : "py-1"
        }`}
        style={{ scrollSnapType: "x mandatory", touchAction: "pan-x pan-y" }}
      >
        {loopItems.map((item, idx) => (
          <div
            key={`${getKey(item)}-${idx}`}
            className="w-[82%] shrink-0 snap-start snap-always"
          >
            {renderItem(item, idx % count)}
          </div>
        ))}
      </div>

      {/* Minimal Luxury Indicator Controls */}
      {count > 1 && (
        <div className="mt-5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-1.5">
            {items.map((item, idx) => {
              const active = activeIndex === idx;
              return (
                <button
                  key={getKey(item)}
                  type="button"
                  onClick={() => goToRealIndex(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    active
                      ? "w-6 bg-[var(--accent-gold)]"
                      : "w-1.5 bg-[var(--border-color)] hover:bg-[var(--text-secondary)]"
                  }`}
                />
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <span className="mr-1 text-[10px] font-medium tracking-[0.2em] text-[var(--text-secondary)]">
              0{activeIndex + 1} / 0{count}
            </span>
            <button
              type="button"
              onClick={() => {
                pauseAutoplay();
                scrollByStep(-1);
                scheduleResumeAutoplay();
              }}
              aria-label="Previous slide"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => {
                pauseAutoplay();
                scrollByStep(1);
                scheduleResumeAutoplay();
              }}
              aria-label="Next slide"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
