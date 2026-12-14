import { useId, type SVGProps } from 'react';

/**
 * Custom Tusar Mallick (TM) monogram combining architectural T & M letterforms
 * in champagne gold / warm ivory with deep crimson 3D facet depth.
 */
export function TusarMonogram({ className = 'w-7 h-7', ...props }: SVGProps<SVGSVGElement>) {
  const uid = useId().replace(/:/g, '');
  const goldGradId = `tm-gold-${uid}`;
  const crimsonGradId = `tm-crimson-${uid}`;

  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <defs>
        <linearGradient id={goldGradId} x1="5" y1="6" x2="35" y2="35" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F7E8D2" />
          <stop offset="52%" stopColor="#E8D1BC" />
          <stop offset="100%" stopColor="#C89F66" />
        </linearGradient>
        <linearGradient id={crimsonGradId} x1="19" y1="13" x2="32" y2="34" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#C63B59" />
          <stop offset="100%" stopColor="#8A1C34" />
        </linearGradient>
      </defs>

      {/* T Crown & Center Architectural Pillar */}
      <path
        d="M4.5 6H35.5L33 10.4H22.2V33.4L20 35.6L17.8 33.4V10.4H7L4.5 6Z"
        fill={`url(#${goldGradId})`}
        className="hidden dark:block"
      />
      <path
        d="M4.5 6H35.5L33 10.4H22.2V33.4L20 35.6L17.8 33.4V10.4H7L4.5 6Z"
        fill="currentColor"
        className="dark:hidden"
      />

      {/* Left M Vertical Pillar */}
      <path
        d="M7 13.4H11.4V34H7V13.4Z"
        fill={`url(#${goldGradId})`}
        fillOpacity="0.94"
        className="hidden dark:block"
      />
      <path
        d="M7 13.4H11.4V34H7V13.4Z"
        fill="currentColor"
        fillOpacity="0.9"
        className="dark:hidden"
      />

      {/* Right M Vertical Pillar (Subtle 3D Depth Shadow Plane) */}
      <path
        d="M28.6 13.4H33V34H28.6V13.4Z"
        fill={`url(#${goldGradId})`}
        fillOpacity="0.72"
        className="hidden dark:block"
      />
      <path
        d="M28.6 13.4H33V34H28.6V13.4Z"
        fill="currentColor"
        fillOpacity="0.68"
        className="dark:hidden"
      />

      {/* Left M Diagonal Facet (Warm Ivory Highlight) */}
      <path
        d="M7 13.4H11.6L20 22.8V27.6L7 13.4Z"
        fill="#F7E8D2"
        className="hidden dark:block"
      />
      <path
        d="M7 13.4H11.6L20 22.8V27.6L7 13.4Z"
        fill="currentColor"
        className="dark:hidden"
      />

      {/* Right M Diagonal Facet (Deep Crimson Sculptural Accent) */}
      <path
        d="M33 13.4H28.4L20 22.8V27.6L33 13.4Z"
        fill={`url(#${crimsonGradId})`}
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
