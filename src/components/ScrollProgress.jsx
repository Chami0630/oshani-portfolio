
import { motion, useScroll } from "motion/react";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[3px] origin-left bg-gradient-to-r from-violet-500 to-cyan-400 z-[60]"
      style={{ scaleX: scrollYProgress }}
    />
  );
}
