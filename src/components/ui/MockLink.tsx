'use client';

import React, { useState } from 'react';

export default function MockLink({ children, className }: { children: React.ReactNode, className?: string }) {
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <div 
      className="relative inline-block"
      onMouseEnter={() => setShowTooltip(true)}
      onMouseLeave={() => setShowTooltip(false)}
      onClick={(e) => {
        e.preventDefault();
        setShowTooltip(true);
      }}
    >
      <a href="#" className={className}>
        {children}
      </a>
      {showTooltip && (
        <div className="absolute z-50 w-48 p-2 mt-2 text-xs text-white bg-gray-800 rounded-lg shadow-lg -left-1/2 transform translate-x-1/4 md:-translate-x-0 md:left-0 top-full">
          <div className="absolute top-0 w-2 h-2 bg-gray-800 transform rotate-45 -translate-y-1/2 left-4"></div>
          This link is a mock feature intended for the prototype display.
        </div>
      )}
    </div>
  );
}
