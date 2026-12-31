import { JSX } from 'react';
import Stringable from '../../lib/Stringable.js';

function stringMapToOptions(map: Map<string, string | number | Stringable>): Array<JSX.Element> {
  return Array.from(map.entries()).map(([value, label]) => (
    <option key={value} value={value}>{label.toString()}</option>
  ));
}

export default stringMapToOptions;
