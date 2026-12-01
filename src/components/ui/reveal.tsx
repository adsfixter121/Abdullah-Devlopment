"use client";

import { motion, type HTMLMotionProps } from "motion/react";
import { ease } from "@/lib/utils";

type RevealProps = HTMLMotionProps<"div"> & {
  delay?: number;
  y?: number;
  blur?: boolean;
  /** Render as a list item to keep list semantics valid. */
  as?: "div" | "li";
};

/** Fade + lift into view, once. */
export function Reveal({ delay = 0, y = 28, blur = true, as = "div", children, ...rest }: RevealProps) {
  const Comp = (as === "li" ? motion.li : motion.div) as typeof motion.div;
  return (
    <Comp
      initial={{ opacity: 0, y, filter: blur ? "blur(8px)" : "blur(0px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.9, delay, ease: ease.outExpo }}
      {...rest}
    >
      {children}
    </Comp>
  );
}
