import { ease } from "./utils";

/** CSS form of the shared out-expo curve. */
export const easeOutExpoCss = `cubic-bezier(${ease.outExpo.join(", ")})`;

/**
 * CSS-driven entrance keyframes for above-the-fold content. They run from the
 * very first paint (no hydration needed), so the hero is never blocked on JS
 * for LCP. Rendered via React 19's deduped, hoisted <style href precedence>.
 */
export const ENTRANCE_STYLE_HREF = "motion-entrance";
export const entranceCss = `
@keyframes me-rise{from{transform:translateY(110%) rotate(4deg)}to{transform:none}}
@keyframes me-fade-up{from{opacity:0;transform:translateY(24px);filter:blur(10px)}to{opacity:1;transform:none;filter:none}}
@keyframes me-lift{from{transform:translateY(40px)}to{transform:none}}
@keyframes me-card{from{opacity:0;clip-path:inset(10% 10% 10% 10% round 40px)}to{opacity:1;clip-path:inset(0% 0% 0% 0% round 32px)}}
.me-rise{animation:me-rise 1s ${easeOutExpoCss} both}
.me-fade-up{animation:me-fade-up 1s ${easeOutExpoCss} both}
.me-lift{animation:me-lift 1.4s ${easeOutExpoCss} both}
.me-card{animation:me-card 1.4s ${easeOutExpoCss} both}
@media (prefers-reduced-motion:reduce){.me-rise,.me-fade-up,.me-lift,.me-card{animation:none}}
`;

/** Inline delay for an entrance class. */
export const entranceDelay = (seconds: number) => ({ animationDelay: `${seconds}s` });
