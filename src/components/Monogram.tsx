import React from 'react';

interface MonogramProps {
  size?: number;
}

export const Monogram: React.FC<MonogramProps> = ({ size = 40 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 48 48"
    fill="none"
    aria-hidden="true"
  >
    <rect
      x="3"
      y="3"
      width="42"
      height="42"
      rx="2"
      stroke="#D5BFA0"
      strokeWidth="1"
      strokeOpacity="0.6"
    />
    <path
      d="M24 7L41 24L24 41L7 24L24 7Z"
      stroke="#D5BFA0"
      strokeWidth="0.9"
      strokeOpacity="0.4"
    />
    <text
      x="24"
      y="28.5"
      textAnchor="middle"
      fill="#F1EBDD"
      fontFamily="'Cormorant Garamond', Georgia, serif"
      fontSize="14"
      fontWeight="600"
      letterSpacing="1.6"
    >
      TH
    </text>
  </svg>
);
