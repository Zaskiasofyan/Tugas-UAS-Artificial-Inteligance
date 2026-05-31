'use client';

import { cn } from '@/lib/utils';

interface ProgressBarProps {
  value: number;
  max?: number;
  label?: string;
  showLabel?: boolean;
  variant?: 'success' | 'warning' | 'danger' | 'primary';
}

const ProgressBar: React.FC<ProgressBarProps> = ({
  value,
  max = 100,
  label,
  showLabel = true,
  variant = 'primary',
}) => {
  const percentage = (value / max) * 100;

  const variants = {
    success: 'bg-success',
    warning: 'bg-warning',
    danger: 'bg-danger',
    primary: 'bg-gradient-to-r from-primary to-secondary',
  };

  return (
    <div className="w-full">
      {(label || showLabel) && (
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-gray-300">{label}</span>
          <span className="text-sm font-semibold text-primary">{Math.round(percentage)}%</span>
        </div>
      )}
      <div className="w-full bg-dark-card rounded-full h-2 overflow-hidden border border-dark-border">
        <div
          className={cn('h-full rounded-full transition-all duration-500', variants[variant])}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};

export default ProgressBar;
