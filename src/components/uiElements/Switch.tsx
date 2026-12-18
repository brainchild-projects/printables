import classNames from 'classnames';
import React, { ChangeEventHandler } from 'react';
import styleIt from '../styleIt.js';
import theme from './theme.js';

export type SwitchColor = 'primary' | 'secondary' | 'default';

const styles = styleIt(() => ({
  switch: {
    appearance: 'none',
    WebkitAppearance: 'none',
    position: 'relative',
    display: 'inline-block',
    width: 38,
    height: 22,
    margin: 0,
    border: 0,
    borderRadius: 11,
    backgroundColor: 'rgba(0, 0, 0, 0.38)',
    cursor: 'pointer',
    flexShrink: '0',
    verticalAlign: 'middle',
    transition: 'background-color 150ms cubic-bezier(0.4, 0, 0.2, 1)',

    '&::before': {
      content: '""',
      position: 'absolute',
      top: 2,
      left: 2,
      width: 18,
      height: 18,
      borderRadius: '50%',
      backgroundColor: theme.colors.paperBackgroundColor,
      boxShadow:
        '0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)',
      transition: 'transform 150ms cubic-bezier(0.4, 0, 0.2, 1)',
    },

    '&:checked::before': {
      transform: 'translateX(16px)',
    },

    '&:focus-visible': {
      outline: `2px solid ${theme.colors.primary}`,
      outlineOffset: 2,
    },

    '&:disabled': {
      cursor: 'default',
      opacity: '0.5',
    },

    '@media (prefers-reduced-motion: reduce)': {
      transition: 'none',
      '&::before': {
        transition: 'none',
      },
    },
  },
  '!.switch-color-primary:checked': {
    backgroundColor: theme.colors.primary,
  },
  '!.switch-color-secondary:checked': {
    backgroundColor: theme.colors.secondary,
  },
  '!.switch-color-default:checked': {
    backgroundColor: '#757575',
  },
}));

export interface SwitchProps {
  checked: boolean;
  onChange: ChangeEventHandler<HTMLInputElement>;
  id?: string | undefined;
  name?: string | undefined;
  color?: SwitchColor | undefined;
  disabled?: boolean | undefined;
  className?: string | undefined;
}

/**
 * Accessible toggle switch backed by a native checkbox with role="switch".
 */
function Switch({
  checked,
  onChange,
  id,
  name,
  color = 'primary',
  disabled = false,
  className,
}: SwitchProps): JSX.Element {
  const classes = styles();

  return (
    <input
      type="checkbox"
      role="switch"
      id={id}
      name={name}
      checked={checked}
      disabled={disabled}
      onChange={onChange}
      className={classNames(
        classes.switch,
        `switch-color-${color}`,
        className,
      )}
    />
  );
}

export default Switch;
