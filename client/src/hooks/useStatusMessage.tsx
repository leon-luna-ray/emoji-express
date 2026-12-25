import React, { useState } from 'react';

// Tells screen reader users about changes they can't see. Render `statusMessage`
// once and keep it on the page: a new one is not reliably read out.
export const useStatusMessage = () => {
  const [{ id, text }, setMessage] = useState({ id: 0, text: '' });

  const announce = (text: string) => setMessage((current) => ({ id: current.id + 1, text }));

  // The key makes the same text count as a change when it is repeated
  const statusMessage = <p role='status' className='sr-only'><span key={id}>{text}</span></p>;

  return { statusMessage, announce };
};
