import React from 'react';
import feelings from '@/lib/feelings';
import { RANGES } from '@/lib/stats';
import FilterButtons from './FilterButtons';

const feelingOptions = [{ id: 'all', label: 'All feelings' }, ...feelings];

const Filters = ({ range, setRange, feeling, setFeeling }) => (
  <div className='flex flex-col md:flex-row md:flex-wrap gap-[0.5rem] md:gap-x-[1rem]'>
    <FilterButtons label='Date range' options={RANGES} selected={range} onSelect={setRange} />
    <FilterButtons label='Feeling' options={feelingOptions} selected={feeling} onSelect={setFeeling} />
  </div>
);

export default Filters;
