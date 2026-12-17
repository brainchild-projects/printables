import classNames from 'classnames';
import React, { ReactNode } from 'react';
import styleIt from '../styleIt.js';
import theme from './theme.js';

export type FormControlVariant = 'standard' | 'outlined' | 'filled';
export type FormControlMargin = 'none' | 'dense' | 'normal';

const styles = styleIt(() => ({
  formControl: {
    display: 'inline-flex',
    flexDirection: 'column',
    position: 'relative',
    minWidth: 0,
    padding: 0,
    margin: [8, 0, 0, 0],
    border: 0,
    verticalAlign: 'top',

    // The following is a workaround but this syntax does not work. (I think)
    '& &': {
      marginTop: 0,
    },

    '&:focus-within .inputLabel': {
      color: theme.colors.primary,
    },

  },
  '!.formControl-fullWidth': {
    width: '100%',
  },
  '!.formControl-margin-dense': {
    marginTop: 8,
    marginBottom: 4,
  },
  '!.formControl-margin-normal': {
    marginTop: 16,
    marginBottom: 8,
  },
}));

interface FormControlProps {
  variant?: FormControlVariant | undefined;
  fullWidth?: boolean | undefined;
  margin?: FormControlMargin | undefined;
  className?: string | undefined;
  children?: ReactNode | undefined;
}

/**
 * Container providing layout and width context for form inputs and labels.
 */
function FormControl({
  variant = 'standard',
  fullWidth = false,
  margin = 'none',
  className,
  children,
}: FormControlProps): JSX.Element {
  const classes = styles();

  return (
    <div
      className={classNames(
        classes.formControl,
        `formControl-variant-${variant}`,
        `formControl-margin-${margin}`,
        { 'formControl-fullWidth': fullWidth },
        className,
      )}
    >
      {children}
    </div>
  );
}

export default FormControl;
