import React from 'react';
import { cn } from '../../lib/shadcn';

/** Static bar count for waveform-like visualization (real waveform data can be added later). */
const BAR_COUNT = 20;

interface AudioProgressProps {
  currentTime: number;
  duration: number;
  onSeek?: (time: number) => void;
  className?: string;
  variant?: 'user' | 'assistant';
}

export function AudioProgress({
  currentTime,
  duration,
  onSeek,
  className,
  variant = 'assistant',
}: AudioProgressProps) {
  const progress = duration > 0 ? currentTime / duration : 0;

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!onSeek || duration <= 0) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const pct = Math.max(0, Math.min(1, x / rect.width));
    onSeek(pct * duration);
  };

  return (
    <div
      className={cn('relative flex gap-0.5 items-end h-4 w-full max-w-[140px]', className)}
      role="progressbar"
      aria-valuenow={currentTime}
      aria-valuemin={0}
      aria-valuemax={duration}
    >
      {Array.from({ length: BAR_COUNT }, (_, i) => {
        const barProgress = (i + 1) / BAR_COUNT;
        const filled = barProgress <= progress;
        const height = 35 + Math.sin(i * 0.7) * 35;
        return (
          <div
            key={i}
            className={cn(
              'w-0.5 rounded-full transition-colors flex-shrink-0',
              variant === 'user'
                ? filled
                  ? 'bg-white/90'
                  : 'bg-white/30'
                : filled
                  ? 'bg-slate-500'
                  : 'bg-slate-300'
            )}
            style={{ height: `${height}%` }}
          />
        );
      })}
      {onSeek && duration > 0 && (
        <div
          className="absolute inset-0 cursor-pointer"
          onClick={handleClick}
          aria-hidden
        />
      )}
    </div>
  );
}
