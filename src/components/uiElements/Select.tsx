import classNames from 'classnames';
import { ChevronDown } from 'lucide-react';
import React, { ChangeEventHandler, ReactNode } from 'react';
import styleIt from '../styleIt.js';
import theme from './theme.js';

export type SelectVariant = 'filled' | 'outlined' | 'standard';

const styles = styleIt(() => ({
  root: {
    position: 'relative',
    display: 'inline-flex',
    alignItems: 'center',
    fontSize: '1rem',
    lineHeight: '1.4375em',
    color: theme.colors.textPrimary,
    boxSizing: 'border-box',

    '&.select-fullWidth': {
      width: '100%',
    },
    '&.select-variant-filled': {
      backgroundColor: theme.colors.filledBg,
      borderTopLeftRadius: 4,
      borderTopRightRadius: 4,
      borderBottom: '1px solid rgba(0, 0, 0, 0.42)',
      transition: 'background-color 200ms cubic-bezier(0.0, 0, 0.2, 1) 0ms',

      '&:hover': {
        backgroundColor: theme.colors.filledBgHover,
        borderBottom: `1px solid ${theme.colors.borderHover}`,
      },
      '&:focus-within': {
        borderBottom: `2px solid ${theme.colors.primary}`,
      },
    },
    '&.select-variant-standard': {
      borderBottom: '1px solid rgba(0, 0, 0, 0.42)',

      '&:focus-within': {
        borderBottom: `2px solid ${theme.colors.primary}`,
      },
    },
    '&.select-variant-outlined': {
      border: `1px solid ${theme.colors.border}`,
      borderRadius: 4,

      '&:focus-within': {
        border: `2px solid ${theme.colors.primary}`,
      },
    },
  },
  select: {
    font: 'inherit',
    letterSpacing: 'inherit',
    color: 'currentColor',
    border: 0,
    margin: 0,
    display: 'block',
    width: '100%',
    minWidth: 0,
    boxSizing: 'border-box',
    backgroundColor: 'transparent',
    cursor: 'pointer',
    appearance: 'none',
    WebkitAppearance: 'none',
    padding: [10, 32, 10, 12],

    '&.select-input-filled': {
      padding: [25, 32, 8, 12],
    },
    '&:focus': {
      outline: 0,
    },
  },
  icon: {
    position: 'absolute',
    right: 10,
    top: '50%',
    transform: 'translateY(-50%)',
    pointerEvents: 'none',
    color: theme.colors.transparentBlack2,
    display: 'inline-flex',
  },
}));

export interface SelectProps {
  native?: boolean | undefined;
  id?: string | undefined;
  name?: string | undefined;
  value?: unknown;
  variant?: SelectVariant | undefined;
  fullWidth?: boolean | undefined;
  onChange?: ChangeEventHandler<HTMLSelectElement> | undefined;
  'data-testid'?: string | undefined;
  className?: string | undefined;
  children?: ReactNode | undefined;
}

/**
 * Native select control styled with Material filled/outlined/standard variants.
 */
function Select(props: SelectProps): JSX.Element {
  const {
    id,
    name,
    value,
    variant = 'filled',
    fullWidth = false,
    onChange,
    className,
    children,
  } = props;
  const testId = props['data-testid'];
  const classes = styles();

  return (
    <div
      className={classNames(
        classes.root,
        `select-variant-${variant}`,
        { 'select-fullWidth': fullWidth },
        className,
      )}
    >
      <select
        id={id}
        name={name}
        value={value as string | number | readonly string[] | undefined}
        data-testid={testId}
        onChange={onChange}
        className={classNames(classes.select, {
          'select-input-filled': variant === 'filled',
        })}
      >
        {children}
      </select>
      <span className={classes.icon} aria-hidden="true">
        <ChevronDown size={18} />
      </span>
    </div>
  );
}

export default Select;
