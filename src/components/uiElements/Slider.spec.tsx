import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, test, vi } from 'vitest';
import Slider from './Slider.js';

describe('Slider', () => {
  test('renders two native range inputs with bounds, marks, and scaled valuetext', () => {
    render(
      <div>
        <span id="range-label">Number Range</span>
        <Slider
          value={[5, 15]}
          min={0}
          max={20}
          step={1}
          marks={[
            { value: 0, label: '0' },
            { value: 10, label: '10' },
            { value: 20, label: '100' },
          ]}
          scale={(x) => (x <= 10 ? x : (x - 10) * 10)}
          aria-labelledby="range-label"
          data-testid="range-slider"
          className="custom-slider"
          onChange={vi.fn()}
        />
      </div>,
    );

    const group = screen.getByTestId('range-slider');
    expect(group).toHaveAttribute('role', 'group');
    expect(group).toHaveAttribute('aria-labelledby', 'range-label');
    expect(group).toHaveClass('custom-slider', 'slider-has-marks');

    const sliders = screen.getAllByRole('slider');
    expect(sliders).toHaveLength(2);

    const [minSlider, maxSlider] = sliders;
    expect(minSlider).toHaveAttribute('type', 'range');
    expect(minSlider).toHaveAttribute('min', '0');
    expect(minSlider).toHaveAttribute('max', '20');
    expect(minSlider).toHaveAttribute('step', '1');
    expect(minSlider).toHaveValue('5');
    expect(minSlider).toHaveAttribute('aria-valuetext', '5');

    expect(maxSlider).toHaveValue('15');
    expect(maxSlider).toHaveAttribute('aria-valuetext', '50');

    expect(screen.getByText('0')).toBeInTheDocument();
    expect(screen.getByText('10')).toBeInTheDocument();
    expect(screen.getByText('100')).toBeInTheDocument();
  });

  test('calls onChange and prevents thumb crossover', () => {
    const onChange = vi.fn();
    render(
      <Slider
        value={[4, 8]}
        min={0}
        max={10}
        onChange={onChange}
      />,
    );

    const [minSlider, maxSlider] = screen.getAllByRole('slider');

    fireEvent.change(minSlider, { target: { value: '2' } });
    expect(onChange).toHaveBeenLastCalledWith(expect.anything(), [2, 8]);

    fireEvent.change(minSlider, { target: { value: '10' } });
    expect(onChange).toHaveBeenLastCalledWith(expect.anything(), [8, 8]);

    fireEvent.change(maxSlider, { target: { value: '9' } });
    expect(onChange).toHaveBeenLastCalledWith(expect.anything(), [4, 9]);

    fireEvent.change(maxSlider, { target: { value: '1' } });
    expect(onChange).toHaveBeenLastCalledWith(expect.anything(), [4, 4]);
  });

  test('moves the nearest thumb when clicking along the track rail', () => {
    const onChange = vi.fn();
    render(
      <Slider
        value={[2, 8]}
        min={0}
        max={10}
        step={1}
        data-testid="track-slider"
        onChange={onChange}
      />,
    );

    const root = screen.getByTestId('track-slider');
    vi.spyOn(root, 'getBoundingClientRect').mockReturnValue({
      left: 0,
      top: 0,
      right: 100,
      bottom: 30,
      width: 100,
      height: 30,
      x: 0,
      y: 0,
      toJSON: () => ({}),
    });

    fireEvent.click(root, { clientX: 30 });
    expect(onChange).toHaveBeenLastCalledWith(expect.anything(), [3, 8]);

    fireEvent.click(root, { clientX: 90 });
    expect(onChange).toHaveBeenLastCalledWith(expect.anything(), [2, 9]);
  });

  test('disables both inputs and ignores track clicks when disabled', () => {
    const onChange = vi.fn();
    render(
      <Slider
        value={[2, 8]}
        min={0}
        max={10}
        disabled
        data-testid="disabled-slider"
        onChange={onChange}
      />,
    );

    const root = screen.getByTestId('disabled-slider');
    expect(root).toHaveClass('slider-disabled');

    const [minSlider, maxSlider] = screen.getAllByRole('slider');
    expect(minSlider).toBeDisabled();
    expect(maxSlider).toBeDisabled();

    vi.spyOn(root, 'getBoundingClientRect').mockReturnValue({
      left: 0,
      top: 0,
      right: 100,
      bottom: 30,
      width: 100,
      height: 30,
      x: 0,
      y: 0,
      toJSON: () => ({}),
    });
    fireEvent.click(root, { clientX: 50 });
    expect(onChange).not.toHaveBeenCalled();
  });
});
