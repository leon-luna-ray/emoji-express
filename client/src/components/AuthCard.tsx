import React, { type ReactNode } from 'react';

const FACES = [
  { emoji: '😌', style: 'bg-yellow rotate-[-3deg]' },
  { emoji: '😮', style: 'bg-orange rotate-[2deg]' },
  { emoji: '🥱', style: 'bg-cyan rotate-[-1deg]' },
  { emoji: '😡', style: 'bg-hot-pink rotate-[4deg]' },
];

interface AuthCardProps {
  title: string;
  color: string;
  intro: string;
  errorMessage: string;
  children: ReactNode;
}

// The frame around the login and signup forms.
// `color` is a background class for the header, such as bg-cyan.
const AuthCard = ({ title, color, intro, errorMessage, children }: AuthCardProps) => (
  <div className='w-full max-w-[30rem] mx-auto px-[0.875rem] py-[2rem] md:py-[3rem] text-black flex-col-2'>
    <div aria-hidden='true' className='flex justify-center gap-[0.875rem]'>
      {FACES.map(({ emoji, style }) => (
        <span key={emoji} className={`border-regular p-[0.625rem] text-[2.25rem] leading-[100%] ${style}`}>{emoji}</span>
      ))}
    </div>

    <section className='panel'>
      <div className={`panel-header ${color}`}>
        <h1 className='label-text-1'>{title}</h1>
      </div>
      <div className='panel-body md:p-[2rem]!'>
        <p>{intro}</p>
        {errorMessage &&
          <p id='form-error' role='alert' className='border-regular bg-hot-pink p-[0.75rem] font-bold'>{errorMessage}</p>
        }
        {children}
      </div>
    </section>
  </div>
);

export default AuthCard;
