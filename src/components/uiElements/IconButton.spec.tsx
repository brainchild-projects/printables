import { FormEvent } from 'react';
import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { describe, expect, test, vi } from 'vitest';
import IconButton from './IconButton.js';

describe('IconButton', () => {
  test('renders a button with type="button" by default and handles clicks', async () => {
    const onClick = vi.fn();
    render(
      <IconButton aria-label="Menu" onClick={onClick}>
        <span>icon</span>
      </IconButton>,
    );

    const button = screen.getByRole('button', { name: 'Menu' });
    expect(button).toHaveAttribute('type', 'button');

    const user = userEvent.setup();
    await user.click(button);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  test('does not submit an enclosing form when clicked', async () => {
    const onSubmit = vi.fn((e: FormEvent) => e.preventDefault());
    const onClick = vi.fn();

    render(
      <form onSubmit={onSubmit}>
        <IconButton aria-label="Help" onClick={onClick}>
          <span>?</span>
        </IconButton>
      </form>,
    );

    const user = userEvent.setup();
    await user.click(screen.getByRole('button', { name: 'Help' }));
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(onSubmit).not.toHaveBeenCalled();
  });

  test('supports polymorphic anchor tag without type attribute', () => {
    render(
      <IconButton
        component="a"
        href="https://example.com"
        aria-label="External Link"
      >
        <span>link</span>
      </IconButton>,
    );

    const link = screen.getByRole('link', { name: 'External Link' });
    expect(link).toHaveAttribute('href', 'https://example.com');
    expect(link).not.toHaveAttribute('type');
  });

  test('applies size, color, edge, disabled, and custom className', () => {
    render(
      <IconButton
        aria-label="Disabled Action"
        color="inherit"
        size="large"
        edge="start"
        disabled
        className="custom-class"
      >
        <span>x</span>
      </IconButton>,
    );

    const button = screen.getByRole('button', { name: 'Disabled Action' });
    expect(button).toBeDisabled();
    expect(button).toHaveClass(
      'iconButton-color-inherit',
      'iconButton-size-large',
      'iconButton-edge-start',
      'iconButton-disabled',
      'custom-class',
    );
  });
});
