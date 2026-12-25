import { ReactNode } from 'react';
import Button from '../uiElements/Button.js';
import classNames from 'classnames';
import styleIt from '../styleIt.js';

const styles = styleIt(() => ({
  submit: {
    margin: [16, 0, 16],
  },
}));

interface SubmitButtonProps {
  className?: string | undefined;
  disabled?: boolean;
  value: string;
  name: string;
  children?: ReactNode;
  id?: string | undefined;
}

function SubmitButton({
  className, disabled = false, value, name, children, id,
}: SubmitButtonProps): JSX.Element {
  const classes = styles();
  return (
    <Button
      type="submit"
      variant="contained"
      color="primary"
      size="large"
      className={classNames(classes.submit, className)}
      disabled={disabled}
      value={value}
      name={name}
      id={id}
    >
      {children}
    </Button>
  );
}

SubmitButton.defaultProps = {
  className: undefined,
  disabled: false,
  children: undefined,
  id: undefined,
};

export default SubmitButton;
