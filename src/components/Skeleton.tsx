import React from 'react';
import { clsx } from 'clsx';

interface SkeletonProps {
  className?: string;
}

export const Skeleton: React.FC<SkeletonProps> = ({ className }) => {
  return (
    <div className={clsx("animate-pulse bg-slate-800/50 rounded-lg", className)} />
  );
};

export const CardSkeleton: React.FC = () => {
  return (
    <div className="glass-card p-6 h-32 flex flex-col justify-between">
      <Skeleton className="h-4 w-24" />
      <Skeleton className="h-8 w-32" />
      <Skeleton className="h-4 w-20" />
    </div>
  );
};

export const ChartSkeleton: React.FC = () => {
  return (
    <div className="glass-card p-6 h-[400px] space-y-4">
      <Skeleton className="h-6 w-32" />
      <Skeleton className="h-full w-full" />
    </div>
  );
};
