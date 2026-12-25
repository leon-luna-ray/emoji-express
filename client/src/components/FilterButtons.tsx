import React from 'react';
import type { Option } from '@/types';

interface FilterButtonsProps<Id extends string> {
  label: string;
  options: Option<Id>[];
  selected: Id;
  onSelect: (id: Id) => void;
}

// One line that scrolls sideways on phones, wrapped everywhere else
const FilterButtons = <Id extends string>({ label, options, selected, onSelect }: FilterButtonsProps<Id>) => (
  <div role='group' aria-label={label} className='flex md:flex-wrap gap-[0.375rem] max-md:overflow-x-auto'>
    {options.map(({ id, label }) => (
      <button
        key={id}
        type='button'
        aria-pressed={id === selected}
        className={`btn plain small shrink-0 ${id === selected ? 'selected' : ''}`}
        onClick={() => onSelect(id)}
      >
        {label}
      </button>
    ))}
  </div>
);

export default FilterButtons;
