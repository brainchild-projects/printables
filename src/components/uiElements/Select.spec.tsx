import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, test, vi } from 'vitest';
import FormControl from './FormControl.js';
import InputLabel from './InputLabel.js';
import Select from './Select.js';

describe('Select and InputLabel', () => {
  test('renders native select associated with InputLabel and handles change', () => {
    const onChange = vi.fn();

    render(
      <FormControl variant="filled" fullWidth>
        <InputLabel htmlFor="paper-size">Paper Size</InputLabel>
        <Select
          native
          id="paper-size"
          name="paperSize"
          value="Letter"
          fullWidth
          data-testid="paper-size-select"
          onChange={onChange}
        >
          <option value="Letter">US Letter</option>
          <option value="A4">A4</option>
        </Select>
      </FormControl>,
    );

    const select = screen.getByLabelText('Paper Size');
    expect(select.tagName).toBe('SELECT');
    expect(select).toHaveValue('Letter');
    expect(screen.getByTestId('paper-size-select')).toBe(select);

    fireEvent.change(select, { target: { value: 'A4' } });
    expect(onChange).toHaveBeenCalledTimes(1);
  });

  test('supports outlined and standard variants', () => {
    const { container } = render(
      <Select id="font-size" name="fontSize" variant="outlined" value="20" onChange={() => {}}>
        <option value="20">20</option>
      </Select>,
    );

    expect(container.firstChild).toHaveClass('select-variant-outlined');
  });
});
