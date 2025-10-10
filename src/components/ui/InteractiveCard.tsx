import React, { useState } from 'react';
import { cn } from '../../lib/utils';

interface InteractiveCardProps {
  className?: string;
  children: React.ReactNode;
  variant?: 'default' | 'elevated' | 'bordered';
  padding?: 'none' | 'sm' | 'md' | 'lg';
  hoverEffect?: 'lift' | 'glow' | 'tilt' | 'scale';
}

export function InteractiveCard({
  className,
  children,
  variant = 'elevated',
  padding = 'md',
  hoverEffect = 'lift'
}: InteractiveCardProps) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (hoverEffect !== 'tilt') return;

    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) / rect.width;
    const y = (e.clientY - rect.top - rect.height / 2) / rect.height;
    setMousePosition({ x, y });
  };

  const variants = {
    default: 'bg-white shadow-sm',
    elevated: 'bg-white shadow-lg',
    bordered: 'bg-white border border-gray-200'
  };

  const paddings = {
    none: '',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8'
  };

  const hoverEffects = {
    lift: 'hover:shadow-2xl hover:-translate-y-3 hover:scale-[1.02]',
    glow: 'hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-1',
    tilt: '',
    scale: 'hover:scale-105 hover:shadow-2xl'
  };

  const tiltStyle = hoverEffect === 'tilt' && isHovered ? {
    transform: `perspective(1000px) rotateX(${mousePosition.y * -10}deg) rotateY(${mousePosition.x * 10}deg) scale3d(1.05, 1.05, 1.05)`,
  } : {};

  return (
    <div
      className={cn(
        'group rounded-xl cursor-pointer overflow-hidden transition-all duration-500 ease-out',
        variants[variant],
        paddings[padding],
        hoverEffect !== 'tilt' && hoverEffects[hoverEffect],
        className
      )}
      style={tiltStyle}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setMousePosition({ x: 0, y: 0 });
      }}
    >
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
        <div className="absolute -inset-px bg-gradient-to-r from-primary via-secondary to-accent opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-700"></div>

        <div className="relative transform transition-transform duration-300 group-hover:translate-z-10">
          {children}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-secondary to-accent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
    </div>
  );
}

interface AnimatedIconWrapperProps {
  children: React.ReactNode;
  className?: string;
  color?: 'primary' | 'secondary' | 'accent' | 'success' | 'warning';
}

export function AnimatedIconWrapper({ children, className, color = 'primary' }: AnimatedIconWrapperProps) {
  const colors = {
    primary: 'bg-blue-100 text-primary group-hover:bg-primary group-hover:text-white',
    secondary: 'bg-green-100 text-secondary group-hover:bg-secondary group-hover:text-white',
    accent: 'bg-orange-100 text-accent group-hover:bg-accent group-hover:text-white',
    success: 'bg-green-100 text-green-600 group-hover:bg-green-600 group-hover:text-white',
    warning: 'bg-yellow-100 text-yellow-600 group-hover:bg-yellow-600 group-hover:text-white'
  };

  return (
    <div className={cn(
      'w-14 h-14 rounded-xl flex items-center justify-center transition-all duration-500 transform group-hover:scale-110 group-hover:rotate-6 shadow-sm group-hover:shadow-lg',
      colors[color],
      className
    )}>
      <div className="transform transition-transform duration-300 group-hover:scale-125">
        {children}
      </div>
    </div>
  );
}

export function GlowingBorder({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn('relative', className)}>
      <div className="absolute -inset-0.5 bg-gradient-to-r from-primary via-secondary to-accent rounded-lg opacity-0 group-hover:opacity-100 blur transition-opacity duration-500 animate-pulse"></div>
      <div className="relative">{children}</div>
    </div>
  );
}
