import { renderHook, act } from '../../../tests/utils';

import useMultipleSelect from '../hooks/useMultipleSelect';

describe('useMultipleSelect', () => {
  const getKey = (item: { key: string }) => item.key;
  const data = [{ key: 'a' }, { key: 'b' }, { key: 'c' }, { key: 'd' }, { key: 'e' }];

  it('should select a range of items', () => {
    const { result } = renderHook(() => useMultipleSelect(getKey));
    const [multipleSelect] = result.current;

    const selectedKeys = new Set<string>();
    let changedKeys: string[];

    act(() => {
      changedKeys = multipleSelect(0, data, selectedKeys);
    });

    expect(changedKeys!).toEqual(['a']);
    expect(selectedKeys.has('a')).toBe(true);
  });

  it('should select range between previous and current index', () => {
    const { result } = renderHook(() => useMultipleSelect(getKey));

    const selectedKeys = new Set<string>();

    act(() => {
      result.current[1](0);
    });

    let changedKeys: string[];
    act(() => {
      changedKeys = result.current[0](3, data, selectedKeys);
    });

    expect(changedKeys!).toEqual(['a', 'b', 'c', 'd']);
    expect(selectedKeys.size).toBe(4);
  });

  it('should deselect range when all items are already selected', () => {
    const { result } = renderHook(() => useMultipleSelect(getKey));

    const selectedKeys = new Set<string>(['a', 'b', 'c']);

    act(() => {
      result.current[1](0);
    });

    let changedKeys: string[];
    act(() => {
      changedKeys = result.current[0](2, data, selectedKeys);
    });

    expect(changedKeys!).toEqual(['a', 'b', 'c']);
    expect(selectedKeys.size).toBe(0);
  });

  it('should update previous selected index', () => {
    const { result } = renderHook(() => useMultipleSelect(getKey));

    act(() => {
      result.current[1](2);
    });

    const selectedKeys = new Set<string>();
    let changedKeys: string[];
    act(() => {
      changedKeys = result.current[0](4, data, selectedKeys);
    });

    expect(changedKeys!).toEqual(['c', 'd', 'e']);
  });

  it('should handle updatePrevSelectedIndex with null', () => {
    const { result } = renderHook(() => useMultipleSelect(getKey));

    act(() => {
      result.current[1](2);
    });

    act(() => {
      result.current[1](null);
    });

    const selectedKeys = new Set<string>();
    let changedKeys: string[];
    act(() => {
      changedKeys = result.current[0](1, data, selectedKeys);
    });

    expect(changedKeys!).toEqual(['b']);
  });
});
