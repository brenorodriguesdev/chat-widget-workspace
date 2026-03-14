import React from 'react';
import { Button } from '../../../components/ui/button';
import { cn } from '../../lib/shadcn';

interface SendButtonProps {
  onClick: () => void;
  disabled?: boolean;
  sending?: boolean;
  className?: string;
}

export function SendButton({
  onClick,
  disabled,
  sending,
  className,
}: SendButtonProps) {
  return (
    <Button
      type="button"
      size="icon"
      onClick={onClick}
      disabled={disabled || sending}
      className={cn('shrink-0', className)}
      aria-label="Send message"
    >
      {sending ? (
        <span className="text-sm">…</span>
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
          <path d="m22 2-7 20-4-9-9-4Z" />
          <path d="M22 2 11 13" />
        </svg>
      )}
    </Button>
  );
}
