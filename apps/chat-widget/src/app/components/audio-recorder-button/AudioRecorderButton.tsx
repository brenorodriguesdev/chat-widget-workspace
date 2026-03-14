import React from 'react';
import { Button } from '../../../components/ui/button';
import { cn } from '../../lib/shadcn';

interface AudioRecorderButtonProps {
  isRecording: boolean;
  onStart: () => void;
  onStop: () => void;
  disabled?: boolean;
  className?: string;
}

export function AudioRecorderButton({
  isRecording,
  onStart,
  onStop,
  disabled,
  className,
}: AudioRecorderButtonProps) {
  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      disabled={disabled}
      onClick={isRecording ? onStop : onStart}
      className={cn(
        'shrink-0',
        isRecording && 'bg-red-100 text-red-600 hover:bg-red-200',
        className
      )}
      aria-label={isRecording ? 'Stop recording' : 'Record audio'}
    >
      {isRecording ? (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <rect x="6" y="6" width="12" height="12" rx="2" />
        </svg>
      ) : (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
          <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
          <line x1="12" x2="12" y1="19" y2="22" />
        </svg>
      )}
    </Button>
  );
}
