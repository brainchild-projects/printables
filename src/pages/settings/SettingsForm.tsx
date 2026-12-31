import { FormEvent, useState, JSX } from 'react';
import { Plus } from 'lucide-react';
import Button from '../../components/uiElements/Button.js';
import SettingsData from './SettingsData.js';
import SelectPaperSizeField from '../../components/forms/SelectPaperSizeField.js';
import FormContainer from '../../components/forms/FormContainer.js';
import SectionPageTitle from '../../elements/SectionPageTitle.js';
import PaperSizeDialog from './PaperSizeDialog.js';
import PaperSize from '../../lib/PaperSize.js';
import PaperSizeList from './PaperSizeList.js';
import { paperSizeArray, US_LETTER } from '../../lib/paperSizes.js';

interface SettingsFormProps {
  onChange: (data: SettingsData) => void;
  data: SettingsData;
}

function editOrAdd(
  saved: PaperSize,
  editing: PaperSize | null,
  paperSizes: PaperSize[],
): PaperSize[] {
  const customPaperSizes = [...paperSizes];
  const found = customPaperSizes.find((size) => (size === editing));
  if (found) {
    const index = customPaperSizes.indexOf(found);
    customPaperSizes.splice(index, 1, saved);
  } else {
    customPaperSizes.push(saved);
  }
  return customPaperSizes;
}

function deleteFromSizes(toDelete: PaperSize, sizes: PaperSize[]) {
  const customPaperSizes = [...sizes];
  const found = customPaperSizes.find((size) => size === toDelete);
  if (found) {
    const index = customPaperSizes.indexOf(found);
    customPaperSizes.splice(index, 1);
  }
  return customPaperSizes;
}

function SettingsForm({
  data, onChange,
}: SettingsFormProps): JSX.Element {
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
  };
  const [openPaperSizesDialog, setOpenPaperSizesDialog] = useState<boolean>(false);
  const [editingSize, setEditingSize] = useState<PaperSize | null>(null);

  const savePaperSize = (saved: PaperSize) => {
    const customPaperSizes = editOrAdd(saved, editingSize, data.customPaperSizes);
    const defaultPaperSize = editingSize === data.defaultPaperSize ? saved : data.defaultPaperSize;
    onChange({ ...data, customPaperSizes, defaultPaperSize });

    if (editingSize) {
      setEditingSize(null);
    }
    setOpenPaperSizesDialog(false);
  };

  const onDeletePaperSize = (toDelete: PaperSize) => {
    const customPaperSizes = deleteFromSizes(toDelete, data.customPaperSizes);
    const defaultPaperSize = toDelete === data.defaultPaperSize ? US_LETTER : data.defaultPaperSize;
    onChange({ ...data, customPaperSizes, defaultPaperSize });
  };

  return (
    <FormContainer
      onSubmit={onSubmit}
    >
      <section aria-label="Paper Sizes">
        <SectionPageTitle>Paper Sizes</SectionPageTitle>
        <SelectPaperSizeField
          name="defaultPaperSize"
          onChange={(defaultPaperSize) => onChange({ ...data, defaultPaperSize })}
          value={data.defaultPaperSize}
          paperSizes={[
            ...paperSizeArray,
            ...data.customPaperSizes,
          ]}
        />

        <SectionPageTitle
          level={2}
          endAction={(
            <Button
              variant="contained"
              color="primary"
              startIcon={<Plus size={20} />}
              onClick={() => setOpenPaperSizesDialog(true)}
            >
              Add
            </Button>
          )}
        >
          Custom Paper Sizes
        </SectionPageTitle>
        <PaperSizeDialog
          open={openPaperSizesDialog || !!editingSize}
          paperSize={editingSize}
          onSave={savePaperSize}
          onClose={() => {
            setOpenPaperSizesDialog(false);
            setEditingSize(null);
          }}
        />
        <PaperSizeList
          paperSizes={data.customPaperSizes}
          onEdit={(size) => {
            setEditingSize(size);
          }}
          onDelete={onDeletePaperSize}
        />
      </section>
    </FormContainer>
  );
}

export default SettingsForm;
