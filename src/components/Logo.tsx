import { useState } from 'react';
import { motion } from 'framer-motion';

interface LogoProps {
  size?: number;
  showText?: boolean;
  animated?: boolean;
}

export function Logo({ size = 200, showText = true, animated = true }: LogoProps) {
  const [imgError, setImgError] = useState(false);

  if (!imgError) {
    return (
      <motion.div
        initial={animated ? { scale: 0, rotate: -180 } : false}
        animate={animated ? { scale: 1, rotate: 0 } : false}
        transition={{ type: 'spring', stiffness: 200, damping: 18, delay: 0.1 }}
        className="inline-block"
      >
        <img
          src="/logo.png"
          alt="Ecoside"
          width={size}
          height={size}
          className="object-contain drop-shadow-[0_0_30px_rgba(249,115,22,0.5)]"
          style={{ width: size, height: 'auto' }}
          onError={() => setImgError(true)}
        />
      </motion.div>
    );
  }

  // SVG fallback while logo.png isn't dropped in
  return (
    <motion.div
      initial={animated ? { scale: 0, rotate: -180 } : false}
      animate={animated ? { scale: 1, rotate: 0 } : false}
      transition={{ type: 'spring', stiffness: 200, damping: 18, delay: 0.1 }}
      className="inline-flex flex-col items-center"
      style={{ width: size }}
    >
      <svg viewBox="0 0 200 200" width={size} height={size} className="drop-shadow-[0_0_30px_rgba(249,115,22,0.5)]">
        <defs>
          <linearGradient id="shawarma-grad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FBBF24" />
            <stop offset="50%" stopColor="#F97316" />
            <stop offset="100%" stopColor="#DC2626" />
          </linearGradient>
        </defs>
        {/* skewer */}
        <line x1="100" y1="10" x2="100" y2="190" stroke="#FB923C" strokeWidth="4" strokeLinecap="round" />
        {/* shawarma cone */}
        <path
          d="M 100 30 Q 75 50 75 90 Q 70 130 85 160 Q 100 170 115 160 Q 130 130 125 90 Q 125 50 100 30 Z"
          fill="url(#shawarma-grad)"
        />
        {/* texture lines */}
        {[...Array(8)].map((_, i) => (
          <path
            key={i}
            d={`M ${80 + i * 1.5} ${50 + i * 12} Q 100 ${48 + i * 12} ${120 - i * 1.5} ${50 + i * 12}`}
            fill="none"
            stroke="rgba(0,0,0,0.2)"
            strokeWidth="1.5"
          />
        ))}
        {/* arcs */}
        <path d="M 30 80 Q 40 50 70 40" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
        <path d="M 170 80 Q 160 50 130 40" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
      </svg>
      {showText && (
        <div className="text-center -mt-3">
          <div className="text-white font-display text-4xl tracking-wide">Ecoside</div>
          <div className="h-1 bg-gradient-to-r from-transparent via-ecoside-orange to-transparent rounded-full" />
        </div>
      )}
    </motion.div>
  );
}
