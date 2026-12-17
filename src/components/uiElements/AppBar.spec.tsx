import { render, screen } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import AppBar from './AppBar.js';
import Toolbar from './Toolbar.js';

describe('AppBar and Toolbar', () => {
  test('renders a banner header element with default position and color classes', () => {
    render(
      <AppBar className="custom-bar">
        <Toolbar>
          <h1>Printables</h1>
        </Toolbar>
      </AppBar>,
    );

    const banner = screen.getByRole('banner');
    expect(banner).toHaveClass('appBar-position-fixed', 'appBar-color-primary', 'custom-bar');
    expect(screen.getByRole('heading', { name: 'Printables' })).toBeInTheDocument();
  });

  test('supports position, color, and dense Toolbar variant', () => {
    render(
      <AppBar position="static" color="secondary">
        <Toolbar variant="dense" data-testid="toolbar">
          <span>Menu</span>
        </Toolbar>
      </AppBar>,
    );

    const banner = screen.getByRole('banner');
    expect(banner).toHaveClass('appBar-position-static', 'appBar-color-secondary');
    expect(screen.getByTestId('toolbar')).toHaveClass('toolbar-dense');
  });
});
