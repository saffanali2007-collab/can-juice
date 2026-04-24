import React from 'react';

interface FruitProps {
  className?: string;
  size?: number | string;
}

export const CartoonBlueberry: React.FC<FruitProps> = ({ className, size = "100%" }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" className={className}>
    <g transform="translate(5, 5)">
      {/* Cluster of berries */}
      <circle cx="25" cy="45" r="22" fill="#4B0082" stroke="#191970" strokeWidth="4" />
      <circle cx="25" cy="45" r="5" fill="white" opacity="0.4" transform="translate(8, -8)" />
      
      <circle cx="65" cy="55" r="24" fill="#6A5ACD" stroke="#191970" strokeWidth="4" />
      {/* Shiny highlight */}
      <circle cx="75" cy="45" r="6" fill="white" opacity="0.6" />
      
      <circle cx="45" cy="65" r="20" fill="#483D8B" stroke="#191970" strokeWidth="4" />
      <circle cx="50" cy="60" r="4" fill="white" opacity="0.3" transform="translate(5, 5)" />

      {/* Small cartoon leaf */}
      <path d="M45,25 Q55,5 75,15 Q65,35 45,25" fill="#228B22" stroke="#006400" strokeWidth="3" />
    </g>
  </svg>
);

export const CartoonGreenApple: React.FC<FruitProps> = ({ className, size = "100%" }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" className={className}>
    <g transform="translate(5, 5)">
      {/* Exaggerated round shape */}
      <path d="M50,85 C25,85 10,65 10,45 C10,25 25,10 50,15 C75,10 90,25 90,45 C90,65 75,85 50,85Z" fill="#32CD32" stroke="#008000" strokeWidth="4" />
      {/* Glossy white highlight */}
      <ellipse cx="35" cy="35" rx="8" ry="12" fill="white" opacity="0.6" transform="rotate(-30, 35, 35)" />
      
      {/* Curvy stem */}
      <path d="M50,15 Q55,0 45,-5" fill="none" stroke="#8B4513" strokeWidth="4" strokeLinecap="round" />
      {/* Leaf */}
      <path d="M50,12 Q65,-5 80,5 Q70,20 50,12" fill="#228B22" stroke="#006400" strokeWidth="3" />
    </g>
  </svg>
);

export const CartoonPeach: React.FC<FruitProps> = ({ className, size = "100%" }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" className={className}>
    <g transform="translate(5, 5)">
      {/* Bubbly rounded form */}
      <path d="M50,90 C15,90 5,60 5,45 C5,20 25,5 50,15 C75,5 95,20 95,45 C95,60 85,90 50,90Z" fill="#FF8C00" stroke="#8B4513" strokeWidth="4" />
      {/* Rosy blush gradient-like flat circle */}
      <circle cx="75" cy="55" r="15" fill="#FF1493" opacity="0.3" />
      {/* Crease line */}
      <path d="M50,15 L50,90" fill="none" stroke="#8B4513" strokeWidth="2" strokeDasharray="4 2" />
      {/* Shiny highlight */}
      <circle cx="35" cy="35" r="7" fill="white" opacity="0.5" />
      {/* Small stem */}
      <path d="M50,15 L50,5" fill="none" stroke="#8B4513" strokeWidth="4" strokeLinecap="round" />
    </g>
  </svg>
);

export const CartoonMango: React.FC<FruitProps> = ({ className, size = "100%" }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" className={className}>
    <g transform="translate(5, 5)">
      {/* Exaggerated teardrop shape */}
      <path d="M30,15 C10,35 15,75 50,85 C85,95 95,65 85,35 C75,5 50,5 30,15Z" fill="#FFD700" stroke="#B8860B" strokeWidth="4" />
      {/* Red-orange blush side */}
      <path d="M85,35 C75,5 55,5 55,30 C55,55 75,70 85,75 Z" fill="#FF4500" opacity="0.4" />
      {/* Large white shine spot */}
      <circle cx="45" cy="35" r="10" fill="white" opacity="0.5" />
      {/* Small curved stem */}
      <path d="M35,15 Q30,5 25,10" fill="none" stroke="#8B4513" strokeWidth="3" strokeLinecap="round" />
    </g>
  </svg>
);
