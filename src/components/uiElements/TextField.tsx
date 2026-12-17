import classNames from 'classnames';
import React, {
  ChangeEventHandler,
  FocusEventHandler,
  InputHTMLAttributes,
} from 'react';
import styleIt from '../styleIt.js';
import theme from './theme.js';

export type TextFieldVariant = 'outlined' | 'filled' | 'standard';
export type TextFieldSize = 'small' | 'medium';
export type TextFieldMargin = 'none' | 'dense' | 'normal';

const styles = styleIt(() => ({
  root: {
    display: 'inline-flex',
    flexDirection: 'column',
    position: 'relative',
    minWidth: 0,
    padding: 0,
    margin: 0,
    border: 0,
    verticalAlign: 'top',

    '&.textField-fullWidth': {
      width: '100%',
    },
    '&.textField-margin-dense': {
      marginTop: 8,
      marginBottom: 4,
    },
    '&.textField-margin-normal': {
      marginTop: 16,
      marginBottom: 8,
    },
    '&:hover .textField-fieldset': {
      borderColor: theme.colors.borderHover,
    },
    '&:focus-within .textField-fieldset': {
      borderColor: theme.colors.primary,
      borderWidth: 2,
    },
    '&:focus-within .textField-label': {
      color: theme.colors.primary,
    },
  },
  label: {
    position: 'absolute',
    top: 0,
    left: 0,
    transform: 'translate(14px, -6px) scale(0.75)',
    transformOrigin: 'top left',
    fontSize: '1rem',
    lineHeight: '1',
    color: theme.colors.textSecondary,
    pointerEvents: 'none',
    zIndex: '1',
    whiteSpace: 'nowrap',
  },
  inputWrap: {
    position: 'relative',
    display: 'inline-flex',
    alignItems: 'center',
    borderRadius: 4,
    fontSize: '1rem',
    lineHeight: '1.4375em',
    color: theme.colors.textPrimary,
    boxSizing: 'border-box',
    width: '100%',
  },
  input: {
    font: 'inherit',
    letterSpacing: 'inherit',
    color: 'currentColor',
    border: 0,
    boxSizing: 'content-box',
    background: 'none',
    height: '1.1876em',
    margin: 0,
    display: 'block',
    minWidth: 0,
    width: '100%',
    padding: [18.5, 14],

    '&:focus': {
      outline: 0,
    },
    '&.textField-input-small': {
      padding: [8.5, 14],
    },
  },
  fieldset: {
    textAlign: 'left',
    position: 'absolute',
    bottom: 0,
    right: 0,
    top: -5,
    left: 0,
    margin: 0,
    padding: [0, 8],
    pointerEvents: 'none',
    borderRadius: 'inherit',
    borderStyle: 'solid',
    borderWidth: 1,
    borderColor: theme.colors.border,
    overflow: 'hidden',
    minWidth: '0%',
  },
  legend: {
    float: 'unset',
    width: 'auto',
    overflow: 'hidden',
    display: 'block',
    padding: 0,
    height: 11,
    fontSize: '0.75em',
    visibility: 'hidden',
    whiteSpace: 'nowrap',
    maxWidth: '100%',
  },
  legendText: {
    paddingLeft: 5,
    paddingRight: 5,
    display: 'inline-block',
    opacity: '0',
    visibility: 'visible',
  },
}));

export type TextFieldInputProps = InputHTMLAttributes<HTMLInputElement> & {
  'data-testid'?: string | undefined;
};

export interface TextFieldProps {
  id?: string | undefined;
  name?: string | undefined;
  label?: string | undefined;
  type?: string | undefined;
  value?: unknown;
  onChange?: ChangeEventHandler<HTMLInputElement> | undefined;
  onBlur?: FocusEventHandler<HTMLInputElement> | undefined;
  variant?: TextFieldVariant | undefined;
  size?: TextFieldSize | undefined;
  margin?: TextFieldMargin | undefined;
  fullWidth?: boolean | undefined;
  InputLabelProps?: { shrink?: boolean | undefined } | undefined;
  inputProps?: TextFieldInputProps | undefined;
  className?: string | undefined;
}

function normalizeInputValue(value: unknown): string | number {
  if (value === null || value === undefined) {
    return '';
  }
  if (typeof value === 'number' && Number.isNaN(value)) {
    return '';
  }
  return value as string | number;
}

function renderFieldLabel(
  id: string | undefined,
  label: string | undefined,
  className: string,
): JSX.Element | null {
  if (!label) {
    return null;
  }
  return (
    <label htmlFor={id} className={classNames(className, 'textField-label')}>
      {label}
    </label>
  );
}

function renderLegendText(label: string | undefined, className: string): JSX.Element | null {
  if (!label) {
    return null;
  }
  return <span className={className}>{label}</span>;
}

const DEFAULT_CONFIG = {
  type: 'text',
  variant: 'outlined' as TextFieldVariant,
  size: 'medium' as TextFieldSize,
  margin: 'none' as TextFieldMargin,
  fullWidth: false,
};

function resolveInputAttrs(inputProps: TextFieldInputProps | undefined, fallbackType: string) {
  const { className: inputClassName, type: inputType = fallbackType, ...restInputProps } = inputProps ?? {};
  return { inputClassName, inputType, restInputProps };
}

/**
 * Material-outlined text/number field with notched fieldset label and inputProps forwarding.
 */
function TextField(props: TextFieldProps): JSX.Element {
  const {
    id,
    name,
    label,
    value,
    onChange,
    onBlur,
    className,
    type = DEFAULT_CONFIG.type,
    variant = DEFAULT_CONFIG.variant,
    size = DEFAULT_CONFIG.size,
    margin = DEFAULT_CONFIG.margin,
    fullWidth = DEFAULT_CONFIG.fullWidth,
    inputProps,
  } = props;
  const { inputClassName, inputType, restInputProps } = resolveInputAttrs(inputProps, type);
  const classes = styles();

  return (
    <div
      className={classNames(
        classes.root,
        `textField-variant-${variant}`,
        `textField-margin-${margin}`,
        { 'textField-fullWidth': fullWidth },
        className,
      )}
    >
      {renderFieldLabel(id, label, classes.label)}
      <div className={classes.inputWrap}>
        <input
          id={id}
          name={name}
          type={inputType}
          value={normalizeInputValue(value)}
          onChange={onChange}
          onBlur={onBlur}
          className={classNames(
            classes.input,
            { 'textField-input-small': size === 'small' },
            inputClassName,
          )}
          {...restInputProps}
        />
        <fieldset aria-hidden="true" className={classNames(classes.fieldset, 'textField-fieldset')}>
          <legend className={classes.legend}>
            {renderLegendText(label, classes.legendText)}
          </legend>
        </fieldset>
      </div>
    </div>
  );
}

export default TextField;
