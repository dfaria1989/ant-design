import React from 'react';
import { fireEvent, render, waitFakeTimer } from '../../../tests/utils';

import ActionButton from '../ActionButton';

describe('ActionButton', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('should render children', () => {
    const { getByText } = render(<ActionButton prefixCls="ant-btn">OK</ActionButton>);
    expect(getByText('OK')).toBeTruthy();
  });

  it('should call close when clicked without actionFn', () => {
    const close = jest.fn();
    const { getByRole } = render(
      <ActionButton prefixCls="ant-btn" close={close}>
        OK
      </ActionButton>,
    );
    fireEvent.click(getByRole('button'));
    expect(close).toHaveBeenCalled();
  });

  it('should call actionFn and close when actionFn returns non-promise', () => {
    const close = jest.fn();
    const actionFn = jest.fn(() => 'result');
    const { getByRole } = render(
      <ActionButton prefixCls="ant-btn" close={close} actionFn={actionFn}>
        OK
      </ActionButton>,
    );
    fireEvent.click(getByRole('button'));
    expect(actionFn).toHaveBeenCalled();
    expect(close).toHaveBeenCalled();
  });

  it('should handle actionFn returning a promise that resolves', async () => {
    const close = jest.fn();
    const actionFn = jest.fn(() => Promise.resolve('done'));
    const { getByRole } = render(
      <ActionButton prefixCls="ant-btn" close={close} actionFn={actionFn}>
        OK
      </ActionButton>,
    );
    fireEvent.click(getByRole('button'));
    expect(actionFn).toHaveBeenCalled();
    await waitFakeTimer();
    expect(close).toHaveBeenCalled();
  });

  it('should handle actionFn returning a rejected promise', async () => {
    const close = jest.fn();
    const actionFn = jest.fn(
      () =>
        new Promise((_resolve, reject) => {
          setTimeout(() => reject(new Error('fail')), 0);
        }),
    );
    const { getByRole } = render(
      <ActionButton prefixCls="ant-btn" close={close} actionFn={actionFn} isSilent={() => true}>
        OK
      </ActionButton>,
    );
    fireEvent.click(getByRole('button'));
    await waitFakeTimer();
    expect(close).not.toHaveBeenCalled();
  });

  it('should suppress rejection when isSilent returns true', async () => {
    const close = jest.fn();
    const actionFn = jest.fn(
      () =>
        new Promise((_resolve, reject) => {
          setTimeout(() => reject(new Error('fail')), 0);
        }),
    );
    const isSilent = jest.fn(() => true);
    const { getByRole } = render(
      <ActionButton prefixCls="ant-btn" close={close} actionFn={actionFn} isSilent={isSilent}>
        OK
      </ActionButton>,
    );
    fireEvent.click(getByRole('button'));
    await waitFakeTimer();
    expect(isSilent).toHaveBeenCalled();
    expect(close).not.toHaveBeenCalled();
  });

  it('should pass event to actionFn when emitEvent is true', () => {
    const close = jest.fn();
    const actionFn = jest.fn();
    const { getByRole } = render(
      <ActionButton
        prefixCls="ant-btn"
        close={close}
        actionFn={actionFn}
        emitEvent
        quitOnNullishReturnValue
      >
        OK
      </ActionButton>,
    );
    fireEvent.click(getByRole('button'));
    expect(actionFn).toHaveBeenCalledWith(expect.any(Object));
    expect(close).toHaveBeenCalled();
  });

  it('should pass close to actionFn when actionFn.length > 0', () => {
    const close = jest.fn();
    const actionFn = jest.fn((_close: (...args: any[]) => void) => undefined);
    const { getByRole } = render(
      <ActionButton prefixCls="ant-btn" close={close} actionFn={actionFn}>
        OK
      </ActionButton>,
    );
    fireEvent.click(getByRole('button'));
    expect(actionFn).toHaveBeenCalledWith(close);
  });

  it('should auto focus button when autoFocus is true', () => {
    const { getByRole } = render(
      <ActionButton prefixCls="ant-btn" autoFocus>
        OK
      </ActionButton>,
    );
    const button = getByRole('button');
    jest.runAllTimers();
    expect(document.activeElement).toBe(button);
  });

  it('should prevent double click', () => {
    const close = jest.fn();
    const { getByRole } = render(
      <ActionButton prefixCls="ant-btn" close={close}>
        OK
      </ActionButton>,
    );
    const button = getByRole('button');
    fireEvent.click(button);
    fireEvent.click(button);
    expect(close).toHaveBeenCalledTimes(1);
  });

  it('should apply buttonProps', () => {
    const { getByRole } = render(
      <ActionButton prefixCls="ant-btn" buttonProps={{ disabled: true }}>
        OK
      </ActionButton>,
    );
    expect(getByRole('button')).toBeDisabled();
  });

  it('should handle emitEvent with promise actionFn', async () => {
    const close = jest.fn();
    const actionFn = jest.fn(() => Promise.resolve('done'));
    const { getByRole } = render(
      <ActionButton prefixCls="ant-btn" close={close} actionFn={actionFn} emitEvent>
        OK
      </ActionButton>,
    );
    fireEvent.click(getByRole('button'));
    await waitFakeTimer();
    expect(close).toHaveBeenCalled();
  });
});
