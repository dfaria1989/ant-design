import React from 'react';

import getAllowClear from '../getAllowClear';

describe('getAllowClear', () => {
  it('should return undefined when allowClear is falsy', () => {
    expect(getAllowClear(false)).toBeUndefined();
    expect(getAllowClear(undefined)).toBeUndefined();
  });

  it('should return object with default clearIcon when allowClear is true', () => {
    const result = getAllowClear(true);
    expect(result).toBeDefined();
    expect(typeof result).toBe('object');
    expect((result as { clearIcon: React.ReactNode }).clearIcon).toBeDefined();
  });

  it('should return the original object when allowClear has clearIcon', () => {
    const customIcon = <span>X</span>;
    const allowClear = { clearIcon: customIcon };
    const result = getAllowClear(allowClear);
    expect(result).toBe(allowClear);
  });

  it('should return object with default clearIcon when allowClear is object without clearIcon', () => {
    const allowClear = {} as any;
    const result = getAllowClear(allowClear);
    expect(result).toBeDefined();
    expect(typeof result).toBe('object');
    expect((result as { clearIcon: React.ReactNode }).clearIcon).toBeDefined();
  });
});
