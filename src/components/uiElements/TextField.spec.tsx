import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, test, vi } from 'vitest';
import TextField from './TextField.js';

describe('TextField', () => {
  test('associates label with input and forwards change and blur events', () => {
    const onChange = vi.fn();
    const onBlur = vi.fn();

    render(
      <TextField
        id="paper-name"
        name="name"
        label="Paper Name"
        value="Letter"
        fullWidth
        onChange={onChange}
        onBlur={onBlur}
      />,
    );

    const input = screen.getByLabelText('Paper Name');
    expect(input).toHaveValue('Letter');
    expect(input).toHaveAttribute('name', 'name');

    fireEvent.change(input, { target: { value: 'A4' } });
    expect(onChange).toHaveBeenCalledTimes(1);

    fireEvent.blur(input);
    expect(onBlur).toHaveBeenCalledTimes(1);
  });

  test('forwards inputProps such as className, data-testid, min, max, step', () => {
    render(
      <TextField
        id="range-from"
        name="rangeFrom"
        label="From:"
        type="number"
        size="small"
        margin="dense"
        value={5}
        onChange={() => {}}
        inputProps={{
          min: 0,
          max: 100,
          step: 1,
          className: 'hidden-spinners',
          'data-testid': 'range-from-input',
        }}
      />,
    );

    const input = screen.getByTestId('range-from-input');
    expect(input).toHaveClass('hidden-spinners', 'textField-input-small');
    expect(input).toHaveAttribute('min', '0');
    expect(input).toHaveAttribute('max', '100');
    expect(input).toHaveAttribute('step', '1');
    expect(input).toHaveValue(5);
  });

  test('normalizes NaN numeric values to empty string', () => {
    render(
      <TextField
        id="nan-field"
        name="count"
        label="Count"
        type="number"
        value={Number.NaN}
        onChange={() => {}}
      />,
    );

    expect(screen.getByLabelText('Count')).toHaveValue(null);
  });
});
