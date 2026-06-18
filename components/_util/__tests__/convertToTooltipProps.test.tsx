import React from 'react';

import convertToTooltipProps from '../convertToTooltipProps';

describe('convertToTooltipProps', () => {
  it('should return null for undefined', () => {
    expect(convertToTooltipProps(undefined)).toBeNull();
  });

  it('should return null for null', () => {
    expect(convertToTooltipProps(null)).toBeNull();
  });

  it('should return tooltip props object as-is', () => {
    const tooltipProps = { title: 'test', placement: 'top' as const };
    expect(convertToTooltipProps(tooltipProps)).toBe(tooltipProps);
  });

  it('should wrap string content in title property', () => {
    const result = convertToTooltipProps('tooltip text');
    expect(result).toEqual({ title: 'tooltip text' });
  });

  it('should wrap number content in title property', () => {
    const result = convertToTooltipProps(123);
    expect(result).toEqual({ title: 123 });
  });

  it('should wrap React element in title property', () => {
    const element = <span>tooltip</span>;
    const result = convertToTooltipProps(element);
    expect(result).toEqual({ title: element });
  });

  it('should return object props with custom properties', () => {
    const props = { title: 'test', open: true, color: 'red' };
    expect(convertToTooltipProps(props)).toBe(props);
  });
});
