"use client";

import { cancelFrame, frame, type FrameData } from "motion/react";
import { useEffect, useRef } from "react";

/**
 * Per-frame callback on motion's frameloop that is only scheduled while
 * `active` is true and the document is visible. Unlike `useAnimationFrame`,
 * nothing runs at all while inactive.
 */
export function useFrameLoop(callback: (delta: number) => void, active: boolean) {
  const cb = useRef(callback);
  useEffect(() => {
    cb.current = callback;
  });

  useEffect(() => {
    if (!active) return;
    let running = false;
    const tick = ({ delta }: FrameData) => cb.current(delta);
    const start = () => {
      if (running || document.hidden) return;
      running = true;
      frame.update(tick, true);
    };
    const stop = () => {
      running = false;
      cancelFrame(tick);
    };
    const onVisibility = () => (document.hidden ? stop() : start());
    start();
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      stop();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [active]);
}
