import React from 'react';
import { cn } from '../../lib/shadcn';
import { formatAudioTime } from '../../hooks/useAudioPlayback';
import { AudioProgress } from './AudioProgress';

interface AudioPlayerControlsProps {
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  onTogglePlayPause: () => void;
  onSeek?: (time: number) => void;
  variant?: 'user' | 'assistant';
  className?: string;
}

export function AudioPlayerControls({
  isPlaying,
  currentTime,
  duration,
  onTogglePlayPause,
  onSeek,
  variant = 'assistant',
  className,
}: AudioPlayerControlsProps) {
  return (
    <div
      className={cn(
        'flex items-center gap-2',
        variant === 'user' && 'flex-row-reverse',
        className
      )}
    >
      <button
        type="button"
        onClick={onTogglePlayPause}
        className={cn(
          'shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors focus:outline-none focus:ring-2 focus:ring-offset-1',
          variant === 'user'
            ? 'bg-white/20 hover:bg-white/30 text-white'
            : 'bg-slate-200 hover:bg-slate-300 text-slate-700'
        )}
        aria-label={isPlaying ? 'Pause' : 'Play'}
      >
        {isPlaying ? (
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
            <rect x="6" y="4" width="4" height="16" />
            <rect x="14" y="4" width="4" height="16" />
          </svg>
        ) : (
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="currentColor"
            className={cn(variant === 'user' && 'ml-0.5')}
          >
            <path d="M8 5v14l11-7z" />
          </svg>
        )}
      </button>
      <div className={cn('flex flex-col gap-0.5 flex-1 min-w-0', variant === 'user' && 'items-end')}>
        <AudioProgress
          currentTime={currentTime}
          duration={duration}
          onSeek={onSeek}
          variant={variant}
        />
        <div
          className={cn(
            'flex gap-1.5 text-[10px] text-slate-500',
            variant === 'user' && 'flex-row-reverse text-white/80'
          )}
        >
          <span>{formatAudioTime(currentTime)}</span>
          <span>{formatAudioTime(duration)}</span>
        </div>
      </div>
    </div>
  );
}
