import React from 'react';
import { render } from '@testing-library/react-native';
import ProgressRing from '../../src/components/ProgressRing';

describe('ProgressRing', () => {
  it('renders correctly with given props', () => {
    const { getByText } = render(
      <ProgressRing value={75} label="完成度" color="#4CAF50" />
    );

    expect(getByText('75%')).toBeTruthy();
    expect(getByText('完成度')).toBeTruthy();
  });

  it('clamps value between 0 and 100', () => {
    const { getByText: getByText150 } = render(
      <ProgressRing value={150} label="Test" color="#4CAF50" />
    );
    expect(getByText150('100%')).toBeTruthy();

    const { getByText: getByTextNeg } = render(
      <ProgressRing value={-10} label="Test" color="#4CAF50" />
    );
    expect(getByTextNeg('0%')).toBeTruthy();
  });
});