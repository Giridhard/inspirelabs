/**
 * Curated easing curves used across animations.
 * Match the CSS variables in globals.css for consistency.
 */
export const easings = {
  editorial: [0.22, 1, 0.36, 1] as const,
  ember: [0.65, 0, 0.35, 1] as const,
  spring: [0.34, 1.56, 0.64, 1] as const,
  outExpo: [0.19, 1, 0.22, 1] as const,
  inOutSine: [0.37, 0, 0.63, 1] as const,
} as const;

export type EaseName = keyof typeof easings;
