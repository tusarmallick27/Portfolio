import type { SVGProps } from 'react';

export function TusarMonogram({ className = 'w-7 h-7', ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      {...props}
    >
      {/* Top editorial serif bar */}
      <path
        d="M5 7H31V11.5C29.2 9.9 27.3 9.4 24.5 9.4H20.4V29.5H15.6V9.4H11.5C8.7 9.4 6.8 9.9 5 11.5V7Z"
        fill="currentColor"
      />
      {/* Subtle architectural split stem accent */}
      <path
        d="M21.8 13.5H23.2V29.5H21.8V13.5Z"
        fill="#A52D45"
      />
    </svg>
  );
}

export function FourPointStar({ className = 'w-3.5 h-3.5', ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path d="M12 1.5C12.7 7.8 16.2 11.3 22.5 12C16.2 12.7 12.7 16.2 12 22.5C11.3 16.2 7.8 12.7 1.5 12C7.8 11.3 11.3 7.8 12 1.5Z" />
    </svg>
  );
}
