import classNames from 'classnames';
import React, { ReactNode } from 'react';
import styleIt from '../styleIt.js';

const styles = styleIt(() => ({
  collapse: {
    display: 'grid',
    gridTemplateRows: '0fr',
    visibility: 'hidden',
    transition: 'grid-template-rows 200ms cubic-bezier(0.4, 0, 0.2, 1), visibility 200ms cubic-bezier(0.4, 0, 0.2, 1)',

    '&.collapse-open': {
      gridTemplateRows: '1fr',
      visibility: 'visible',
    },

    '@media (prefers-reduced-motion: reduce)': {
      transition: 'none',
    },
  },
  inner: {
    overflow: 'hidden',
    minHeight: 0,
  },
}));

interface CollapseProps {
  in?: boolean | undefined;
  children?: ReactNode | undefined;
  className?: string | undefined;
}

/**
 * Animated vertical collapse container.
 */
function Collapse({
  in: isIn = false,
  children,
  className,
}: CollapseProps): JSX.Element {
  const classes = styles();

  return (
    <div
      aria-hidden={!isIn}
      className={classNames(
        classes.collapse,
        { 'collapse-open': isIn },
        className,
      )}
    >
      <div className={classes.inner}>
        {children}
      </div>
    </div>
  );
}

export default Collapse;
