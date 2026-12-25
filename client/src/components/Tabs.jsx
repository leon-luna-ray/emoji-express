import React from 'react';

// Phones show one section at a time. Larger screens show them all.
const Tabs = ({ tabs, selected, onSelect }) => (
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
