import classNames from 'classnames';
import React, { ComponentPropsWithRef } from 'react';
import styleIt from '../styleIt.js';
import AnyTag from './AnyTag.js';
import theme from './theme.js';

export type LinkColor = 'primary' | 'secondary' | 'inherit';
export type LinkUnderline = 'none' | 'hover' | 'always';

const styles = styleIt(() => ({
  link: {
    margin: 0,
    cursor: 'pointer',

    '&:focus-visible': {
      outline: '2px solid currentColor',
      outlineOffset: 2,
      borderRadius: 2,
    },
  },
  '!.link-color-primary': {
    color: theme.colors.primary,
  },
  '!.link-color-secondary': {
    color: theme.colors.secondary,
  },
  '!.link-color-inherit': {
    color: 'inherit',
  },
  '!.link-underline-none': {
    textDecoration: 'none',
  },
  '!.link-underline-hover': {
    textDecoration: 'none',
    '&:hover': {
      textDecoration: 'underline',
    },
  },
  '!.link-underline-always': {
    textDecoration: 'underline',
  },
}));

const DEFAULT_TAG = 'a' as const;

type LinkProps<Tag extends AnyTag = typeof DEFAULT_TAG> = {
  component?: Tag;
  className?: string | undefined;
  color?: LinkColor | undefined;
  underline?: LinkUnderline | undefined;
} & ComponentPropsWithRef<Tag>;

/**
 * Polymorphic anchor/router link
 */
function Link<Tag extends AnyTag = typeof DEFAULT_TAG>({
  component: Component = DEFAULT_TAG as Tag,
  className,
  color = 'primary',
  underline = 'hover',
  ...other
}: LinkProps<Tag>): JSX.Element {
  const classes = styles();

  return (
    <Component
      className={classNames(
        classes.link,
        `link-color-${color}`,
        `link-underline-${underline}`,
        className as string,
      )}
      {...other}
    />
  );
}

export default Link;
