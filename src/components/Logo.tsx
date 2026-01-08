import { motion } from "framer-motion";
import { useState } from "react";

interface LogoProps {
  className?: string;
  size?: number;
}

export const Logo = ({ className = "", size = 40 }: LogoProps) => {
  const [imageError, setImageError] = useState(false);

  // Si l'image existe, l'utiliser, sinon afficher le SVG
  if (!imageError) {
    return (
      <motion.img
        src="/logo.png"
        alt="SR Logo"
        width={size}
        height={size}
        className={className}
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.2 }}
        onError={() => setImageError(true)}
      />
    );
  }

  // Logo SVG basé sur la description - formes angulaires géométriques avec lueur bleu (fallback)
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={className}
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.2 }}
    >
      <defs>
        <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#60a5fa" stopOpacity="1" />
          <stop offset="50%" stopColor="#3b82f6" stopOpacity="1" />
          <stop offset="100%" stopColor="#2563eb" stopOpacity="1" />
        </linearGradient>
        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="outerGlow">
          <feGaussianBlur stdDeviation="5" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
          </feMerge>
        </filter>
      </defs>
      
      {/* Outer glow effect */}
      <g filter="url(#outerGlow)" opacity="0.4">
        {/* Stylized S - angular geometric shape */}
        <path
          d="M 15 20
             L 15 10
             L 30 10
             L 30 25
             L 15 25
             L 15 45
             L 30 45
             L 30 60
             L 15 60
             L 15 80
             L 30 80
             L 30 70
             L 15 70"
          fill="none"
          stroke="#60a5fa"
          strokeWidth="9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        
        {/* Stylized R - angular with loop */}
        <path
          d="M 45 10
             L 45 80
             M 45 10
             L 65 10
             L 65 30
             L 50 30
             L 50 20
             L 45 20
             M 50 30
             L 65 30
             L 65 50
             L 50 50
             L 50 40
             L 45 40
             M 50 50
             L 70 80"
          fill="none"
          stroke="#60a5fa"
          strokeWidth="9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      
      {/* Main logo with glow - angular geometric SR */}
      <g filter="url(#glow)">
        {/* Stylized S */}
        <path
          d="M 15 20
             L 15 10
             L 30 10
             L 30 25
             L 15 25
             L 15 45
             L 30 45
             L 30 60
             L 15 60
             L 15 80
             L 30 80
             L 30 70
             L 15 70"
          fill="none"
          stroke="url(#logoGradient)"
          strokeWidth="8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        
        {/* Stylized R */}
        <path
          d="M 45 10
             L 45 80
             M 45 10
             L 65 10
             L 65 30
             L 50 30
             L 50 20
             L 45 20
             M 50 30
             L 65 30
             L 65 50
             L 50 50
             L 50 40
             L 45 40
             M 50 50
             L 70 80"
          fill="none"
          stroke="url(#logoGradient)"
          strokeWidth="8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </motion.svg>
  );
};
