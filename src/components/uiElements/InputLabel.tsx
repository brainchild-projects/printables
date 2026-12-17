import classNames from 'classnames';
import React, { ReactNode } from 'react';
import styleIt from '../styleIt.js';
import theme from './theme.js';

const styles = styleIt(() => ({
  label: {
    position: 'absolute',
    top: 7,
    left: 12,
    fontSize: '0.75rem',
    lineHeight: '1',
    color: theme.colors.textSecondary,
    pointerEvents: 'none',
    zIndex: '1',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    maxWidth: 'calc(100% - 36px)',
  },
}));

interface InputLabelProps {
  htmlFor?: string | undefined;
  className?: string | undefined;
  children?: ReactNode | undefined;
}

/**
 * Label element positioned for filled FormControl inputs and selects.
 */
function InputLabel({
  htmlFor,
  className,
  children,
}: InputLabelProps): JSX.Element {
  const classes = styles();

  return (
    <label
      htmlFor={htmlFor}
      className={classNames(classes.label, 'inputLabel', className)}
    >
      {children}
    </label>
  );
}

export default InputLabel;
