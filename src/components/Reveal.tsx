import { motion, useReducedMotion } from "framer-motion";
import type { Variant } from "framer-motion";
import type { ReactNode } from "react";

type AnimationType =
  | "fade-up"
  | "zoom-in"
  | "slide-left"
  | "slide-right"
  | "fade"
  | "unroll";
type AsElement = "div" | "li" | "article" | "section";

interface RevealProps {
  children: ReactNode;
  type?: AnimationType;
  delay?: number;
  className?: string;
  /** Element the wrapper renders as — use "li" inside lists to keep markup valid. */
  as?: AsElement;
}

const variants: Record<AnimationType, { hidden: Variant; visible: Variant }> = {
  "fade-up": {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  },
  "zoom-in": {
    hidden: { opacity: 0, scale: 0.94 },
    visible: { opacity: 1, scale: 1 }
  },
  "slide-left": {
    hidden: { opacity: 0, x: 24 },
    visible: { opacity: 1, x: 0 }
  },
  "slide-right": {
    hidden: { opacity: 0, x: -24 },
    visible: { opacity: 1, x: 0 }
  },
  fade: {
    hidden: { opacity: 0 },
    visible: { opacity: 1 }
  },
  /* A sheet let down from the line above it. The sides stay open for that line. */
  unroll: {
    hidden: { clipPath: "inset(0px -100vw 100% -100vw)" },
    visible: { clipPath: "inset(0px -100vw 0% -100vw)" }
  }
};

/* Movement springs and can be interrupted; opacity only ever fades. */
const spatial = { type: "spring", stiffness: 380, damping: 31.2 } as const;
const effects = { duration: 0.25, ease: "easeOut" } as const;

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
          transition: {
            ...spatial,
            delay,
            opacity: { ...effects, delay },
            clipPath: { duration: 0.6, ease: [0.2, 0.8, 0.2, 1], delay }
          }
        }
      }}
    >
      {children}
    </Element>
  );
}

export default Reveal;
