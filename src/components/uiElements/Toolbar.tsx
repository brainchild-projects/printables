import classNames from 'classnames';
import React, { ComponentPropsWithRef } from 'react';
import styleIt from '../styleIt.js';
import AnyTag from './AnyTag.js';

export type ToolbarVariant = 'regular' | 'dense';

const styles = styleIt(() => ({
  toolbar: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    minHeight: 56,
    paddingLeft: 16,
    paddingRight: 16,

    '@media (min-width: 600px)': {
      minHeight: 64,
      paddingLeft: 24,
      paddingRight: 24,
    },
  },
  '!.toolbar-dense': {
    minHeight: 48,
  },
}));

const DEFAULT_TAG = 'div' as const;

type ToolbarProps<Tag extends AnyTag = typeof DEFAULT_TAG> = {
  component?: Tag;
  className?: string | undefined;
  variant?: ToolbarVariant | undefined;
} & ComponentPropsWithRef<Tag>;

/**
 * Horizontal flex container for AppBar actions and title.
 */
function Toolbar<Tag extends AnyTag = typeof DEFAULT_TAG>({
  component: Component = DEFAULT_TAG as Tag,
  className,
  variant = 'regular',
  ...other
}: ToolbarProps<Tag>): JSX.Element {
  const classes = styles();

  return (
    <Component
      className={classNames(
        classes.toolbar,
        { 'toolbar-dense': variant === 'dense' },
        className as string,
      )}
      {...other}
    />
  );
}

export default Toolbar;
