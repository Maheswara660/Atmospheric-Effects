/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Snowflake as SnowflakeIcon } from 'lucide-react';
import { Particle, EffectType } from '../types';

interface ParticleLayerProps {
  activeEffect: EffectType;
  triggerToken: string;
}

// Robust, elegant pastel palette for a formal aesthetic
const BALLOON_COLORS = [
  '#C38D9E', // Dusty Rose
  '#E8A87C', // Soft Terracotta / Gold
  '#41B3A3', // Muted Sage / Teal
  '#E27D60', // Soft Coral
  '#85DCB0', // Pastel Mint
  '#A8DADC', // Soft Powder Blue
  '#457B9D', // Clean Steel Blue
];

const SNOWFLAKE_COLORS = [
  '#E0F2FE', // sky-50
  '#BAE6FD', // sky-100
  '#7DD3FC', // sky-200
  '#FFFFFF', // Pure White
  '#F0FDF4', // Gentle minty white
];

function generateParticles(type: 'snowflake' | 'balloon', count: number): Particle[] {
  const particles: Particle[] = [];
  for (let i = 0; i < count; i++) {
    // Determine medium size
    // Medium size for snowflakes: 20px to 30px
    // Medium size for balloons: 32px to 42px
    const size = type === 'snowflake' 
      ? Math.floor(Math.random() * 10) + 18   // 18px to 28px
      : Math.floor(Math.random() * 12) + 32;  // 32px to 44px

    const colors = type === 'snowflake' ? SNOWFLAKE_COLORS : BALLOON_COLORS;
    const color = colors[Math.floor(Math.random() * colors.length)];

    // Stagger delays extensively throughout the 5-second window
    // Most particles should start early, but some should keep appearing up to 3.5 seconds
    const delay = Math.random() * 3.8;

    // Speeds should be balanced and natural
    const duration = type === 'snowflake'
      ? Math.random() * 1.5 + 2.2 // 2.2s to 3.7s (speedy but elegant)
      : Math.random() * 2.0 + 2.5; // 2.5s to 4.5s (smooth float)

    particles.push({
      id: `${type}-${i}-${Math.random().toString(36).substr(2, 9)}`,
      type,
      x: Math.random() * 90 + 5, // Keep within 5% to 95% width to avoid scrollbars
      size,
      color,
      delay,
      duration,
      sway: Math.random() * 12 + 6, // 6vw to 18vw drift
      rotate: Math.random() * 45 - 22.5, // -22.5 to +22.5 degrees tilt
      opacity: type === 'snowflake' 
        ? Math.random() * 0.3 + 0.6  // 0.6 to 0.9 opacity for snow
        : Math.random() * 0.2 + 0.75, // 0.75 to 0.95 opacity for balloons
    });
  }
  return particles;
}

export function ParticleLayer({ activeEffect, triggerToken }: ParticleLayerProps) {
  // Regenerate particles ONLY when the trigger token or effect changes
  const particles = useMemo(() => {
    if (!activeEffect) return [];
    
    // Spawn a rich amount of particles (55 items is optimal for a professional aesthetic)
    const count = activeEffect === 'snowflakes' ? 65 : 45;
    return generateParticles(
      activeEffect === 'snowflakes' ? 'snowflake' : 'balloon', 
      count
    );
  }, [activeEffect, triggerToken]);

  return (
    <AnimatePresence mode="wait">
      {activeEffect && (
        <motion.div
          key={`${activeEffect}-${triggerToken}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: 'easeInOut' } }}
          className="fixed inset-0 z-40 pointer-events-none overflow-hidden"
          id="particle-overlay-container"
        >
          {particles.map((particle) => {
            if (particle.type === 'snowflake') {
              return <SnowflakeItem key={particle.id} particle={particle} />;
            } else {
              return <BalloonItem key={particle.id} particle={particle} />;
            }
          })}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function SnowflakeItem({ particle }: { particle: Particle; key?: string }) {
  return (
    <motion.div
      initial={{ 
        y: '-10vh', 
        x: `${particle.x}vw`, 
        opacity: 0,
        rotate: particle.rotate 
      }}
      animate={{ 
        y: '105vh', 
        opacity: [0, particle.opacity, particle.opacity, 0],
        x: [
          `${particle.x}vw`,
          `${particle.x + particle.sway}vw`,
          `${particle.x - particle.sway}vw`,
          `${particle.x + particle.sway / 2}vw`
        ],
        rotate: [particle.rotate, particle.rotate + 180, particle.rotate + 360]
      }}
      transition={{ 
        duration: particle.duration, 
        delay: particle.delay,
        ease: 'linear'
      }}
      className="absolute pointer-events-none"
      style={{
        width: particle.size,
        height: particle.size,
      }}
      id={`snowflake-${particle.id}`}
    >
      <SnowflakeIcon 
        size={particle.size} 
        color={particle.color}
        strokeWidth={1.5}
        className="w-full h-full drop-shadow-[0_2px_4px_rgba(255,255,255,0.15)]"
      />
    </motion.div>
  );
}

function BalloonItem({ particle }: { particle: Particle; key?: string }) {
  // Aspect ratio for the balloon drawing is 30x50, which is standard
  const height = particle.size * 1.5;

  return (
    <motion.div
      initial={{ 
        y: '105vh', 
        x: `${particle.x}vw`, 
        opacity: 0,
        rotate: particle.rotate 
      }}
      animate={{ 
        y: '-15vh', 
        opacity: [0, particle.opacity, particle.opacity, 0],
        x: [
          `${particle.x}vw`,
          `${particle.x + particle.sway / 1.5}vw`,
          `${particle.x - particle.sway / 1.5}vw`,
          `${particle.x + particle.sway / 3}vw`
        ],
        rotate: [particle.rotate, particle.rotate + 8, particle.rotate - 8, particle.rotate]
      }}
      transition={{ 
        duration: particle.duration, 
        delay: particle.delay,
        ease: 'easeOut'
      }}
      className="absolute pointer-events-none"
      style={{
        width: particle.size,
        height: height,
        color: particle.color,
      }}
      id={`balloon-${particle.id}`}
    >
      {/* Premium custom SVG representation of a realistic balloon with string */}
      <svg 
        viewBox="0 0 30 50" 
        fill="currentColor" 
        className="w-full h-full drop-shadow-[0_4px_10px_rgba(0,0,0,0.18)]"
      >
        <defs>
          {/* Subtle 3D gradient representing formal matte lighting */}
          <radialGradient id={`balloon-grad-${particle.id}`} cx="35%" cy="30%" r="65%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity={0.35} />
            <stop offset="40%" stopColor="currentColor" stopOpacity={0.95} />
            <stop offset="100%" stopColor="#000000" stopOpacity={0.25} />
          </radialGradient>
        </defs>
        
        {/* Main balloon body with lighting effect */}
        <ellipse cx="15" cy="18" rx="11" ry="14" fill={`url(#balloon-grad-${particle.id})`} />
        {/* Flat backup fallback color block underneath for perfect rendering support */}
        <ellipse cx="15" cy="18" rx="11" ry="14" className="opacity-10 pointer-events-none" />
        
        {/* Classic balloon tie/knot */}
        <polygon points="15,31 12,34 18,34" />
        
        {/* Detailed curved string */}
        <path 
          d="M15,34 C13,40 18,43 14,50" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="1.2" 
          className="opacity-60"
        />
      </svg>
    </motion.div>
  );
}
