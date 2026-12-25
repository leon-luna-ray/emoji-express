import React, { type ReactNode } from 'react';

interface PanelProps {
  title: string;
  color: string;
  action?: ReactNode;
  children: ReactNode;
}

// `color` is a background class for the header, such as bg-cyan.
// `action` is an optional button shown beside the title.
const Panel = ({ title, color, action, children }: PanelProps) => (
  <section className='panel'>
    <div className={`panel-header ${color}`}>
      <h2 className='label-text-1'>{title}</h2>
      {action}
    </div>
    <div className='panel-body'>{children}</div>
  </section>
);

export default Panel;
