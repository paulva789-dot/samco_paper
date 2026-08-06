import { motion } from "framer-motion";
import type { Variant } from "framer-motion";
import type { ReactNode } from "react";

type AnimationType = "fade-up" | "zoom-in" | "slide-left" | "slide-right" | "fade";

interface RevealProps {
  children: ReactNode;
  type?: AnimationType;
  delay?: number;
  duration?: number;
  className?: string;
}

const variants: Record<AnimationType, { hidden: Variant; visible: Variant }> = {
  "fade-up": {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 }
  },
  "zoom-in": {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1 }
  },
  "slide-left": {
    hidden: { opacity: 0, x: 80 },
    visible: { opacity: 1, x: 0 }
  },
  "slide-right": {
    hidden: { opacity: 0, x: -80 },
    visible: { opacity: 1, x: 0 }
  },
  "fade": {
    hidden: { opacity: 0 },
    visible: { opacity: 1 }
  }
};

function Reveal({ children, type = "fade-up", delay = 0, duration = 0.8, className }: RevealProps) {
  const variant = variants[type];

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={{
        hidden: variant.hidden,
        visible: {
          ...variant.visible,
          transition: { duration, delay, ease: "easeOut" }
        }
      }}
    >
      {children}
    </motion.div>
  );
}

export default Reveal;