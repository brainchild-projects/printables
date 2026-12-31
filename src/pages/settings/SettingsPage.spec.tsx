import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { afterEach, describe, expect, test } from 'vitest';
import { A4, US_LETTER } from '../../lib/paperSizes.js';
import SettingsPage from './SettingsPage.js';

const custom = { name: 'Workbook', width: 180, height: 240 };
const other = { name: 'Cards', width: 100, height: 150 };

function loadSettings(defaultPaperSize = custom, customPaperSizes = [custom, other]) {
  localStorage.setItem('settings', JSON.stringify({ defaultPaperSize, customPaperSizes }));
  render(<SettingsPage />);
}

describe('Default paper size', () => {
  afterEach(() => {
    localStorage.removeItem('settings');
  });

  test('deleting the saved default resets it and keeps other sizes', async () => {
    loadSettings();
    await userEvent.click(screen.getByRole('button', { name: 'Delete Workbook' }));

    expect(JSON.parse(localStorage.getItem('settings')!)).toEqual({
      defaultPaperSize: US_LETTER.toJSON(),
      customPaperSizes: [other],
    });
  });

  test('deleting another size preserves the default', async () => {
    loadSettings(A4);
    await userEvent.click(screen.getByRole('button', { name: 'Delete Workbook' }));

    expect(JSON.parse(localStorage.getItem('settings')!)).toEqual({
      defaultPaperSize: A4.toJSON(),
      customPaperSizes: [other],
    });
  });

  test('recovers a default deleted in an earlier session', async () => {
    loadSettings(custom, [other]);
    await userEvent.click(screen.getByRole('button', { name: 'Delete Cards' }));

    expect(JSON.parse(localStorage.getItem('settings')!)).toEqual({
      defaultPaperSize: US_LETTER.toJSON(),
      customPaperSizes: [],
    });
  });
});
