import React, { useState, type KeyboardEvent, type PointerEvent } from 'react';
import type { IntensitySeries } from '@/types';
import { formatDay } from '@/lib/formatDate';

const LEVELS = [5, 4, 3, 2, 1];
const MAX_LABELS = 5;

interface IntensityLineProps {
  series: IntensitySeries;
}

const IntensityLine = ({ series }: IntensityLineProps) => {
  const { points, slots, isWeekly } = series;
  // The date rather than the position, so it survives a change of filter
  const [activeTime, setActiveTime] = useState<number | null>(null);

  if (!points.length) {
    return <p>No intensity recorded yet. Pick a number from 1 to 5 after you log a mood.</p>;
  }

  const found = points.findIndex(({ date }) => date.getTime() === activeTime);
  const activeIndex = found === -1 ? points.length - 1 : found;
  const active = points[activeIndex];

  const getX = (index: number) => ((index + 0.5) / slots.length) * 100;
  const getY = (value: number) => ((5 - value) / 4) * 100;
  const path = points
    .map(({ index, value }, i) => `${i ? 'L' : 'M'}${getX(index)} ${getY(value)}`)
    .join(' ');

  const labelStep = Math.ceil(slots.length / MAX_LABELS);
  const select = (index: number) =>
    setActiveTime(points[Math.min(Math.max(index, 0), points.length - 1)].date.getTime());

  const handlePointer = (e: PointerEvent<HTMLDivElement>) => {
    const { left, width } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const distances = points.map(({ index }) => Math.abs(getX(index) - x));
    select(distances.indexOf(Math.min(...distances)));
  };

  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'ArrowLeft') select(activeIndex - 1);
    else if (e.key === 'ArrowRight') select(activeIndex + 1);
    else return;
    e.preventDefault();
  };

  const summary = `${isWeekly ? 'Week of ' : ''}${formatDay(active.date)}: ${active.value.toFixed(1)} average from ${active.count} ${active.count === 1 ? 'mood' : 'moods'}`;

  return (
    <div className='flex-col-1 font-tertiary'>
      <p aria-live='polite' className='text-[0.875rem] font-[500]'>{summary}</p>
      <div className='flex gap-[0.5rem] text-[0.75rem] font-[500]'>
        <div aria-hidden='true' className='h-[12.5rem] flex flex-col justify-between leading-[0]'>
          {LEVELS.map((level) => <span key={level}>{level}</span>)}
        </div>
        <div className='flex-1 min-w-0'>
          <div
            tabIndex={0}
            role='group'
            aria-label='Average intensity over time, from 1 to 5. Use the left and right arrow keys to read each point.'
            className='relative h-[12.5rem] cursor-crosshair touch-pan-y'
            onPointerMove={handlePointer}
            onPointerDown={handlePointer}
            onKeyDown={handleKeyDown}
          >
            <div aria-hidden='true' className='absolute inset-0 flex flex-col justify-between'>
              {LEVELS.map((level) => <span key={level} className='h-px bg-black/15' />)}
            </div>
            <svg aria-hidden='true' viewBox='0 0 100 100' preserveAspectRatio='none' className='absolute inset-0 w-full h-full overflow-visible' fill='none'>
              <path d={path} className='stroke-black' strokeWidth='3' strokeLinejoin='round' strokeLinecap='round' vectorEffect='non-scaling-stroke' />
            </svg>
            <span
              aria-hidden='true'
              className='absolute w-[16px] h-[16px] -translate-1/2 rounded-full border-[2px] border-white bg-black'
              style={{ left: `${getX(active.index)}%`, top: `${getY(active.value)}%` }}
            />
          </div>
          <div aria-hidden='true' className='relative h-[1.25rem] mt-[0.75rem]'>
            {slots.map((date, index) => index % labelStep === 0 &&
              <span key={date.getTime()} className='absolute -translate-x-1/2 whitespace-nowrap' style={{ left: `${getX(index)}%` }}>
                {formatDay(date)}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default IntensityLine;
