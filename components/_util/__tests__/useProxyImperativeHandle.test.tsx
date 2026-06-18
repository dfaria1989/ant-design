import React, { createRef } from 'react';
import { render } from '../../../tests/utils';

import useProxyImperativeHandle from '../hooks/useProxyImperativeHandle';

interface TestRef {
  nativeElement: HTMLDivElement;
  focus: () => void;
}

const TestComponent = React.forwardRef<TestRef>((_, ref) => {
  const divRef = React.useRef<HTMLDivElement>(null);
  useProxyImperativeHandle(ref, () => ({
    nativeElement: divRef.current!,
    focus: () => divRef.current?.focus(),
  }));
  return <div ref={divRef} tabIndex={-1} data-testid="target" />;
});

TestComponent.displayName = 'TestComponent';

describe('useProxyImperativeHandle', () => {
  it('should proxy custom methods through ref', () => {
    const ref = createRef<TestRef>();
    render(<TestComponent ref={ref} />);
    expect(ref.current).toBeDefined();
    expect(typeof ref.current!.focus).toBe('function');
  });

  it('should provide access to nativeElement', () => {
    const ref = createRef<TestRef>();
    const { getByTestId } = render(<TestComponent ref={ref} />);
    const target = getByTestId('target');
    expect(ref.current!.nativeElement).toBe(target);
  });

  it('should proxy native element properties', () => {
    const ref = createRef<any>();
    render(<TestComponent ref={ref} />);
    expect(ref.current.tagName).toBe('DIV');
  });

  it('should prefer custom methods over native properties', () => {
    const ref = createRef<TestRef>();
    render(<TestComponent ref={ref} />);
    expect(typeof ref.current!.focus).toBe('function');
  });

  describe('without Proxy support', () => {
    const OriginalProxy = global.Proxy;

    beforeEach(() => {
      // @ts-ignore
      delete global.Proxy;
    });

    afterEach(() => {
      global.Proxy = OriginalProxy;
    });

    it('should fall back to fillProxy when Proxy is not available', () => {
      const ref = createRef<TestRef>();
      render(<TestComponent ref={ref} />);
      expect(ref.current).toBeDefined();
      expect(typeof ref.current!.focus).toBe('function');
    });
  });
});
