import classNames from 'classnames';
import React, { ComponentPropsWithRef } from 'react';
import styleIt from '../styleIt.js';
import AnyTag from './AnyTag.js';
import theme from './theme.js';

export type IconButtonColor = 'default' | 'inherit' | 'primary' | 'secondary';
export type IconButtonSize = 'small' | 'medium' | 'large';
export type IconButtonEdge = 'start' | 'end' | false;

const styles = styleIt(() => ({
  iconButton: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    boxSizing: 'border-box',
    backgroundColor: 'transparent',
    outline: 0,
    border: 0,
    margin: 0,
    borderRadius: '50%',
    cursor: 'pointer',
    userSelect: 'none',
    verticalAlign: 'middle',
    textAlign: 'center',
    textDecoration: 'none',
    flex: '0 0 auto',
    fontSize: '1.5rem',
    transition: 'background-color 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms',

    '&:hover': {
      backgroundColor: 'rgba(0, 0, 0, 0.04)',
    },

    '&:disabled, &.iconButton-disabled': {
      pointerEvents: 'none',
      cursor: 'default',
      color: 'rgba(0, 0, 0, 0.26)',
    },

    '&.iconButton-size-small': {
      padding: 5,
      fontSize: '1.125rem',
    },

    '&.iconButton-size-medium': {
      padding: 8,
    },

    '&.iconButton-size-large': {
      padding: 12,
    },

    '&.iconButton-edge-start': {
      marginLeft: -12,
    },

    '&.iconButton-edge-end': {
      marginRight: -12,
    },

    '&.iconButton-size-small.iconButton-edge-start': {
      marginLeft: -3,
    },

    '&.iconButton-size-small.iconButton-edge-end': {
      marginRight: -3,
    },
  },

  '!.iconButton-color-default': {
    color: theme.colors.transparentBlack2,
  },

  '!.iconButton-color-inherit': {
    color: 'inherit',
  },

  '!.iconButton-color-primary': {
    color: '#3f51b5',
  },

  '!.iconButton-color-secondary': {
    color: '#f50057',
  },
}));

const DEFAULT_TAG = 'button' as const;

type IconButtonProps<Tag extends AnyTag = typeof DEFAULT_TAG> = {
  component?: Tag;
  className?: string | undefined;
  color?: IconButtonColor | undefined;
  size?: IconButtonSize | undefined;
  edge?: IconButtonEdge | undefined;
  disabled?: boolean | undefined;
  type?: string | undefined;
} & ComponentPropsWithRef<Tag>;

/**
 * Circular button wrapper for icons
 */
function IconButton<Tag extends AnyTag = typeof DEFAULT_TAG>({
  component: Component = DEFAULT_TAG as Tag,
  className,
  color = 'default',
  size = 'medium',
  edge = false,
  disabled,
  type,
  ...other
}: IconButtonProps<Tag>): JSX.Element {
  const classes = styles();
  const resolvedType = Component === DEFAULT_TAG ? (type ?? 'button') : type;

  return (
    <Component
      type={resolvedType}
      disabled={disabled}
      className={classNames(
        `iconButton-color-${color}`,
        classes.iconButton,
        `iconButton-size-${size}`,
        {
          'iconButton-edge-start': edge === 'start',
          'iconButton-edge-end': edge === 'end',
          'iconButton-disabled': Boolean(disabled),
        },
        className as string,
      )}
      {...other}
    />
  );
}

IconButton.defaultProps = {
  component: DEFAULT_TAG,
  className: undefined,
  color: 'default',
  size: 'medium',
  edge: false,
  disabled: undefined,
  type: undefined,
};

export default IconButton;
