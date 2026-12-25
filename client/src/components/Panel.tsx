import React, { type ReactNode, type Ref } from 'react';

interface PanelProps {
  title: string;
  color: string;
  action?: ReactNode;
  titleRef?: Ref<HTMLHeadingElement>;
  children: ReactNode;
}

// `color` is a background class for the header, such as bg-cyan.
// `action` is an optional button shown beside the title.
// `titleRef` lets the title be focused, for when the focused button goes away.
const Panel = ({ title, color, action, titleRef, children }: PanelProps) => (
  <section className='panel'>
    <div className={`panel-header ${color}`}>
      <h2 ref={titleRef} tabIndex={titleRef ? -1 : undefined} className='label-text-1'>{title}</h2>
      {action}
    </div>
    <div className='panel-body'>{children}</div>
  </section>
);

export default Panel;
