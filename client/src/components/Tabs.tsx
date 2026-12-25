import React from 'react';
import type { Option } from '@/types';

interface TabsProps<Id extends string> {
  tabs: Option<Id>[];
  selected: Id;
  onSelect: (id: Id) => void;
}

// Phones show one section at a time. Larger screens show them all.
const Tabs = <Id extends string>({ tabs, selected, onSelect }: TabsProps<Id>) => (
  <nav aria-label='Sections' className='flex md:hidden'>
    {tabs.map(({ id, label }) => (
      <button
        key={id}
        type='button'
        aria-current={id === selected ? 'true' : undefined}
        className={`btn plain flex-1 not-first:ml-[-3px] ${id === selected ? 'selected' : ''}`}
        onClick={() => onSelect(id)}
      >
        {label}
      </button>
    ))}
  </nav>
);

export default Tabs;
