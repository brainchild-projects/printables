import classNames from 'classnames';
import React, { ReactElement, ReactNode } from 'react';
import styleIt from '../styleIt.js';

const styles = styleIt(() => ({
  root: {
    display: 'inline-flex',
    alignItems: 'center',
    cursor: 'pointer',
    verticalAlign: 'middle',
    gap: 10,
    marginTop: 6,
    marginBottom: 6,
    userSelect: 'none',
  },
  label: {
    fontSize: '1rem',
    lineHeight: '1.5',
    letterSpacing: '0.00938em',
  },
}));

interface FormControlLabelProps {
  control: ReactElement;
  label: ReactNode;
  className?: string | undefined;
}

/**
 * Label wrapper associating a form control (such as Switch) with descriptive text.
 */
function FormControlLabel({
  control,
  label,
  className,
}: FormControlLabelProps): JSX.Element {
  const classes = styles();

  return (
    <label className={classNames(classes.root, className)}>
      {control}
      <span className={classes.label}>{label}</span>
    </label>
  );
}

export default FormControlLabel;
