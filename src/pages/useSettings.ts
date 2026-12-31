import paperSizes, { US_LETTER } from '../lib/paperSizes.js';
import PaperSize from '../lib/PaperSize.js';
import SettingsData, { SettingsDataJSON } from './settings/SettingsData.js';
import usePageState from './usePageState.js';

const defaultData: SettingsData = {
  defaultPaperSize: US_LETTER,
  customPaperSizes: [],
};
const key = 'settings';

function fromJSON(obj: SettingsDataJSON): SettingsData {
  const customPaperSizes = PaperSize.fromJSONArray(obj.customPaperSizes || []);
  // Resolve the selection against the available sizes, including after a reload.
  const name = obj.defaultPaperSize.name;
  const defaultPaperSize = paperSizes.get(name)
    ?? customPaperSizes.find((size) => size.name === name)
    ?? defaultData.defaultPaperSize;
  return { defaultPaperSize, customPaperSizes };
}

function toJSON(data: SettingsData): SettingsDataJSON {
  const { defaultPaperSize, customPaperSizes } = data;
  return {
    defaultPaperSize: PaperSize.toJSON(defaultPaperSize),
    customPaperSizes: PaperSize.toJSONArray(customPaperSizes || []),
  };
}

function useSettings() {
  return usePageState<SettingsData, SettingsDataJSON>({
    key,
    defaultData,
    toJSON,
    fromJSON,
  });
}

export default useSettings;
