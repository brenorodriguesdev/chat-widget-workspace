import React, { useEffect, useState } from 'react';
import type { Message } from '../../types/message';
import { useAudioPlayback } from '../../hooks/useAudioPlayback';
import { AudioPlayerControls } from './AudioPlayerControls';
import { cn } from '../../lib/shadcn';

interface AudioMessageProps {
  message: Message;
  className?: string;
}

export function AudioMessage({ message, className }: AudioMessageProps) {
  const audio = message.audio;
  const [objectUrl, setObjectUrl] = useState<string | null>(null);
  const src = audio?.url ?? objectUrl;

  useEffect(() => {
    return () => {
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [objectUrl]);

  const {
    isPlaying,
    currentTime,
    duration,
    ready,
    toggle,
    seek,
  } = useAudioPlayback({ src: src ?? null });

  if (!audio) return null;

  const isUser = message.role === 'user';

  return (
    <div
      className={cn(
        'flex max-w-[85%]',
        isUser ? 'justify-end' : 'justify-start',
        className
      )}
    >
      <div
        className={cn(
          'rounded-2xl px-3 py-2.5 min-w-[180px]',
          isUser
            ? 'rounded-tr-sm bg-blue-600 text-white'
            : 'rounded-tl-sm bg-slate-100 text-slate-800'
        )}
      >
        {src && ready ? (
          <AudioPlayerControls
            isPlaying={isPlaying}
            currentTime={currentTime}
            duration={duration}
            onTogglePlayPause={toggle}
            onSeek={seek}
            variant={isUser ? 'user' : 'assistant'}
          />
        ) : (
          <div
            className={cn(
              'flex items-center gap-2',
              isUser && 'flex-row-reverse'
            )}
          >
            <span className="text-xs opacity-90">Voice message</span>
            {audio.durationSeconds != null && (
              <span
                className={cn(
                  'text-[10px] opacity-70',
                  isUser ? 'text-white/80' : 'text-slate-500'
                )}
              >
                {Math.floor(audio.durationSeconds / 60)}:
                {String(Math.floor(audio.durationSeconds % 60)).padStart(2, '0')}
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
