import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [cursorVariant, setCursorVariant] = useState("default");
  const [cursorLabel, setCursorLabel] = useState("");
  const [visible, setVisible] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const smoothX = useSpring(x, { stiffness: 360, damping: 28, mass: 0.45 });
  const smoothY = useSpring(y, { stiffness: 360, damping: 28, mass: 0.45 });

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;
    setEnabled(true);

    const onMove = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target;
      if (!(target instanceof Element)) return;
      const custom = target.closest("[data-cursor]");
      if (custom) {
        setCursorVariant(custom.getAttribute("data-cursor") || "pointer");
        setCursorLabel(custom.getAttribute("data-cursor-label") || "");
        return;
      }
      if (target.closest("a, button, input, select, [role='button']")) {
        setCursorVariant("pointer");
        setCursorLabel("");
        return;
      }
      setCursorVariant("default");
      setCursorLabel("");
    };

    const onLeave = () => setVisible(false);
    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [visible, x, y]);

  if (!enabled) return null;

  const isProduct = cursorVariant === "product";
  const isPointer = cursorVariant === "pointer";

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[100] hidden lg:block"
      style={{ x: smoothX, y: smoothY, opacity: visible ? 1 : 0 }}
    >
      <motion.div
        animate={{
          width: isProduct ? 70 : isPointer ? 34 : 14,
          height: isProduct ? 70 : isPointer ? 34 : 14,
          x: isProduct ? -35 : isPointer ? -17 : -7,
          y: isProduct ? -35 : isPointer ? -17 : -7,
          backgroundColor: isProduct
            ? "rgba(198, 164, 106, 0.92)"
            : isPointer
              ? "rgba(198, 164, 106, 0.16)"
              : "rgba(198, 164, 106, 0.12)",
          borderColor: isProduct
            ? "rgba(245, 240, 232, 0.5)"
            : "rgba(198, 164, 106, 0.7)",
        }}
        transition={{ type: "spring", stiffness: 320, damping: 26 }}
        className="flex items-center justify-center rounded-full border backdrop-blur-[2px]"
      >
        {isProduct && cursorLabel && (
          <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#171715]">
            {cursorLabel}
          </span>
        )}
      </motion.div>
    </motion.div>
  );
}
