import { ReactNode, JSX } from 'react';
import SvgWrap from './SvgWrap.js';

interface SvgSquareWrapProps {
  width: number | string;
  vbWidth?: number;
  children: ReactNode;
}

function SvgSquareWrap({
  width, vbWidth = 100, children,
}: SvgSquareWrapProps): JSX.Element {
  return (
    <SvgWrap
      width={width}
      height={width}
      vbWidth={vbWidth}
      vbHeight={vbWidth}
    >
      {children}
    </SvgWrap>
  );
}

export default SvgSquareWrap;
