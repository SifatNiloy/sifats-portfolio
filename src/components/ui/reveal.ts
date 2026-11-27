import type { CSSProperties } from 'react';

/** Inline style that staggers a `[data-reveal]` element's entrance animation. */
export const revealDelay = (ms: number): CSSProperties =>
  ({ '--reveal-delay': `${ms}ms` }) as CSSProperties;
