import { panoramaFallback, panoramaSlots, type PanoramaSlotConfig } from '@/content/panoramas';

export function isHourInRange(hour: number, startHour: number, endHour: number): boolean {
  if (!Number.isFinite(hour) || hour < 0 || hour > 23) return false;
  if (startHour === endHour) return false;
  if (startHour < endHour) {
    return hour >= startHour && hour < endHour;
  }
  // Wraps midnight (e.g. 19 -> 5)
  return hour >= startHour || hour < endHour;
}

export function getPanoramaSlotForHour(
  hour: number,
  slots: PanoramaSlotConfig[] = panoramaSlots
): PanoramaSlotConfig {
  const normalized = Math.floor(hour);
  const match = slots.find((s) => isHourInRange(normalized, s.startHour, s.endHour));
  return match ?? panoramaFallback;
}

export function getPanoramaSlotForDate(
  date: Date = new Date(),
  slots: PanoramaSlotConfig[] = panoramaSlots
): PanoramaSlotConfig {
  const hour = date.getHours();
  if (!Number.isFinite(hour)) return panoramaFallback;
  return getPanoramaSlotForHour(hour, slots);
}

export function formatSlotLabel(slot: PanoramaSlotConfig): string {
  return slot.label;
}
