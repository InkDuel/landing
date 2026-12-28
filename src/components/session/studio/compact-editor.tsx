'use client';

import type { ReactNode, RefObject } from 'react';

import { cx } from '@/components/ink/cx';
import { ChevronLeftIcon, NoteIcon } from '@/components/ink/icons';

import type { SaveView } from './editor-parts';
import { SaveStatus, StudioMenu } from './editor-parts';
import { StudioIconButton } from './studio-ui';

// The bars of the page on a phone. Above: the way back, where I am, whether it
// is saved, and publishing. Below, on top of the keyboard: how much I have
// written and the three things needed while writing. Everything else is one
// tap away in the menu.

export function CompactEditorBar({
  label,
  backLabel,
  onBack,
  view,
  note,
  publishLabel,
  onPublish,
  menuLabel,
  menuItems,
}: {
  label: string;
  backLabel: string;
  onBack: () => void;
  view: SaveView;
  /** «Solo lectura», when another tab owns the draft. */
  note?: string;
  publishLabel: string;
  /** Absent when readers already have this very text. */
  onPublish?: () => void;
  menuLabel: string;
  menuItems: Parameters<typeof StudioMenu>[0]['items'];
}) {
  return (
    <div data-studio-bar="" className="relative z-20 flex min-h-[56px] shrink-0 items-center gap-1 border-b border-divider bg-page px-2">
      <StudioIconButton label={backLabel} onClick={onBack}>
        <ChevronLeftIcon size={24} />
      </StudioIconButton>
      <div className="flex min-w-0 flex-1 flex-col">
        <span className="truncate type-body-strong text-[14px] leading-[1.25] text-primary">{note ? `${label} · ${note}` : label}</span>
        <SaveStatus view={view} className="max-w-full overflow-hidden text-[12px]" />
      </div>
      {onPublish ? (
        <button
          type="button"
          onClick={onPublish}
          className="ink-focus ink-dim relative inline-flex min-h-9 shrink-0 items-center rounded-pill border-brand border-outline bg-yellow px-3.5 type-button-sm text-[14px] text-on-accent before:absolute before:-inset-y-1.5 before:inset-x-0"
        >
          {publishLabel}
        </button>
      ) : null}
      <StudioMenu label={menuLabel} items={menuItems} />
    </div>
  );
}

/** Types [text] at the caret as if from the keyboard: undo keeps working. */
export function insertAtCaret(textarea: HTMLTextAreaElement, text: string) {
  textarea.focus({ preventScroll: true });
  if (document.execCommand?.('insertText', false, text)) return;
  textarea.setRangeText(text, textarea.selectionStart, textarea.selectionEnd, 'end');
  textarea.dispatchEvent(new Event('input', { bubbles: true }));
}

export function CompactEditorFooter({
  textareaRef,
  counter,
  dashLabel,
  readOnly,
  notesLabel,
  notesOpen,
  onNotes,
  appearance,
}: {
  textareaRef: RefObject<HTMLTextAreaElement | null>;
  counter: ReactNode;
  dashLabel: string;
  readOnly: boolean;
  notesLabel: string;
  notesOpen: boolean;
  onNotes: () => void;
  appearance: ReactNode;
}) {
  return (
    <footer
      data-studio-bar=""
      className={cx(
        'relative z-10 flex min-h-[52px] shrink-0 items-center gap-0.5 border-t border-divider bg-page pr-1 pl-5',
        // The home indicator only needs room while the keyboard is closed.
        'pb-[env(safe-area-inset-bottom)]',
      )}
    >
      <div className="min-w-0 flex-1">{counter}</div>
      {!readOnly ? (
        <StudioIconButton
          label={dashLabel}
          // Keep the caret and the keyboard: the button must not take the focus.
          onPointerDown={(event) => event.preventDefault()}
          onMouseDown={(event) => event.preventDefault()}
          onClick={() => textareaRef.current && insertAtCaret(textareaRef.current, '—')}
        >
          <span aria-hidden="true" className="font-literary text-[20px] leading-none font-semibold">
            —
          </span>
        </StudioIconButton>
      ) : null}
      <StudioIconButton label={notesLabel} pressed={notesOpen} onClick={onNotes}>
        <NoteIcon size={20} />
      </StudioIconButton>
      {appearance}
    </footer>
  );
}
