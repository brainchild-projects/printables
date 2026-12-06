import classNames from 'classnames';
import React, { ComponentPropsWithRef, ReactNode } from 'react';
import styleIt from '../styleIt.js';
import AnyTag from './AnyTag.js';

export type ButtonVariant = 'text' | 'contained' | 'outlined';
export type ButtonColor = 'inherit' | 'primary' | 'secondary';
export type ButtonSize = 'small' | 'medium' | 'large';

const CONTAINED_SHADOW =
  '0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)';
const CONTAINED_HOVER_SHADOW =
  '0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12)';

const styles = styleIt(() => ({
  button: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    boxSizing: 'border-box',
    backgroundColor: 'transparent',
    outline: 0,
    border: 0,
    margin: 0,
    cursor: 'pointer',
    userSelect: 'none',
    verticalAlign: 'middle',
    textDecoration: 'none',
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    fontWeight: '500',
    fontSize: '0.875rem',
    lineHeight: '1.75',
    letterSpacing: '0.02857em',
    textTransform: 'uppercase',
    minWidth: 64,
    padding: [6, 16],
    borderRadius: 4,
    transition:
      'background-color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms, box-shadow 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms, border-color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms',

    '&:disabled, &.button-disabled': {
      pointerEvents: 'none',
      cursor: 'default',
      color: 'rgba(0, 0, 0, 0.26)',
    },

    '&.button-size-small': {
      padding: [4, 10],
      fontSize: '0.8125rem',
    },

    '&.button-size-large': {
      padding: [8, 22],
      fontSize: '0.9375rem',
    },
  },

  startIcon: {
    display: 'inherit',
    marginRight: 8,
    marginLeft: -4,
  },

  endIcon: {
    display: 'inherit',
    marginRight: -4,
    marginLeft: 8,
  },

  '!.button-text-primary': {
    color: '#3f51b5',
    '&:hover': {
      backgroundColor: 'rgba(63, 81, 181, 0.04)',
    },
  },

  '!.button-text-secondary': {
    color: '#f50057',
    '&:hover': {
      backgroundColor: 'rgba(245, 0, 87, 0.04)',
    },
  },

  '!.button-text-inherit': {
    color: 'inherit',
    '&:hover': {
      backgroundColor: 'rgba(0, 0, 0, 0.04)',
    },
  },

  '!.button-contained-primary': {
    color: '#ffffff',
    backgroundColor: '#3f51b5',
    boxShadow: CONTAINED_SHADOW,
    '&:hover': {
      backgroundColor: '#303f9f',
      boxShadow: CONTAINED_HOVER_SHADOW,
    },
    '&:disabled, &.button-disabled': {
      color: 'rgba(0, 0, 0, 0.26)',
      boxShadow: 'none',
      backgroundColor: 'rgba(0, 0, 0, 0.12)',
    },
  },

  '!.button-contained-secondary': {
    color: '#ffffff',
    backgroundColor: '#f50057',
    boxShadow: CONTAINED_SHADOW,
    '&:hover': {
      backgroundColor: '#c51162',
      boxShadow: CONTAINED_HOVER_SHADOW,
    },
    '&:disabled, &.button-disabled': {
      color: 'rgba(0, 0, 0, 0.26)',
      boxShadow: 'none',
      backgroundColor: 'rgba(0, 0, 0, 0.12)',
    },
  },

  '!.button-contained-inherit': {
    color: 'rgba(0, 0, 0, 0.87)',
    backgroundColor: '#e0e0e0',
    boxShadow: CONTAINED_SHADOW,
    '&:hover': {
      backgroundColor: '#d5d5d5',
      boxShadow: CONTAINED_HOVER_SHADOW,
    },
    '&:disabled, &.button-disabled': {
      color: 'rgba(0, 0, 0, 0.26)',
      boxShadow: 'none',
      backgroundColor: 'rgba(0, 0, 0, 0.12)',
    },
  },

  '!.button-outlined-primary': {
    color: '#3f51b5',
    border: '1px solid rgba(63, 81, 181, 0.5)',
    padding: [5, 15],
    '&:hover': {
      border: '1px solid #3f51b5',
      backgroundColor: 'rgba(63, 81, 181, 0.04)',
    },
    '&:disabled, &.button-disabled': {
      border: '1px solid rgba(0, 0, 0, 0.12)',
    },
  },

  '!.button-outlined-secondary': {
    color: '#f50057',
    border: '1px solid rgba(245, 0, 87, 0.5)',
    padding: [5, 15],
    '&:hover': {
      border: '1px solid #f50057',
      backgroundColor: 'rgba(245, 0, 87, 0.04)',
    },
    '&:disabled, &.button-disabled': {
      border: '1px solid rgba(0, 0, 0, 0.12)',
    },
  },

  '!.button-outlined-inherit': {
    color: 'inherit',
    border: '1px solid currentColor',
    padding: [5, 15],
    '&:hover': {
      backgroundColor: 'rgba(0, 0, 0, 0.04)',
    },
  },
}));

const DEFAULT_TAG = 'button' as const;

type ButtonProps<Tag extends AnyTag = typeof DEFAULT_TAG> = {
  component?: Tag;
  className?: string | undefined;
  variant?: ButtonVariant | undefined;
  color?: ButtonColor | undefined;
  size?: ButtonSize | undefined;
  startIcon?: ReactNode | undefined;
  endIcon?: ReactNode | undefined;
  disabled?: boolean | undefined;
  type?: string | undefined;
  children?: ReactNode | undefined;
} & ComponentPropsWithRef<Tag>;

function resolveButtonType(component: AnyTag, type?: string): string | undefined {
  if (component === DEFAULT_TAG) {
    return type ?? 'button';
  }
  return type;
}

function renderAdornment(icon: ReactNode, className: string): JSX.Element | null {
  if (!icon) {
    return null;
  }
  return <span className={className}>{icon}</span>;
}

/**
 * Material-styled button component supporting variants, icons, and polymorphic tags.
 */
function Button<Tag extends AnyTag = typeof DEFAULT_TAG>({
  component: Component = DEFAULT_TAG as Tag,
  className,
  variant = 'text',
  color = 'primary',
  size = 'medium',
  startIcon,
  endIcon,
  disabled,
  type,
  children,
  ...other
}: ButtonProps<Tag>): JSX.Element {
  const classes = styles();

  return (
    <Component
      type={resolveButtonType(Component, type)}
      disabled={disabled}
      className={classNames(
        `button-${variant}-${color}`,
        classes.button,
        `button-size-${size}`,
        {
          'button-disabled': Boolean(disabled),
        },
        className as string,
      )}
      {...other}
    >
      {renderAdornment(startIcon, classes.startIcon)}
      {children}
      {renderAdornment(endIcon, classes.endIcon)}
    </Component>
  );
}

Button.defaultProps = {
  component: DEFAULT_TAG,
  className: undefined,
  variant: 'text',
  color: 'primary',
  size: 'medium',
  startIcon: undefined,
  endIcon: undefined,
  disabled: undefined,
  type: undefined,
  children: undefined,
};

export default Button;
