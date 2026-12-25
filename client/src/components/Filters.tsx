import React from 'react';
import type { FeelingFilter, Option, RangeId } from '@/types';
import feelings from '@/lib/feelings';
import { RANGES } from '@/lib/stats';
import FilterButtons from './FilterButtons';

const feelingOptions: Option<FeelingFilter>[] = [{ id: 'all', label: 'All feelings' }, ...feelings];

interface FiltersProps {
  range: RangeId;
  setRange: (range: RangeId) => void;
  feeling: FeelingFilter;
  setFeeling: (feeling: FeelingFilter) => void;
}

const Filters = ({ range, setRange, feeling, setFeeling }: FiltersProps) => (
  <div className='flex flex-col md:flex-row md:flex-wrap gap-[0.5rem] md:gap-x-[1rem]'>
    <FilterButtons label='Date range' options={RANGES} selected={range} onSelect={setRange} />
    <FilterButtons label='Feeling' options={feelingOptions} selected={feeling} onSelect={setFeeling} />
  </div>
);

export default Filters;
