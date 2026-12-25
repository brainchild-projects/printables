import classNames from 'classnames';
import React, { ChangeEvent, MouseEvent, useRef } from 'react';
import styleIt from '../styleIt.js';
import theme from './theme.js';

const styles = styleIt(() => ({
  root: {
    position: 'relative',
    width: '100%',
    height: 30,
    display: 'flex',
    alignItems: 'center',
    boxSizing: 'border-box',
    cursor: 'pointer',
    touchAction: 'none',
    userSelect: 'none',

    '&.slider-has-marks': {
      marginBottom: 20,
    },
    '&.slider-disabled': {
      cursor: 'default',
      opacity: '0.5',
    },
  },
  rail: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: '50%',
    transform: 'translateY(-50%)',
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(0, 0, 0, 0.48)',
    pointerEvents: 'none',
  },
  track: {
    position: 'absolute',
    top: '50%',
    transform: 'translateY(-50%)',
    height: 4,
    borderRadius: 2,
    backgroundColor: theme.colors.primary,
    pointerEvents: 'none',
  },
  input: {
    position: 'absolute',
    left: 0,
    top: 0,
    width: '100%',
    height: '100%',
    margin: 0,
    padding: 0,
    border: 0,
    background: 'transparent',
    appearance: 'none',
    WebkitAppearance: 'none',
    pointerEvents: 'none',
    outline: 'none',

    '&::-webkit-slider-runnable-track': {
      height: 4,
      background: 'transparent',
      border: 0,
    },
    '&::-webkit-slider-thumb': {
      WebkitAppearance: 'none',
      appearance: 'none',
      width: 14,
      height: 14,
      marginTop: -5,
      borderRadius: '50%',
      border: 0,
      backgroundColor: theme.colors.primary,
      pointerEvents: 'auto',
      cursor: 'pointer',
      transition: 'box-shadow 150ms cubic-bezier(0.4, 0, 0.2, 1), transform 150ms cubic-bezier(0.4, 0, 0.2, 1)',
    },
    '&:hover:not(:disabled)::-webkit-slider-thumb': {
      boxShadow: '0 0 0 8px rgba(63, 81, 181, 0.16)',
    },
    '&:focus-visible::-webkit-slider-thumb': {
      outline: `2px solid ${theme.colors.primary}`,
      outlineOffset: 3,
      boxShadow: '0 0 0 8px rgba(63, 81, 181, 0.16)',
    },
    '&:disabled::-webkit-slider-thumb': {
      cursor: 'default',
    },
    '&::-moz-range-track': {
      height: 4,
      background: 'transparent',
      border: 0,
    },
    '&::-moz-range-thumb': {
      width: 14,
      height: 14,
      borderRadius: '50%',
      border: 0,
      backgroundColor: theme.colors.primary,
      pointerEvents: 'auto',
      cursor: 'pointer',
      transition: 'box-shadow 150ms cubic-bezier(0.4, 0, 0.2, 1), transform 150ms cubic-bezier(0.4, 0, 0.2, 1)',
    },
    '&:hover:not(:disabled)::-moz-range-thumb': {
      boxShadow: '0 0 0 8px rgba(63, 81, 181, 0.16)',
    },
    '&:focus-visible::-moz-range-thumb': {
      outline: `2px solid ${theme.colors.primary}`,
      outlineOffset: 3,
      boxShadow: '0 0 0 8px rgba(63, 81, 181, 0.16)',
    },
    '&:disabled::-moz-range-thumb': {
      cursor: 'default',
    },
    '@media (prefers-reduced-motion: reduce)': {
      '&::-webkit-slider-thumb': {
        transition: 'none',
      },
      '&::-moz-range-thumb': {
        transition: 'none',
      },
    },
  },
  inputHighPriority: {
    zIndex: '2',
  },
  inputNormalPriority: {
    zIndex: '1',
  },
  mark: {
    position: 'absolute',
    top: '50%',
    width: 2,
    height: 2,
    borderRadius: 1,
    transform: 'translate(-50%, -50%)',
    backgroundColor: theme.colors.paperBackgroundColor,
    pointerEvents: 'none',
  },
  markLabel: {
    position: 'absolute',
    top: 26,
    transform: 'translateX(-50%)',
    fontSize: '0.75rem',
    lineHeight: '1.43',
    letterSpacing: '0.01071em',
    color: theme.colors.textSecondary,
    whiteSpace: 'nowrap',
    pointerEvents: 'none',
  },
  srOnly: {
    position: 'absolute',
    width: 1,
    height: 1,
    padding: 0,
    margin: -1,
    overflow: 'hidden',
    clip: 'rect(0, 0, 0, 0)',
    whiteSpace: 'nowrap',
    border: 0,
  },
}));

export interface SliderMark {
  value: number;
  label?: string | undefined;
}

export type SliderChangeEvent = ChangeEvent<HTMLInputElement> | MouseEvent<HTMLDivElement>;

export interface SliderProps {
  value: [number, number];
  min?: number | undefined;
  max?: number | undefined;
  step?: number | undefined;
  marks?: SliderMark[] | undefined;
  scale?: ((value: number) => number) | undefined;
  disabled?: boolean | undefined;
  onChange: (event: SliderChangeEvent, value: [number, number]) => void;
  'aria-labelledby'?: string | undefined;
  'data-testid'?: string | undefined;
  className?: string | undefined;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

function snapToStep(value: number, min: number, max: number, step: number): number {
  const safeStep = step > 0 ? step : 1;
  const snapped = Math.round((value - min) / safeStep) * safeStep + min;
  return clamp(snapped, min, max);
}

function toPercent(value: number, min: number, max: number): number {
  if (max <= min) {
    return 0;
  }
  return clamp(((value - min) / (max - min)) * 100, 0, 100);
}

function resolveNearestRange(
  target: number,
  low: number,
  high: number,
): [number, number] {
  const distToLow = Math.abs(target - low);
  const distToHigh = Math.abs(target - high);
  if (distToLow < distToHigh || (distToLow === distToHigh && target <= low)) {
    return [Math.min(target, high), high];
  }
  return [low, Math.max(target, low)];
}

function getThumbAria(
  ariaLabelledBy: string | undefined,
  boundLabelId: string | undefined,
  fallbackLabel: string,
): { 'aria-label'?: string | undefined; 'aria-labelledby'?: string | undefined } {
  if (ariaLabelledBy && boundLabelId) {
    return { 'aria-labelledby': `${ariaLabelledBy} ${boundLabelId}` };
  }
  return { 'aria-label': fallbackLabel };
}

function formatScaledValue(value: number, scale?: (val: number) => number): string {
  return String(scale ? scale(value) : value);
}

interface SliderMarksProps {
  marks: SliderMark[];
  min: number;
  max: number;
  markClass: string;
  markLabelClass: string;
}

function SliderMarks({
  marks,
  min,
  max,
  markClass,
  markLabelClass,
}: SliderMarksProps): JSX.Element {
  return (
    <>
      {marks.map((mark) => {
        const markPercent = toPercent(mark.value, min, max);
        return (
          <React.Fragment key={mark.value}>
            <span
              className={markClass}
              aria-hidden="true"
              style={{ left: `${markPercent}%` }}
            />
            {mark.label !== undefined && (
              <span
                className={markLabelClass}
                aria-hidden="true"
                style={{ left: `${markPercent}%` }}
              >
                {mark.label}
              </span>
            )}
          </React.Fragment>
        );
      })}
    </>
  );
}

interface RangeThumbProps {
  min: number;
  max: number;
  step: number;
  value: number;
  disabled: boolean;
  valueText: string;
  className: string;
  ariaLabelledBy?: string | undefined;
  boundLabelId?: string | undefined;
  fallbackLabel: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
}

function RangeThumb({
  min,
  max,
  step,
  value,
  disabled,
  valueText,
  className,
  ariaLabelledBy,
  boundLabelId,
  fallbackLabel,
  onChange,
}: RangeThumbProps): JSX.Element {
  const ariaProps = getThumbAria(ariaLabelledBy, boundLabelId, fallbackLabel);
  return (
    <input
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      disabled={disabled}
      onChange={onChange}
      aria-valuetext={valueText}
      className={className}
      {...ariaProps}
    />
  );
}

interface BoundLabelsProps {
  minLabelId: string | undefined;
  maxLabelId: string | undefined;
  className: string;
}

function BoundLabels({ minLabelId, maxLabelId, className }: BoundLabelsProps): JSX.Element {
  return (
    <>
      {minLabelId && <span id={minLabelId} className={className}>Minimum</span>}
      {maxLabelId && <span id={maxLabelId} className={className}>Maximum</span>}
    </>
  );
}

function getBoundLabelIds(ariaLabelledBy: string | undefined) {
  return {
    minLabelId: ariaLabelledBy ? `${ariaLabelledBy}-slider-min` : undefined,
    maxLabelId: ariaLabelledBy ? `${ariaLabelledBy}-slider-max` : undefined,
  };
}

function normalizeSliderProps(props: SliderProps) {
  const {
    value,
    min = 0,
    max = 100,
    step = 1,
    marks = [],
    scale,
    disabled = false,
    onChange,
    className,
  } = props;
  const ariaLabelledBy = props['aria-labelledby'];
  const testId = props['data-testid'];
  const { minLabelId, maxLabelId } = getBoundLabelIds(ariaLabelledBy);
  return {
    value,
    min,
    max,
    step,
    marks,
    scale,
    disabled,
    onChange,
    className,
    ariaLabelledBy,
    testId,
    minLabelId,
    maxLabelId,
  };
}

function computeSliderState(
  value: [number, number],
  min: number,
  max: number,
  marks: SliderMark[],
) {
  const low = clamp(value[0], min, max);
  const high = clamp(Math.max(value[1], low), min, max);
  const lowPercent = toPercent(low, min, max);
  const highPercent = toPercent(high, min, max);
  const hasMarkLabels = marks.some((mark) => mark.label !== undefined);
  const prioritizeLow = lowPercent >= 90 || (low === high && lowPercent > 50);
  return {
    low,
    high,
    lowPercent,
    highPercent,
    hasMarkLabels,
    prioritizeLow,
  };
}

function computeTrackClickRange(
  event: MouseEvent<HTMLDivElement>,
  root: HTMLDivElement | null,
  params: { disabled: boolean; min: number; max: number; step: number; low: number; high: number },
): [number, number] | null {
  if (params.disabled || !root) {
    return null;
  }
  const rect = root.getBoundingClientRect();
  if (rect.width <= 0) {
    return null;
  }
  const { min, max, step, low, high } = params;
  const ratio = clamp((event.clientX - rect.left) / rect.width, 0, 1);
  const snapped = snapToStep(min + ratio * (max - min), min, max, step);
  const next = resolveNearestRange(snapped, low, high);
  return next[0] !== low || next[1] !== high ? next : null;
}

/**
 * Accessible dual-thumb range slider backed by native range inputs.
 */
function Slider(props: SliderProps): JSX.Element {
  const {
    value,
    min,
    max,
    step,
    marks,
    scale,
    disabled,
    onChange,
    className,
    ariaLabelledBy,
    testId,
    minLabelId,
    maxLabelId,
  } = normalizeSliderProps(props);
  const classes = styles();
  const rootRef = useRef<HTMLDivElement | null>(null);

  const {
    low,
    high,
    lowPercent,
    highPercent,
    hasMarkLabels,
    prioritizeLow,
  } = computeSliderState(value, min, max, marks);

  const handleLowChange = (event: ChangeEvent<HTMLInputElement>): void => {
    onChange(event, [clamp(Number(event.target.value), min, high), high]);
  };

  const handleHighChange = (event: ChangeEvent<HTMLInputElement>): void => {
    onChange(event, [low, clamp(Number(event.target.value), low, max)]);
  };

  const handleTrackClick = (event: MouseEvent<HTMLDivElement>): void => {
    const next = computeTrackClickRange(event, rootRef.current, {
      disabled,
      min,
      max,
      step,
      low,
      high,
    });
    if (next) {
      onChange(event, next);
    }
  };

  const lowPriorityClass = prioritizeLow ? classes.inputHighPriority : classes.inputNormalPriority;
  const highPriorityClass = prioritizeLow ? classes.inputNormalPriority : classes.inputHighPriority;

  return (
    <div
      ref={rootRef}
      role="group"
      aria-labelledby={ariaLabelledBy}
      data-testid={testId}
      onClick={handleTrackClick}
      className={classNames(
        classes.root,
        {
          'slider-has-marks': hasMarkLabels,
          'slider-disabled': disabled,
        },
        className,
      )}
    >
      <span className={classes.rail} aria-hidden="true" />
      <span
        className={classes.track}
        aria-hidden="true"
        style={{
          left: `${lowPercent}%`,
          width: `${Math.max(highPercent - lowPercent, 0)}%`,
        }}
      />
      <SliderMarks
        marks={marks}
        min={min}
        max={max}
        markClass={classes.mark}
        markLabelClass={classes.markLabel}
      />
      <BoundLabels
        minLabelId={minLabelId}
        maxLabelId={maxLabelId}
        className={classes.srOnly}
      />
      <RangeThumb
        min={min}
        max={max}
        step={step}
        value={low}
        disabled={disabled}
        valueText={formatScaledValue(low, scale)}
        className={classNames(classes.input, lowPriorityClass)}
        ariaLabelledBy={ariaLabelledBy}
        boundLabelId={minLabelId}
        fallbackLabel="Minimum"
        onChange={handleLowChange}
      />
      <RangeThumb
        min={min}
        max={max}
        step={step}
        value={high}
        disabled={disabled}
        valueText={formatScaledValue(high, scale)}
        className={classNames(classes.input, highPriorityClass)}
        ariaLabelledBy={ariaLabelledBy}
        boundLabelId={maxLabelId}
        fallbackLabel="Maximum"
        onChange={handleHighChange}
      />
    </div>
  );
}

export default Slider;
