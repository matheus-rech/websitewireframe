import React from 'react';
import { cn } from '../../lib/utils';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'error' | 'info' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function Badge({ children, variant = 'default', size = 'md', className }: BadgeProps) {
  const baseStyles = 'inline-flex items-center font-medium rounded-full transition-all duration-300 hover:scale-110 hover:shadow-md cursor-default';

  const variants = {
    default: 'bg-gray-100 text-gray-800 hover:bg-gray-200',
    success: 'bg-green-100 text-green-800 hover:bg-green-200',
    warning: 'bg-yellow-100 text-yellow-800 hover:bg-yellow-200',
    error: 'bg-red-100 text-red-800 hover:bg-red-200',
    info: 'bg-blue-100 text-blue-800 hover:bg-blue-200',
    outline: 'border border-gray-300 text-gray-700 bg-transparent hover:bg-gray-50 hover:border-gray-400'
  };

  const sizes = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-3 py-1 text-sm',
    lg: 'px-4 py-1.5 text-base'
  };

  return (
    <span className={cn(baseStyles, variants[variant], sizes[size], className)}>
      {children}
    </span>
  );
}

interface StatusBadgeProps {
  status: 'available' | 'busy' | 'offline' | 'emergency';
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const statusConfig = {
    available: { text: 'Available', variant: 'success' as const },
    busy: { text: 'Busy', variant: 'warning' as const },
    offline: { text: 'Offline', variant: 'default' as const },
    emergency: { text: 'Emergency Only', variant: 'error' as const }
  };

  const config = statusConfig[status];

  return (
    <Badge variant={config.variant} size="sm" className={className}>
      <span className="w-2 h-2 rounded-full bg-current mr-1.5 animate-pulse" />
      {config.text}
    </Badge>
  );
}