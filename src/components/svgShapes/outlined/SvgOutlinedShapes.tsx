import { ReactNode } from 'react';
import SvgWrap from '../SvgWrap.js';
import './SvgOutlinedShapes.css';

interface SvgOutlinedShapesProps {
  width?: number;
  title: string;
  children: ReactNode;
}

function SvgOutlinedShapes({ width = 40, children, title }: SvgOutlinedShapesProps) {
  return (
    <SvgWrap
      width={width}
      height={width}
      vbHeight={400}
      vbWidth={400}
    >
      <title>{title}</title>
      <g className="svgOutlineWrapper">
        {children}
      </g>
    </SvgWrap>
  );
}

export default SvgOutlinedShapes;
