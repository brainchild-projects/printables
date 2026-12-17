import classNames from 'classnames';
import { CircleAlert, CircleCheck, Info, TriangleAlert, LucideIcon } from 'lucide-react';
import React, { ReactNode } from 'react';
import styleIt from '../styleIt.js';
import theme from './theme.js';

export type AlertSeverity = 'error' | 'warning' | 'info' | 'success';

const severityIcons: Record<AlertSeverity, LucideIcon> = {
  error: CircleAlert,
  warning: TriangleAlert,
  info: Info,
  success: CircleCheck,
} as const;

const styles = styleIt(() => ({
  alert: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    padding: [6, 16],
    borderRadius: 4,
    fontSize: '0.875rem',
    lineHeight: '1.43',
    fontWeight: '400',
  },
  icon: {
    display: 'flex',
    flexShrink: '0',
    padding: [7, 0],
    fontSize: 22,
    opacity: '0.9',
  },
  message: {
    padding: [8, 0],
    minWidth: 0,
    overflow: 'auto',
  },
  '!.alert-severity-error': {
    color: theme.colors.errorText,
    backgroundColor: theme.colors.errorBg,
    '& .alert-icon': {
      color: theme.colors.errorIcon,
    },
  },
  '!.alert-severity-warning': {
    color: theme.colors.warningText,
    backgroundColor: theme.colors.warningBg,
    '& .alert-icon': {
      color: theme.colors.warningIcon,
    },
  },
  '!.alert-severity-info': {
    color: theme.colors.infoText,
    backgroundColor: theme.colors.infoBg,
    '& .alert-icon': {
      color: theme.colors.infoIcon,
    },
  },
  '!.alert-severity-success': {
    color: theme.colors.successText,
    backgroundColor: theme.colors.successBg,
    '& .alert-icon': {
      color: theme.colors.successIcon,
    },
  },
}));

interface AlertProps {
  severity?: AlertSeverity | undefined;
  children?: ReactNode | undefined;
  className?: string | undefined;
}

/**
 * Status banner component displaying severity icon and message.
 */
function Alert({
  severity = 'info',
  children,
  className,
}: AlertProps): JSX.Element {
  const classes = styles();
  const Icon = severityIcons[severity];

  return (
    <div
      role="alert"
      className={classNames(
        classes.alert,
        `alert-severity-${severity}`,
        className,
      )}
    >
      <div className={classNames(classes.icon, 'alert-icon')} aria-hidden="true">
        <Icon size={22} />
      </div>
      <div className={classes.message}>
        {children}
      </div>
    </div>
  );
}

export default Alert;
