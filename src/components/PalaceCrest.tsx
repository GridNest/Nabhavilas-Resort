import React from "react";

interface PalaceCrestProps {
  className?: string;
  size?: number;
}

export function PalaceCrest({ className = "", size = 40 }: PalaceCrestProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer delicate octagonal royal halo */}
      <circle
        cx="32"
        cy="32"
        r="29"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.45"
      />
      <circle
        cx="32"
        cy="32"
        r="25"
        stroke="currentColor"
        strokeWidth="0.75"
        strokeDasharray="2 3"
        strokeOpacity="0.65"
      />
      {/* Central Palace Dome & Jharokha Arch */}
      <path
        d="M32 11C32 11 28 15.5 28 19.5C28 21.5 29.8 23 32 23C34.2 23 36 21.5 36 19.5C36 15.5 32 11 32 11Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M17 44V29C17 24.5 23 22.5 32 19C41 22.5 47 24.5 47 29V44"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Inner Cusped Mughal / Malwa Arch */}
      <path
        d="M23.5 44V33.5C23.5 30 27.5 28.5 32 26C36.5 28.5 40.5 30 40.5 33.5V44"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Side Chhatri Finials */}
      <path
        d="M19 25.5V21.5M45 25.5V21.5M32 8.5V11"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      {/* Reflecting Water Horizon */}
      <path
        d="M14 44.5H50"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M21 48.5H43"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.65"
        strokeLinecap="round"
      />
      {/* Lotus Petal Core */}
      <circle cx="32" cy="36" r="2.2" fill="currentColor" />
    </svg>
  );
}
