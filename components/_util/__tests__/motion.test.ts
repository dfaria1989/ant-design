import type { MotionEndEventHandler, MotionEventHandler } from 'rc-motion';

import initCollapseMotion, { getTransitionName } from '../motion';

describe('motion', () => {
  describe('initCollapseMotion', () => {
    it('should return motion config with default prefix', () => {
      const motion = initCollapseMotion();
      expect(motion.motionName).toBe('ant-motion-collapse');
      expect(motion.motionDeadline).toBe(500);
    });

    it('should return motion config with custom prefix', () => {
      const motion = initCollapseMotion('custom');
      expect(motion.motionName).toBe('custom-motion-collapse');
    });

    it('should include all required motion handlers', () => {
      const motion = initCollapseMotion();
      expect(motion.onAppearStart).toBeDefined();
      expect(motion.onEnterStart).toBeDefined();
      expect(motion.onAppearActive).toBeDefined();
      expect(motion.onEnterActive).toBeDefined();
      expect(motion.onLeaveStart).toBeDefined();
      expect(motion.onLeaveActive).toBeDefined();
      expect(motion.onAppearEnd).toBeDefined();
      expect(motion.onEnterEnd).toBeDefined();
      expect(motion.onLeaveEnd).toBeDefined();
    });

    it('onAppearStart/onEnterStart should return height 0 and opacity 0', () => {
      const motion = initCollapseMotion();
      const node = document.createElement('div');
      expect((motion.onAppearStart as MotionEventHandler)!(node)).toEqual({
        height: 0,
        opacity: 0,
      });
      expect((motion.onEnterStart as MotionEventHandler)!(node)).toEqual({ height: 0, opacity: 0 });
    });

    it('onAppearActive/onEnterActive should return scrollHeight and opacity 1', () => {
      const motion = initCollapseMotion();
      const node = document.createElement('div');
      Object.defineProperty(node, 'scrollHeight', { value: 100 });
      expect((motion.onAppearActive as MotionEventHandler)!(node)).toEqual({
        height: 100,
        opacity: 1,
      });
      expect((motion.onEnterActive as MotionEventHandler)!(node)).toEqual({
        height: 100,
        opacity: 1,
      });
    });

    it('onLeaveStart should return current offsetHeight', () => {
      const motion = initCollapseMotion();
      const node = document.createElement('div');
      Object.defineProperty(node, 'offsetHeight', { value: 50 });
      expect((motion.onLeaveStart as MotionEventHandler)!(node)).toEqual({ height: 50 });
    });

    it('onLeaveActive should return height 0 and opacity 0', () => {
      const motion = initCollapseMotion();
      const node = document.createElement('div');
      expect((motion.onLeaveActive as MotionEventHandler)!(node)).toEqual({
        height: 0,
        opacity: 0,
      });
    });

    it('onAppearEnd should return true for deadline event', () => {
      const motion = initCollapseMotion();
      expect((motion.onAppearEnd as MotionEndEventHandler)!(null!, { deadline: true })).toBe(true);
    });

    it('onEnterEnd should return true for height transition', () => {
      const motion = initCollapseMotion();
      expect(
        (motion.onEnterEnd as MotionEndEventHandler)!(null!, {
          propertyName: 'height',
        } as TransitionEvent),
      ).toBe(true);
    });

    it('onLeaveEnd should return false for non-height transition', () => {
      const motion = initCollapseMotion();
      expect(
        (motion.onLeaveEnd as MotionEndEventHandler)!(null!, {
          propertyName: 'opacity',
        } as TransitionEvent),
      ).toBe(false);
    });
  });

  describe('getTransitionName', () => {
    it('should return custom transitionName when provided', () => {
      expect(getTransitionName('ant', 'slide-up', 'custom-transition')).toBe('custom-transition');
    });

    it('should generate transition name from prefix and motion', () => {
      expect(getTransitionName('ant', 'slide-up')).toBe('ant-slide-up');
    });

    it('should generate transition name with custom prefix', () => {
      expect(getTransitionName('my-app', 'fade')).toBe('my-app-fade');
    });

    it('should return undefined transitionName when explicitly passed undefined', () => {
      expect(getTransitionName('ant', 'zoom')).toBe('ant-zoom');
    });
  });
});
