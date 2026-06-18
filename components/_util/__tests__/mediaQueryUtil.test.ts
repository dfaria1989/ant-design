import { addMediaQueryListener, removeMediaQueryListener } from '../mediaQueryUtil';

describe('mediaQueryUtil', () => {
  describe('addMediaQueryListener', () => {
    it('should call addEventListener when available', () => {
      const handler = jest.fn();
      const mql = {
        addEventListener: jest.fn(),
      } as unknown as MediaQueryList;

      addMediaQueryListener(mql, handler);
      expect(mql.addEventListener).toHaveBeenCalledWith('change', handler);
    });

    it('should fall back to addListener when addEventListener is unavailable', () => {
      const handler = jest.fn();
      const mql = {
        addEventListener: undefined,
        addListener: jest.fn(),
      } as unknown as MediaQueryList;

      addMediaQueryListener(mql, handler);
      expect(mql.addListener).toHaveBeenCalledWith(handler);
    });

    it('should not throw when neither method is available', () => {
      const handler = jest.fn();
      const mql = {
        addEventListener: undefined,
        addListener: undefined,
      } as unknown as MediaQueryList;

      expect(() => addMediaQueryListener(mql, handler)).not.toThrow();
    });
  });

  describe('removeMediaQueryListener', () => {
    it('should call removeEventListener when available', () => {
      const handler = jest.fn();
      const mql = {
        removeEventListener: jest.fn(),
      } as unknown as MediaQueryList;

      removeMediaQueryListener(mql, handler);
      expect(mql.removeEventListener).toHaveBeenCalledWith('change', handler);
    });

    it('should fall back to removeListener when removeEventListener is unavailable', () => {
      const handler = jest.fn();
      const mql = {
        removeEventListener: undefined,
        removeListener: jest.fn(),
      } as unknown as MediaQueryList;

      removeMediaQueryListener(mql, handler);
      expect(mql.removeListener).toHaveBeenCalledWith(handler);
    });

    it('should not throw when neither method is available', () => {
      const handler = jest.fn();
      const mql = {
        removeEventListener: undefined,
        removeListener: undefined,
      } as unknown as MediaQueryList;

      expect(() => removeMediaQueryListener(mql, handler)).not.toThrow();
    });
  });
});
