import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, test, vi } from 'vitest';
import Drawer from './Drawer.js';

describe('Drawer', () => {
  test('renders nothing when open is false', () => {
    render(
      <Drawer open={false} onClose={() => {}}>
        <nav aria-label="Sidebar Navigation">Links</nav>
      </Drawer>,
    );

    expect(screen.queryByRole('navigation', { name: /sidebar/i })).not.toBeInTheDocument();
  });

  test('renders dialog content in portal when open is true', () => {
    render(
      <Drawer open onClose={() => {}} anchor="left" className="custom-drawer">
        <nav aria-label="Sidebar Navigation">Links</nav>
      </Drawer>,
    );

    const dialog = screen.getByRole('dialog');
    expect(dialog).toBeVisible();
    expect(dialog).toHaveClass('drawer-anchor-left', 'drawer-dark', 'custom-drawer');
    expect(screen.getByRole('navigation', { name: /sidebar/i })).toBeVisible();
  });

  test('calls onClose when backdrop is clicked', () => {
    const onClose = vi.fn();
    render(
      <Drawer open onClose={onClose}>
        <span>Menu</span>
      </Drawer>,
    );

    fireEvent.click(screen.getByTestId('drawer-backdrop'));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  test('calls onClose when Escape is pressed', () => {
    const onClose = vi.fn();
    render(
      <Drawer open onClose={onClose}>
        <span>Menu</span>
      </Drawer>,
    );

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
