import React, { useState, ChangeEvent } from 'react';
import './SmallNumberField.css';
import generateId from '../../lib/generateId.js';
import titleize from '../../lib/titlelize.js';
import FormControl from '../uiElements/FormControl.js';
import TextField from '../uiElements/TextField.js';

interface SmallNumberFieldProps {
  name: string;
  id?: string;
  label?: string;
  value: number;
  onChange: (value: number) => void;
  min?: number | undefined;
  max?: number | undefined;
}

function SmallNumberField({
  name, id = undefined, label = undefined, value, onChange, min = 0, max,
}: SmallNumberFieldProps): JSX.Element {
  const theId = id ?? generateId('input-number', name);
  const theLabel = label ?? titleize(name);
  const [displayValue, setDisplayValue] = useState(value);
  const [prevValue, setPrevValue] = useState(value);

  if (value !== prevValue) {
    setPrevValue(value);
    setDisplayValue(value);
  }

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const parsed = parseFloat(event.target.value);
    setDisplayValue(parsed);

    if (!Number.isNaN(parsed)) {
      // Only trigger onChange when the value changed is a number
      onChange(parsed);
    }
  };

  return (
    <FormControl>
      <TextField
        id={theId}
        value={displayValue}
        name={name}
        margin="dense"
        onChange={handleChange}
        type="number"
        label={theLabel}
        variant="outlined"
        size="small"
        inputProps={{
          step: 1,
          min,
          max,
          type: 'number',
          className: 'hidden-spinners',
          'data-testid': theId,
        }}
      />
    </FormControl>
  );
}

SmallNumberField.defaultProps = {
  min: 0,
  max: undefined,
  id: undefined,
  label: undefined,
};

export default SmallNumberField;
