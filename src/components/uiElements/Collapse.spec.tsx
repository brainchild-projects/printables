import { render, screen } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import Collapse from './Collapse.js';

describe('Collapse', () => {
  test('is hidden and aria-hidden when in is false', () => {
    const { container } = render(
      <Collapse in={false}>
        <p>Collapsible content</p>
      </Collapse>,
    );

    const content = screen.getByText('Collapsible content');
    expect(content).not.toBeVisible();
    expect(container.firstChild).toHaveAttribute('aria-hidden', 'true');
    expect(container.firstChild).not.toHaveClass('collapse-open');
  });

  test('is visible and interactive when in is true', () => {
    const { container } = render(
      <Collapse in className="extra-collapse">
        <p>Expanded content</p>
      </Collapse>,
    );

    const content = screen.getByText('Expanded content');
    expect(content).toBeVisible();
    expect(container.firstChild).toHaveAttribute('aria-hidden', 'false');
    expect(container.firstChild).toHaveClass('collapse-open', 'extra-collapse');
  });

  test('toggles visibility when in prop changes', () => {
    const { rerender } = render(
      <Collapse in={false}>
        <p>Toggleable content</p>
      </Collapse>,
    );

    expect(screen.getByText('Toggleable content')).not.toBeVisible();

    rerender(
      <Collapse in>
        <p>Toggleable content</p>
      </Collapse>,
    );

    expect(screen.getByText('Toggleable content')).toBeVisible();
  });
});
