import { JSX } from 'react';
import CustomizeForm from '../../components/forms/CustomizeForm.js';
import CompareNumbersData from './CompareNumbersData.js';
import NumberField from '../../components/forms/NumberField.js';
import { Magnitude, magnitudes } from '../../lib/math/magnitude.js';
import SelectField from '../../components/forms/SelectField.js';
import arrayToOptions from '../../components/forms/arrayToOptions.js';
import Divider from '../../components/uiElements/Divider.js';

interface CustomizeCompareNumbersFormProps {
  onChange: (data: CompareNumbersData) => void;
  data: CompareNumbersData;
}

function CustomizeCompareNumbersForm({
  data, onChange,
}: CustomizeCompareNumbersFormProps): JSX.Element {
  return (
    <CustomizeForm name="Worksheet">
      <NumberField
        name="count"
        label="Count"
        value={data.count}
        onChange={(count) => onChange({ ...data, count })}
      />
      <SelectField<Magnitude>
        name="magnitude"
        value={data.magnitude}
        onChange={(magnitude) => onChange({ ...data, magnitude })}
      >
        {arrayToOptions(magnitudes, true)}
      </SelectField>

      <Divider variant="middle" />
      <NumberField
        name="columns"
        value={data.columns}
        onChange={(columns) => onChange({ ...data, columns })}
        min={1}
        max={10}
      />

    </CustomizeForm>
  );
}

export default CustomizeCompareNumbersForm;
