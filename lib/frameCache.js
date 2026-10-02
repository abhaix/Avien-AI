export const FRAME_COUNT = 240;

/**
 * Maps frame index (0..239) to WebP frame file path.
 * Matches CinematicHero logic (offset by +30, clamped 1..240).
 */
export function currentFrameSrc(index) {
  const frameNumber = Math.min(240, Math.max(1, index + 30));
  return `/Extracted_Frames_WebP/frame_${String(frameNumber).padStart(4, "0")}.webp`;
}

/**
 * Global in-memory image cache shared across SplashScreen and CinematicHero
 */
export const globalFrameCache = {};
