import React, { useEffect, useState } from 'react';
import { useAudioPlayback } from '../../hooks/useAudioPlayback';
import { AudioPlayerControls } from '../audio-message/AudioPlayerControls';
import { Button } from '../../../components/ui/button';
import { cn } from '../../lib/shadcn';

interface RecordedAudioPreviewProps {
  blob: Blob;
  onDiscard: () => void;
  onSend: () => void;
  sendDisabled?: boolean;
  className?: string;
}

export function RecordedAudioPreview({
  blob,
  onDiscard,
  onSend,
  sendDisabled,
  className,
}: RecordedAudioPreviewProps) {
  const [url, setUrl] = useState<string | null>(null);

  useEffect(() => {
    const u = URL.createObjectURL(blob);
    setUrl(u);
    return () => URL.revokeObjectURL(u);
  }, [blob]);

  const { isPlaying, currentTime, duration, ready, toggle, seek } = useAudioPlayback({
    src: url,
  });

  return (
    <div
      className={cn(
        'flex items-center gap-3 p-3 border-t border-slate-200 bg-slate-50 rounded-b-2xl',
        className
      )}
    >
      <div className="flex-1 min-w-0 flex items-center gap-2">
        {url && ready ? (
          <AudioPlayerControls
            isPlaying={isPlaying}
            currentTime={currentTime}
            duration={duration}
            onTogglePlayPause={toggle}
            onSeek={seek}
            variant="assistant"
          />
        ) : (
          <span className="text-sm text-slate-600">Recording ready</span>
        )}
      </div>
      <div className="flex items-center gap-1 shrink-0">
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={onDiscard}
          className="text-slate-600 hover:text-red-600"
          aria-label="Discard recording"
        >
          Discard
        </Button>
        <Button
          type="button"
          size="sm"
          onClick={onSend}
          disabled={sendDisabled}
          aria-label="Send recording"
        >
          Send
        </Button>
      </div>
    </div>
  );
}
