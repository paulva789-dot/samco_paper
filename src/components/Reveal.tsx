import { motion, useReducedMotion } from "framer-motion";
import type { Variant } from "framer-motion";
import type { ReactNode } from "react";

type AnimationType = "fade-up" | "zoom-in" | "slide-left" | "slide-right" | "fade";
type AsElement = "div" | "li" | "article" | "section";

interface RevealProps {
  children: ReactNode;
  type?: AnimationType;
  delay?: number;
  duration?: number;
  className?: string;
  /** Element the wrapper renders as — use "li" inside lists to keep markup valid. */
  as?: AsElement;
}

const variants: Record<AnimationType, { hidden: Variant; visible: Variant }> = {
  "fade-up": {
    hidden: { opacity: 0, y: 32 },
    visible: { opacity: 1, y: 0 }
  },
  "zoom-in": {
    hidden: { opacity: 0, scale: 0.94 },
    visible: { opacity: 1, scale: 1 }
  },
  "slide-left": {
    hidden: { opacity: 0, x: 48 },
    visible: { opacity: 1, x: 0 }
  },
  "slide-right": {
    hidden: { opacity: 0, x: -48 },
    visible: { opacity: 1, x: 0 }
  },
  fade: {
    hidden: { opacity: 0 },
    visible: { opacity: 1 }
  }
};

const elements = {
  div: motion.div,
  li: motion.li,
  article: motion.article,
  section: motion.section
} as const;

function Reveal({
  children,
  type = "fade-up",
  delay = 0,
  duration = 0.6,
  className,
  as = "div"
}: RevealProps) {
  const shouldReduceMotion = useReducedMotion();
  const variant = variants[type];
  const Element = elements[as];

  /* Readers who ask for reduced motion get the content, not the choreography. */
  if (shouldReduceMotion) {
    return <Element className={className}>{children}</Element>;
  }

  return (
    <Element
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
    </Element>
  );
}

export default Reveal;
