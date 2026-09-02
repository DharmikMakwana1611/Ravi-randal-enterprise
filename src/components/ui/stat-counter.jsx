"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useMotionValue, animate } from "motion/react";

export default function StatCounter({ value, suffix = "", label }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const [display, setDisplay] = useState(0);
  const isNumeric = typeof value === "number";
  const motionValue = useMotionValue(0);

  useEffect(() => {
    if (!isInView || !isNumeric) return;
    const controls = animate(motionValue, value, {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [isInView, isNumeric, value, motionValue]);

  return (
    <div ref={ref} className="border-l-2 border-accent/40 pl-4">
      <div className="font-mono text-3xl font-semibold text-white sm:text-4xl">
        {isNumeric ? display : value}
        <span className="text-accent">{suffix}</span>
      </div>
      <p className="mt-1.5 text-sm text-white/60">{label}</p>
    </div>
  );
}
