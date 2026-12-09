"use client";

import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { BalloonSvg } from "./Decorations";

export function FloatingScrollBalloons() {
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    mass: 0.4,
  });

  // 4 independent upward drift speeds & subtle horizontal sway as the user scrolls
  const y1 = useTransform(smooth, [0, 1], ["78vh", "-18vh"]);
  const x1 = useTransform(smooth, [0, 0.35, 0.7, 1], [0, 14, -10, 8]);
  const r1 = useTransform(smooth, [0, 0.5, 1], [-4, 5, -3]);

  const y2 = useTransform(smooth, [0, 1], ["105vh", "-26vh"]);
  const x2 = useTransform(smooth, [0, 0.4, 0.8, 1], [0, -16, 12, -6]);
  const r2 = useTransform(smooth, [0, 0.5, 1], [5, -6, 4]);

  const y3 = useTransform(smooth, [0, 1], ["125vh", "-12vh"]);
  const x3 = useTransform(smooth, [0, 0.5, 1], [0, 12, -12]);
  const r3 = useTransform(smooth, [0, 0.5, 1], [-5, 4, -4]);

  const y4 = useTransform(smooth, [0, 1], ["145vh", "-30vh"]);
  const x4 = useTransform(smooth, [0, 0.45, 0.85, 1], [0, -12, 10, -4]);
  const r4 = useTransform(smooth, [0, 0.5, 1], [4, -5, 3]);

  return (
    <div
      aria-hidden="true"
      className="hidden xl:block fixed inset-0 z-20 pointer-events-none overflow-hidden"
    >
      {/* Left margin pink balloon */}
      <motion.div
        style={{ y: y1, x: x1, rotate: r1 }}
        className="absolute left-5 top-0 opacity-75"
      >
        <BalloonSvg fillColor="#F48AA8" className="w-12 h-22" />
      </motion.div>

      {/* Right margin mint balloon */}
      <motion.div
        style={{ y: y2, x: x2, rotate: r2 }}
        className="absolute right-6 top-0 opacity-70"
      >
        <BalloonSvg fillColor="#A9DCCB" className="w-14 h-24" />
      </motion.div>

      {/* Left margin soft yellow balloon */}
      <motion.div
        style={{ y: y3, x: x3, rotate: r3 }}
        className="absolute left-10 top-0 opacity-75"
      >
        <BalloonSvg fillColor="#FFD76A" className="w-10 h-18" />
      </motion.div>

      {/* Right margin lavender balloon */}
      <motion.div
        style={{ y: y4, x: x4, rotate: r4 }}
        className="absolute right-10 top-0 opacity-70"
      >
        <BalloonSvg fillColor="#B8A6E8" className="w-12 h-20" />
      </motion.div>
    </div>
  );
}
