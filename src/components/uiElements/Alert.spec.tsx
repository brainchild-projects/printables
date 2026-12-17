import { render, screen } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import Alert, { AlertSeverity } from './Alert.js';

describe('Alert', () => {
  test('renders with role="alert" and default info severity', () => {
    render(<Alert>Helpful notice</Alert>);

    const alert = screen.getByRole('alert');
    expect(alert).toHaveTextContent('Helpful notice');
    expect(alert).toHaveClass('alert-severity-info');
  });

  test.each<AlertSeverity>(['error', 'warning', 'info', 'success'])(
    'applies severity class for %s',
    (severity) => {
      render(
        <Alert severity={severity} className="custom-alert">
          Status message
        </Alert>,
      );

      const alert = screen.getByRole('alert');
      expect(alert).toHaveClass(`alert-severity-${severity}`, 'custom-alert');
      expect(alert).toHaveTextContent('Status message');
    },
  );
});
