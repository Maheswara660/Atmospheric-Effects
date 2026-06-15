/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type EffectType = 'snowflakes' | 'balloons' | null;

export interface Particle {
  id: string;
  type: 'snowflake' | 'balloon';
  x: number; // percentage from left, e.g. 5 to 95
  size: number; // size in pixels
  color: string; // color value (hex, class or tailwind inline color)
  delay: number; // animation delay in seconds
  duration: number; // animation duration in seconds
  sway: number; // horizontal sway distance
  rotate: number; // angle or tilt
  opacity: number; // base opacity
}
