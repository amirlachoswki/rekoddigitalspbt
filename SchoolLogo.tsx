import React from 'react';

interface SchoolLogoProps {
  className?: string;
}

export default function SchoolLogo({ className = 'w-16 h-16' }: SchoolLogoProps) {
  return (
    <svg 
      className={`${className} select-none shrink-0`} 
      viewBox="0 0 200 200" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* 1. Left Slanted Rectangle (Book & Torch) */}
      <g transform="translate(62, 44) rotate(-35)">
        <rect 
          x="-15" 
          y="-35" 
          width="30" 
          height="70" 
          fill="#FFFFFF" 
          stroke="#000000" 
          strokeWidth="2" 
          rx="1"
        />
        {/* Open Book */}
        <path 
          d="M-8,12 C-4,9 0,9 0,12 C0,9 4,9 8,12 V22 C4,19 0,19 0,22 C0,19 -4,19 -8,22 Z" 
          fill="none" 
          stroke="#000000" 
          strokeWidth="1.5" 
          strokeLinejoin="round"
        />
        <line x1="0" y1="12" x2="0" y2="22" stroke="#000000" strokeWidth="1.5" />
        
        {/* Torch & Flame */}
        <line x1="0" y1="-12" x2="0" y2="2" stroke="#000000" strokeWidth="2.5" strokeLinecap="round" />
        <path 
          d="M-3,-12 C-2,-20 2,-20 3,-12 Z" 
          fill="#EF4444" 
          stroke="#000000" 
          strokeWidth="1"
        />
      </g>

      {/* 2. Right Slanted Rectangle (Runner/Athlete) */}
      <g transform="translate(138, 44) rotate(35)">
        <rect 
          x="-15" 
          y="-35" 
          width="30" 
          height="70" 
          fill="#FFFFFF" 
          stroke="#000000" 
          strokeWidth="2" 
          rx="1"
        />
        {/* Running Athlete Silhouette */}
        <g transform="translate(0, -3)">
          {/* Head */}
          <circle cx="0" cy="-12" r="3.5" fill="#000000" />
          {/* Torso & Limbs */}
          <path 
            d="M-2,-8 L3,-1 L7,-5 M3,-1 L1,8 L6,14 M-2,-8 L-8,-3 M-2,-8 L-4,2 L-11,4" 
            stroke="#000000" 
            strokeWidth="2.5" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            fill="none"
          />
        </g>
      </g>

      {/* 3. Yellow Wing Panels/Chevrons at the bottom back */}
      <path 
        d="M 32 115 L 100 162 L 168 115 L 175 125 L 100 178 L 25 125 Z" 
        fill="#FACC15" 
        stroke="#000000" 
        strokeWidth="2" 
        strokeLinejoin="round" 
      />

      {/* 4. Main Black Chevron Shape / Shield Base */}
      <path 
        d="M 16 78 L 100 160 L 184 78 L 152 50 L 100 85 L 48 50 Z" 
        fill="#000000" 
        stroke="#000000" 
        strokeWidth="1.5" 
        strokeLinejoin="round" 
      />

      {/* 5. Central Orange Diamond */}
      <polygon 
        points="100,10 144,60 100,110 56,60" 
        fill="#F97316" 
        stroke="#000000" 
        strokeWidth="2" 
        strokeLinejoin="round"
      />

      {/* 6. "SKLM" Stylized Text inside Diamond */}
      <g fontFamily="'Arial Black', 'Impact', sans-serif" fontWeight="900" fill="#000000" textAnchor="middle">
        <text x="73" y="65" fontSize="18">S</text>
        <text x="91" y="70" fontSize="23">K</text>
        <text x="109" y="70" fontSize="23">L</text>
        <text x="127" y="65" fontSize="18">M</text>
      </g>

      {/* 7. Bottom Elegant Ribbon/Scroll */}
      {/* Left scroll loop */}
      <path 
        d="M 10 164 C 5 142 28 142 38 150 L 26 172 C 16 164 16 164 10 164" 
        fill="#FFFFFF" 
        stroke="#000000" 
        strokeWidth="2" 
        strokeLinejoin="round"
      />
      {/* Right scroll loop */}
      <path 
        d="M 190 164 C 195 142 172 142 162 150 L 174 172 C 184 164 184 164 190 164" 
        fill="#FFFFFF" 
        stroke="#000000" 
        strokeWidth="2" 
        strokeLinejoin="round"
      />
      {/* Main Ribbon Body */}
      <path 
        d="M 28 153 C 65 138 135 138 172 153 L 162 173 C 125 159 75 159 38 173 Z" 
        fill="#FFFFFF" 
        stroke="#000000" 
        strokeWidth="2" 
        strokeLinejoin="round" 
      />

      {/* Ribbon Texts */}
      <text 
        x="100" 
        y="165" 
        fill="#000000" 
        fontSize="7.5" 
        fontWeight="800" 
        fontFamily="sans-serif" 
        textAnchor="middle" 
        letterSpacing="0.1"
      >
        BERILMU BERAMAL BERDISIPLIN
      </text>
      <text 
        x="19" 
        y="160" 
        fill="#000000" 
        fontSize="8" 
        fontWeight="800" 
        fontFamily="sans-serif" 
        textAnchor="middle" 
        transform="rotate(-12 19 160)"
      >
        LUI
      </text>
      <text 
        x="181" 
        y="160" 
        fill="#000000" 
        fontSize="8" 
        fontWeight="800" 
        fontFamily="sans-serif" 
        textAnchor="middle" 
        transform="rotate(12 181 160)"
      >
        MUDA
      </text>
    </svg>
  );
}
