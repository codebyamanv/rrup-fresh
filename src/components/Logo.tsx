import React from 'react';

interface LogoProps {
  className?: string;
  showText?: boolean; // Defaults to true, rendering the exact RRUP stylized logo text
}

export const Logo: React.FC<LogoProps> = ({ className = "h-10 w-auto", showText = true }) => {
  return (
    <div className={`flex items-center gap-2.5 select-none ${className}`}>

      <img src="/logo.jpg" alt="" className='w-18 aspect-square rounded-full'/>
    </div>
  );
};
