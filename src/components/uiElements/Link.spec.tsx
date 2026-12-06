import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Link as RouterLink } from 'react-router-dom';
import { describe, expect, test, vi } from 'vitest';
import Link from './Link.js';

describe('Link', () => {
  test('renders a native anchor element with default color and hover underline', () => {
    render(<Link href="https://example.com">Example</Link>);

    const link = screen.getByRole('link', { name: 'Example' });
    expect(link.tagName).toEqual('A');
    expect(link).toHaveAttribute('href', 'https://example.com');
    expect(link).toHaveClass('link-color-primary', 'link-underline-hover');
  });

  test('applies color, underline, and custom className props', () => {
    render(
      <Link
        href="#section"
        color="secondary"
        underline="always"
        className="custom-link"
      >Jump</Link>,
    );

    const link = screen.getByRole('link', { name: 'Jump' });
    expect(link).toHaveClass('link-color-secondary', 'link-underline-always', 'custom-link');
  });

  test('supports polymorphic React Router Link component', () => {
    const onClick = vi.fn();

    render(
      <MemoryRouter>
        <Link component={RouterLink} to="/calendar" onClick={onClick} underline="none" color="inherit">
          Calendar
        </Link>
      </MemoryRouter>,
    );

    const link = screen.getByRole('link', { name: 'Calendar' });
    expect(link).toHaveAttribute('href', '/calendar');
    expect(link).toHaveClass('link-color-inherit', 'link-underline-none');

    fireEvent.click(link);
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
