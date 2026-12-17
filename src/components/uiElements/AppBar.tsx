import classNames from 'classnames';
import React, { ComponentPropsWithRef } from 'react';
import styleIt from '../styleIt.js';
import AnyTag from './AnyTag.js';
import theme from './theme.js';

export type AppBarPosition = 'fixed' | 'absolute' | 'sticky' | 'static' | 'relative';
export type AppBarColor = 'default' | 'primary' | 'secondary' | 'inherit' | 'transparent';

const styles = styleIt(() => ({
  appBar: {
    display: 'flex',
    flexDirection: 'column',
    width: '100%',
    boxSizing: 'border-box',
    flexShrink: '0',
    boxShadow:
      '0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12)',
    transition: 'box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms',
  },
  '!.appBar-position-fixed': {
    position: 'fixed',
    zIndex: '1100',
    top: 0,
    left: 'auto',
    right: 0,
  },
  '!.appBar-position-absolute': {
    position: 'absolute',
    zIndex: '1100',
    top: 0,
    left: 'auto',
    right: 0,
  },
  '!.appBar-position-sticky': {
    position: 'sticky',
    zIndex: '1100',
    top: 0,
    left: 'auto',
    right: 0,
  },
  '!.appBar-position-static': {
    position: 'static',
  },
  '!.appBar-position-relative': {
    position: 'relative',
  },
  '!.appBar-color-primary': {
    backgroundColor: theme.colors.primary,
    color: theme.colors.darkText,
  },
  '!.appBar-color-secondary': {
    backgroundColor: theme.colors.secondary,
    color: theme.colors.darkText,
  },
  '!.appBar-color-default': {
    backgroundColor: '#f5f5f5',
    color: theme.colors.textPrimary,
  },
  '!.appBar-color-inherit': {
    color: 'inherit',
  },
  '!.appBar-color-transparent': {
    backgroundColor: 'transparent',
    color: 'inherit',
  },
}));

const DEFAULT_TAG = 'header' as const;

type AppBarProps<Tag extends AnyTag = typeof DEFAULT_TAG> = {
  component?: Tag;
  className?: string | undefined;
  position?: AppBarPosition | undefined;
  color?: AppBarColor | undefined;
} & ComponentPropsWithRef<Tag>;

/**
 * Top application bar container rendering a header landmark by default.
 */
function AppBar<Tag extends AnyTag = typeof DEFAULT_TAG>({
  component: Component = DEFAULT_TAG as Tag,
  className,
  position = 'fixed',
  color = 'primary',
  ...other
}: AppBarProps<Tag>): JSX.Element {
  const classes = styles();

  return (
    <Component
      className={classNames(
        classes.appBar,
        `appBar-position-${position}`,
        `appBar-color-${color}`,
        className as string,
      )}
      {...other}
    />
  );
}

export default AppBar;
