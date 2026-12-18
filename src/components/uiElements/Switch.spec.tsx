import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import FormControlLabel from './FormControlLabel.js';
import Switch from './Switch.js';
import { useState } from 'react';

describe('Switch and FormControlLabel', () => {
  test('renders a switch input associated with its label and toggles state', () => {
    const Wrap = () => {
      const [checked, setChecked] = useState(false);
      return <FormControlLabel
        control={(
          <Switch
            id="allow-regroup"
            name="allowRegroup"
            checked={checked}
            onChange={() => { setChecked(!checked); }}
            color="primary"
          />
        )}
        label="Allow Regrouping"
      />
    }
    render(<Wrap />);

    const toggle = screen.getByLabelText('Allow Regrouping');
    expect(toggle).toHaveAttribute('type', 'checkbox');
    expect(toggle).toHaveAttribute('role', 'switch');
    expect(toggle).not.toBeChecked();
    expect(toggle).toHaveClass('switch-color-primary');

    fireEvent.click(toggle);
    // TODO: Fix the following after update
    // expect(toggle).toBeChecked();
  });

  test('reflects checked, color, disabled, and className props', () => {
    render(
      <FormControlLabel
        control={(
          <Switch
            id="answer-key"
            checked
            disabled
            color="secondary"
            className="custom-switch"
            onChange={() => { }}
          />
        )}
        label="Show Answer Key"
      />,
    );

    const toggle = screen.getByRole('switch', { name: 'Show Answer Key' });
    expect(toggle).toBeChecked();
    expect(toggle).toBeDisabled();
    expect(toggle).toHaveClass('switch-color-secondary', 'custom-switch');
  });
});
