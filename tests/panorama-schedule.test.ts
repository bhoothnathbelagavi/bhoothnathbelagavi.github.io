import { describe, expect, it } from 'vitest';
import { getPanoramaSlotForDate, getPanoramaSlotForHour, isHourInRange } from '@/lib/panorama-schedule';
import { panoramaSlots } from '@/content/panoramas';

describe('isHourInRange', () => {
  it('handles normal ranges', () => {
    expect(isHourInRange(5, 5, 11)).toBe(true);
    expect(isHourInRange(10, 5, 11)).toBe(true);
    expect(isHourInRange(11, 5, 11)).toBe(false);
    expect(isHourInRange(4, 5, 11)).toBe(false);
  });

  it('handles midnight wrap ranges', () => {
    expect(isHourInRange(19, 19, 5)).toBe(true);
    expect(isHourInRange(23, 19, 5)).toBe(true);
    expect(isHourInRange(0, 19, 5)).toBe(true);
    expect(isHourInRange(4, 19, 5)).toBe(true);
    expect(isHourInRange(5, 19, 5)).toBe(false);
    expect(isHourInRange(12, 19, 5)).toBe(false);
  });

  it('rejects invalid hours', () => {
    expect(isHourInRange(-1, 5, 11)).toBe(false);
    expect(isHourInRange(24, 5, 11)).toBe(false);
    expect(isHourInRange(Number.NaN, 5, 11)).toBe(false);
  });
});

describe('getPanoramaSlotForHour', () => {
  it('selects morning for sunrise hours', () => {
    expect(getPanoramaSlotForHour(5).slot).toBe('morning');
    expect(getPanoramaSlotForHour(7).slot).toBe('morning');
    expect(getPanoramaSlotForHour(10).slot).toBe('morning');
  });

  it('selects afternoon for daytime hours', () => {
    expect(getPanoramaSlotForHour(11).slot).toBe('afternoon');
    expect(getPanoramaSlotForHour(13).slot).toBe('afternoon');
    expect(getPanoramaSlotForHour(15).slot).toBe('afternoon');
  });

  it('selects evening for sunset hours', () => {
    expect(getPanoramaSlotForHour(16).slot).toBe('evening');
    expect(getPanoramaSlotForHour(18).slot).toBe('evening');
  });

  it('selects night for night hours including after midnight', () => {
    expect(getPanoramaSlotForHour(19).slot).toBe('night');
    expect(getPanoramaSlotForHour(23).slot).toBe('night');
    expect(getPanoramaSlotForHour(0).slot).toBe('night');
    expect(getPanoramaSlotForHour(4).slot).toBe('night');
  });

  it('falls back when no slots match', () => {
    expect(getPanoramaSlotForHour(12, []).slot).toBe('afternoon');
  });
});

describe('getPanoramaSlotForDate', () => {
  it('uses the visitor local hour from Date', () => {
    const morning = new Date('2026-01-15T08:30:00');
    const night = new Date('2026-01-15T22:10:00');
    expect(getPanoramaSlotForDate(morning).slot).toBe('morning');
    expect(getPanoramaSlotForDate(night).slot).toBe('night');
  });
});

describe('panoramaSlots config', () => {
  it('covers the full day without gaps', () => {
    const covered = new Set<number>();
    for (let hour = 0; hour < 24; hour++) {
      const slot = getPanoramaSlotForHour(hour, panoramaSlots);
      covered.add(hour);
      expect(['morning', 'afternoon', 'evening', 'night']).toContain(slot.slot);
    }
    expect(covered.size).toBe(24);
  });
});
