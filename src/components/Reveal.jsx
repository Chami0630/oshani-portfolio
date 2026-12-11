
import { motion, useReducedMotion } from "motion/react";

export default function Reveal({
  children,
  delay = 0,
  direction = "up",
  className = "",
}) {
  const shouldReduceMotion = useReducedMotion();

  const directions = {
    up: { x: 0, y: 35 },
    down: { x: 0, y: -35 },
    left: { x: 35, y: 0 },
    right: { x: -35, y: 0 },
  };

  return (
    <motion.div
      initial={
        shouldReduceMotion
          ? false
          : { opacity: 0, ...directions[direction] }
      }
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.7,
        delay: shouldReduceMotion ? 0 : delay,
        ease: "easeOut",
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
