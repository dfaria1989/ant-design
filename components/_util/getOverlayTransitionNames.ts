import { getTransitionName } from './motion';

/**
 * Get the `transitionName` and `maskTransitionName` for overlay components
 * (Modal, Image preview, etc.) that use zoom + fade transitions.
 */
export default function getOverlayTransitionNames(
  rootPrefixCls: string,
  transitionName?: string,
  maskTransitionName?: string,
) {
  return {
    transitionName: getTransitionName(rootPrefixCls, 'zoom', transitionName),
    maskTransitionName: getTransitionName(rootPrefixCls, 'fade', maskTransitionName),
  };
}
