import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { describe, expect, test, vi } from 'vitest';
import Button from './Button.js';

describe('Button', () => {
  test('renders a button with type="button" by default and handles clicks', async () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Add</Button>);

    const button = screen.getByRole('button', { name: 'Add' });
    expect(button).toHaveAttribute('type', 'button');

    const user = userEvent.setup();
    await user.click(button);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  test('defaults to type="button" and allows overriding to type="submit"', () => {
    render(
      <form>
        <Button>Cancel</Button>
        <Button type="submit">Save</Button>
      </form>,
    );

    expect(screen.getByRole('button', { name: 'Cancel' })).toHaveAttribute('type', 'button');
    expect(screen.getByRole('button', { name: 'Save' })).toHaveAttribute('type', 'submit');
  });

  test('renders startIcon and endIcon with children', () => {
    render(
      <Button
        variant="contained"
        color="primary"
        startIcon={<span data-testid="start-icon">+</span>}
        endIcon={<span data-testid="end-icon">-&gt;</span>}
      >
        Add Item
      </Button>,
    );

    const button = screen.getByRole('button', { name: /add item/i });
    expect(button).toContainElement(screen.getByTestId('start-icon'));
    expect(button).toContainElement(screen.getByTestId('end-icon'));
  });

  test('applies variant, color, size, disabled, and custom className', () => {
    render(
      <Button
        variant="outlined"
        color="secondary"
        size="large"
        disabled
        className="extra-btn"
      >
        Remove
      </Button>,
    );

    const button = screen.getByRole('button', { name: 'Remove' });
    expect(button).toBeDisabled();
    expect(button).toHaveClass(
      'button-outlined-secondary',
      'button-size-large',
      'button-disabled',
      'extra-btn',
    );
  });
});
