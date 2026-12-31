import { JSX } from 'react';
import PrintableUI from '../../components/PrintableUI.js';
import usePageState from '../usePageState.js';
import CustomizeNumbersToWordsForm from './CustomizeNumbersToWordsForm.js';
import NumbersToWordsData from './NumbersToWordsData.js';
import PreviewNumbersToWords from './PreviewNumbersToWords.js';

const defaultData: NumbersToWordsData = {
  problemType: 'blanks',
  magnitude: 'tens',
  count: 10,
  fontSize: 20,
};
const key = 'numbersToWords';

function NumbersToWordsPage(): JSX.Element {
  const { data, onChange } = usePageState<NumbersToWordsData>({
    key, defaultData,
  });
  return (
    <PrintableUI
      title="Numbers to Words"
      optionsKey={key}
      customizeForm={(
        <CustomizeNumbersToWordsForm
          onChange={onChange}
          data={data}
        />
      )}
    >
      <PreviewNumbersToWords customData={data} />
    </PrintableUI>
  );
}

export default NumbersToWordsPage;
