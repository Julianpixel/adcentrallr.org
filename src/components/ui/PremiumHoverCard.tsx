import React, { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface PremiumHoverCardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
  containerClassName?: string;
}

export const PremiumHoverCard = ({
  children,
  className = "",
  glowColor = "rgba(198, 154, 85, 0.15)", // Default Brand Gold Glow
  containerClassName = ""
}: PremiumHoverCardProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      className={`relative h-full ${containerClassName}`}
    >
      {/* Vercel/Linear cursor tracking glow */}
      <motion.div
        className="pointer-events-none absolute -inset-px z-10 transition-opacity duration-300 rounded-[inherit]"
        animate={{ opacity }}
        style={{
          background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, ${glowColor}, transparent 40%)`,
        }}
      />
      {/* Internal Content Wrapper */}
      <div className={`relative z-20 h-full w-full rounded-[inherit] overflow-hidden ${className}`}>
        {children}
      </div>
    </div>
  );
};
