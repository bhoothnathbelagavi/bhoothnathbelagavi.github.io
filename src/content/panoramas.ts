import type { Locale } from '@/types/content';

export type PanoramaSlot = 'morning' | 'afternoon' | 'evening' | 'night';

export type PanoramaSlotConfig = {
  slot: PanoramaSlot;
  /** Local hour (0-23) when this slot starts (inclusive). */
  startHour: number;
  /** Local hour (0-23) when this slot ends (exclusive), wraps midnight when <= startHour. */
  endHour: number;
  /** Path to equirectangular 360° image (place original asset here). */
  image: string;
  /** Optional low-res/static poster fallback. */
  poster: string;
  /** Alt text key handled in UI; keep a default here for safety. */
  label: string;
};

/**
 * Time boundaries are configurable. Hours use the visitor's local time.
 * Default mapping (per brief):
 * - Morning: sunrise period
 * - Afternoon: daytime scenery
 * - Evening: sunset
 * - Night: illuminated surroundings
 *
 * Adjust boundaries to match actual local conditions.
 */
export const panoramaSlots: PanoramaSlotConfig[] = [
  {
    slot: 'morning',
    startHour: 5,
    endHour: 11,
    image: '/images/panorama/bhootnath-morning-360.jpg',
    poster: '/images/panorama/bhootnath-morning-poster.jpg',
    label: 'Morning'
  },
  {
    slot: 'afternoon',
    startHour: 11,
    endHour: 16,
    image: '/images/panorama/bhootnath-afternoon-360.jpg',
    poster: '/images/panorama/bhootnath-afternoon-poster.jpg',
    label: 'Afternoon'
  },
  {
    slot: 'evening',
    startHour: 16,
    endHour: 19,
    image: '/images/panorama/bhootnath-evening-360.jpg',
    poster: '/images/panorama/bhootnath-evening-poster.jpg',
    label: 'Evening'
  },
  {
    slot: 'night',
    startHour: 19,
    endHour: 5,
    image: '/images/panorama/bhootnath-night-360.jpg',
    poster: '/images/panorama/bhootnath-night-poster.jpg',
    label: 'Night'
  }
];

export const panoramaFallback: PanoramaSlotConfig = {
  slot: 'afternoon',
  startHour: 0,
  endHour: 24,
  image: '/images/panorama/bhootnath-afternoon-360.jpg',
  poster: '/images/panorama/bhootnath-afternoon-poster.jpg',
  label: 'Daytime'
};

export const panoramaSceneLabels: Record<PanoramaSlot, Record<Locale, string>> = {
  morning: { en: 'Morning', kn: 'ಬೆಳಗ್ಗೆ', hi: 'सुबह', mr: 'सकाळ' },
  afternoon: { en: 'Afternoon', kn: 'ಮಧ್ಯಾಹ್ನ', hi: 'दोपहर', mr: 'दुपार' },
  evening: { en: 'Evening', kn: 'ಸಂಜೆ', hi: 'शाम', mr: 'संध्याकाळ' },
  night: { en: 'Night', kn: 'ರಾತ್ರಿ', hi: 'रात', mr: 'रात्र' }
};
