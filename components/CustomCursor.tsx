"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

export function CustomCursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { stiffness: 350, damping: 30, mass: 0.3 });
  const springY = useSpring(y, { stiffness: 350, damping: 30, mass: 0.3 });
  const [grow, setGrow] = useState(false);
  const [hide, setHide] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    setEnabled(true);
    document.body.classList.add("cursor-none");
    return () => {
      document.body.classList.remove("cursor-none");
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const onMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const isText = !!target.closest("input, textarea");
      setHide(isText);
      const isGrow =
        !isText &&
        !!target.closest(
          '[data-cursor="grow"], a, button, summary, select, label'
        );
      setGrow(isGrow);
    };
    const onLeave = () => {
      setGrow(false);
      setHide(false);
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", onOver);
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  return (
    <>
      <motion.span
        aria-hidden
        className="fixed top-0 left-0 z-[60] pointer-events-none w-1.5 h-1.5 rounded-full bg-jade-light"
        style={{ x: springX, y: springY, translateX: "-50%", translateY: "-50%" }}
        animate={{ opacity: hide ? 0 : 1, scale: grow ? 0 : 1 }}
        transition={{ duration: 0.18 }}
      />
      <motion.span
        aria-hidden
        className="fixed top-0 left-0 z-[60] pointer-events-none rounded-full border border-jade/50"
        style={{
          x: springX,
          y: springY,
          translateX: "-50%",
          translateY: "-50%",
          width: 30,
          height: 30,
        }}
        animate={{
          scale: grow ? 1.85 : 1,
          opacity: hide ? 0 : 1,
        }}
        transition={{ type: "spring", stiffness: 350, damping: 30, mass: 0.4 }}
      />
    </>
  );
}
