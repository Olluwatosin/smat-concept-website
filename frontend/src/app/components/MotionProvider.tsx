"use client";

import { MotionConfig } from "framer-motion";

/**
 * Honours prefers-reduced-motion for every framer-motion animation beneath it.
 *
 * This used to live in the root layout, which pulled framer-motion into the
 * shared bundle for all 34 routes — including the ones that never animate.
 * Each page that uses motion now wraps its own body instead, so Next can
 * code-split the library per route.
 *
 * The CSS `@media (prefers-reduced-motion)` block in globals.css covers CSS
 * animations; framer-motion drives inline styles and needs this as well.
 */
export default function MotionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
