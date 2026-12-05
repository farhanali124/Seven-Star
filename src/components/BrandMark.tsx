import React from 'react';

interface BrandMarkProps {
  className?: string;
}

export const BrandMark: React.FC<BrandMarkProps> = ({ className = 'w-6 h-6' }) => {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="16" cy="16" r="14.5" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1" />
      <path
        d="M16 4L18.1 11.4L25.4 8.5L20.4 14.5L27.7 18.7L19.9 19.4L21.2 26.8L16 21.1L10.8 26.8L12.1 19.4L4.3 18.7L11.6 14.5L6.6 8.5L13.9 11.4L16 4Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
};
