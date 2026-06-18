import { isPresetSize, isValidGapNumber } from '../gapSize';

describe('gapSize', () => {
  describe('isPresetSize', () => {
    it('should return true for preset sizes', () => {
      expect(isPresetSize('small')).toBe(true);
      expect(isPresetSize('middle')).toBe(true);
      expect(isPresetSize('large')).toBe(true);
    });

    it('should return false for non-preset sizes', () => {
      expect(isPresetSize('tiny')).toBe(false);
      expect(isPresetSize('huge')).toBe(false);
      expect(isPresetSize('')).toBe(false);
    });

    it('should return false for undefined', () => {
      expect(isPresetSize(undefined)).toBe(false);
    });

    it('should return false for numbers', () => {
      expect(isPresetSize(10)).toBe(false);
      expect(isPresetSize(0)).toBe(false);
    });
  });

  describe('isValidGapNumber', () => {
    it('should return true for positive numbers', () => {
      expect(isValidGapNumber(10)).toBe(true);
      expect(isValidGapNumber(1)).toBe(true);
      expect(isValidGapNumber(100.5)).toBe(true);
    });

    it('should return false for 0', () => {
      expect(isValidGapNumber(0)).toBe(false);
    });

    it('should return false for NaN', () => {
      expect(isValidGapNumber(NaN)).toBe(false);
    });

    it('should return false for undefined', () => {
      expect(isValidGapNumber(undefined)).toBe(false);
    });

    it('should return false for string values', () => {
      expect(isValidGapNumber('small')).toBe(false);
      expect(isValidGapNumber('10')).toBe(false);
    });

    it('should return true for negative numbers', () => {
      expect(isValidGapNumber(-1)).toBe(true);
    });
  });
});
