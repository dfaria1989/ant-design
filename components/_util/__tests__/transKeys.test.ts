import { groupKeysMap, groupDisabledKeysMap } from '../transKeys';

describe('transKeys', () => {
  describe('groupKeysMap', () => {
    it('should create a map from keys to indices', () => {
      const map = groupKeysMap(['a', 'b', 'c']);
      expect(map.get('a')).toBe(0);
      expect(map.get('b')).toBe(1);
      expect(map.get('c')).toBe(2);
    });

    it('should handle numeric keys', () => {
      const map = groupKeysMap([1, 2, 3]);
      expect(map.get(1)).toBe(0);
      expect(map.get(2)).toBe(1);
      expect(map.get(3)).toBe(2);
    });

    it('should handle empty array', () => {
      const map = groupKeysMap([]);
      expect(map.size).toBe(0);
    });

    it('should overwrite duplicate keys with last index', () => {
      const map = groupKeysMap(['a', 'b', 'a']);
      expect(map.get('a')).toBe(2);
      expect(map.size).toBe(2);
    });
  });

  describe('groupDisabledKeysMap', () => {
    it('should create a map of disabled item keys', () => {
      const dataSource = [
        { key: 'a', disabled: true },
        { key: 'b', disabled: false },
        { key: 'c', disabled: true },
      ];
      const map = groupDisabledKeysMap(dataSource);
      expect(map.get('a')).toBe(0);
      expect(map.has('b')).toBe(false);
      expect(map.get('c')).toBe(2);
    });

    it('should return empty map when no items are disabled', () => {
      const dataSource = [
        { key: 'a', disabled: false },
        { key: 'b', disabled: false },
      ];
      const map = groupDisabledKeysMap(dataSource);
      expect(map.size).toBe(0);
    });

    it('should handle empty array', () => {
      const map = groupDisabledKeysMap([]);
      expect(map.size).toBe(0);
    });

    it('should handle items without disabled property', () => {
      const dataSource = [{ key: 'a' }, { key: 'b' }] as any[];
      const map = groupDisabledKeysMap(dataSource);
      expect(map.size).toBe(0);
    });
  });
});
