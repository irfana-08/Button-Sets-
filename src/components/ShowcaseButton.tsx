import React from 'react';
import {
  ArrowUpRight,
  Bookmark,
  Check,
  Trash2,
  FolderOpen,
} from 'lucide-react';
import type { ButtonStateId, ButtonVariantId } from '../data/buttonSystem';

interface ShowcaseButtonProps {
  variant: ButtonVariantId;
  label: string;
  forcedState?: ButtonStateId;
  showIcon?: boolean;
  onClick?: () => void;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
  onMouseDown?: () => void;
  onMouseUp?: () => void;
  ariaLabel?: string;
}

function VariantIcon({ variant }: { variant: ButtonVariantId }) {
  switch (variant) {
    case 'primary':
      return <ArrowUpRight className="h-3.5 w-3.5 stroke-[2.25]" aria-hidden="true" />;
    case 'secondary':
      return <Bookmark className="h-3.5 w-3.5 stroke-[2.15]" aria-hidden="true" />;
    case 'success':
      return <Check className="h-3.5 w-3.5 stroke-[2.4]" aria-hidden="true" />;
    case 'danger':
      return <Trash2 className="h-3.5 w-3.5 stroke-[2.15]" aria-hidden="true" />;
    case 'outline':
      return <FolderOpen className="h-3.5 w-3.5 stroke-[2.15]" aria-hidden="true" />;
  }
}

export function ShowcaseButton({
  variant,
  label,
  forcedState,
  showIcon = true,
  onClick,
  onMouseEnter,
  onMouseLeave,
  onMouseDown,
  onMouseUp,
  ariaLabel,
}: ShowcaseButtonProps) {
  const variantClass = `me-btn-${variant}`;
  const stateClass =
    forcedState === 'hover'
      ? 'me-state-hover'
      : forcedState === 'pressed'
        ? 'me-state-pressed'
        : '';

  return (
    <button
      type="button"
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onMouseDown={onMouseDown}
      onMouseUp={onMouseUp}
      aria-label={ariaLabel}
      className={`me-btn ${variantClass} ${stateClass}`.trim()}
    >
      {showIcon && (
        <span className="me-btn-icon-well">
          <VariantIcon variant={variant} />
        </span>
      )}
      <span>{label}</span>
    </button>
  );
}
