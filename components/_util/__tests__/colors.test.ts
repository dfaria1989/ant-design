import { isPresetColor, isPresetStatusColor } from '../colors';

describe('colors', () => {
  describe('isPresetColor', () => {
    it('should return true for preset colors', () => {
      expect(isPresetColor('blue')).toBe(true);
      expect(isPresetColor('red')).toBe(true);
      expect(isPresetColor('green')).toBe(true);
      expect(isPresetColor('gold')).toBe(true);
      expect(isPresetColor('cyan')).toBe(true);
      expect(isPresetColor('magenta')).toBe(true);
    });

    it('should return true for inverse colors by default', () => {
      expect(isPresetColor('blue-inverse')).toBe(true);
      expect(isPresetColor('red-inverse')).toBe(true);
      expect(isPresetColor('green-inverse')).toBe(true);
    });

    it('should return false for inverse colors when includeInverse is false', () => {
      expect(isPresetColor('blue-inverse', false)).toBe(false);
      expect(isPresetColor('red-inverse', false)).toBe(false);
    });

    it('should return true for preset colors when includeInverse is false', () => {
      expect(isPresetColor('blue', false)).toBe(true);
      expect(isPresetColor('red', false)).toBe(true);
    });

    it('should return false for non-preset colors', () => {
      expect(isPresetColor('#ff0000')).toBe(false);
      expect(isPresetColor('rgb(0,0,0)')).toBe(false);
      expect(isPresetColor('custom')).toBe(false);
    });

    it('should return false for undefined', () => {
      expect(isPresetColor(undefined)).toBe(false);
    });

    it('should return false for null', () => {
      expect(isPresetColor(null)).toBe(false);
    });
  });

  describe('isPresetStatusColor', () => {
    it('should return true for preset status colors', () => {
      expect(isPresetStatusColor('success')).toBe(true);
      expect(isPresetStatusColor('processing')).toBe(true);
      expect(isPresetStatusColor('error')).toBe(true);
      expect(isPresetStatusColor('default')).toBe(true);
      expect(isPresetStatusColor('warning')).toBe(true);
    });

    it('should return false for non-status colors', () => {
      expect(isPresetStatusColor('blue')).toBe(false);
      expect(isPresetStatusColor('info')).toBe(false);
      expect(isPresetStatusColor('danger')).toBe(false);
    });

    it('should return false for undefined', () => {
      expect(isPresetStatusColor(undefined)).toBe(false);
    });
  });
});
