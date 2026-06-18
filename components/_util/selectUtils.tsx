import * as React from 'react';

import type { RenderEmptyHandler } from '../config-provider/defaultRenderEmpty';
import DefaultRenderEmpty from '../config-provider/defaultRenderEmpty';
import type { SelectCommonPlacement } from './motion';
import type { TypeWarning } from './warning';

type RenderNode = React.ReactNode | ((props: Record<string, unknown>) => React.ReactNode);

/**
 * Resolve the placement for select-like components.
 * Falls back to `'bottomRight'` for RTL and `'bottomLeft'` otherwise.
 */
export function getSelectLikePlacement(
  placement: SelectCommonPlacement | undefined,
  direction?: string,
): SelectCommonPlacement {
  if (placement !== undefined) {
    return placement;
  }
  return direction === 'rtl' ? 'bottomRight' : 'bottomLeft';
}

/**
 * Normalize `allowClear` for select-like components.
 * When `true`, wraps the `clearIcon` into `{ clearIcon }`.
 */
export function getMergedAllowClear(
  allowClear: boolean | { clearIcon?: RenderNode } | undefined,
  clearIcon: RenderNode,
) {
  if (allowClear === true) {
    return { clearIcon };
  }
  return allowClear;
}

/**
 * Merge not-found-content with the `renderEmpty` fallback.
 */
export function getMergedNotFoundContent(
  notFoundContent: React.ReactNode | undefined,
  renderEmpty: RenderEmptyHandler | undefined,
  componentName: 'Select' | 'TreeSelect' | 'Cascader' | 'Transfer' | 'Mentions',
): React.ReactNode {
  if (notFoundContent !== undefined) {
    return notFoundContent;
  }
  return renderEmpty?.(componentName) || <DefaultRenderEmpty componentName={componentName} />;
}

/**
 * Common deprecated prop mappings shared by Select, TreeSelect, Cascader, and AutoComplete.
 */
export const SELECT_LIKE_DEPRECATED_PROPS: Record<string, string> = {
  dropdownMatchSelectWidth: 'popupMatchSelectWidth',
  dropdownStyle: 'styles.popup.root',
  dropdownClassName: 'classNames.popup.root',
  popupClassName: 'classNames.popup.root',
  dropdownRender: 'popupRender',
  onDropdownVisibleChange: 'onOpenChange',
};

/**
 * Warn about common select-like deprecated props.
 * Call inside `if (process.env.NODE_ENV !== 'production')`.
 *
 * @param warning - The warning instance from `devUseWarning`
 * @param props - The component props object
 * @param extraDeprecated - Additional deprecated prop mappings specific to the component
 */
export function warnSelectLikeDeprecations(
  warning: TypeWarning,
  props: Record<string, any>,
  extraDeprecated?: Record<string, string>,
): void {
  const allDeprecated = extraDeprecated
    ? { ...SELECT_LIKE_DEPRECATED_PROPS, ...extraDeprecated }
    : SELECT_LIKE_DEPRECATED_PROPS;

  Object.entries(allDeprecated).forEach(([oldProp, newProp]) => {
    warning.deprecated(!(oldProp in props), oldProp, newProp);
  });
}
