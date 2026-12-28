'use client';

import { type ReactNode, useState } from 'react';

import { cx } from '@/components/ink/cx';
import { CalendarIcon, ChevronRightIcon, PlusIcon, TrashIcon, UploadIcon } from '@/components/ink/icons';
import { InkButton } from '@/components/ink/ink-button';
import { INTL_LOCALE } from '@/lib/i18n';
import type { ManuscriptEntry } from '@/lib/session/studio/models';
import { STUDIO_COPY } from '@/lib/session/studio/studio-copy';

import { ImportSheet } from './portability';
import { entryTitle, entryWords, resumeEntry, useStudio } from './studio-context';
import { TrashSheet } from './trash-sheet';

// The work on a phone: one obvious thing to do («Seguir escribiendo»), the
// chapters as a plain index and, last, what is rarely needed. It replaces the
// manuscript drawer: on a phone the index is a place, not a side panel.

export function WorkHome() {
  const studio = useStudio();
  const { overview, locale, limits } = studio;
  const copy = STUDIO_COPY[locale];
  const m = copy.manuscript;
  const c = copy.compact;
  const [creating, setCreating] = useState(false);
  const [trashOpen, setTrashOpen] = useState(false);
  const [importOpen, setImportOpen] = useState(false);
  const fmt = (n: number) => n.toLocaleString(INTL_LOCALE[locale]);
  const labels = { chapter: m.chapterLabel, untitled: m.untitledDraft };

  const { manuscript } = overview;
  const resume = resumeEntry(overview);
  const words = manuscript.reduce((sum, entry) => sum + entryWords(entry), 0);
  const published = manuscript.filter((entry) => entry.published).length;
  const atLimit = manuscript.filter((entry) => !entry.chapterId).length >= limits.maxDrafts;
  const label = (entry: ManuscriptEntry) => (entry.chapterId ? m.chapterLabel(entry.orderIndex) : m.newDraftLabel);

  async function create() {
    if (creating) return;
    setCreating(true);
    await studio.createChapter();
    setCreating(false);
  }

  /** One quiet line per chapter: what readers see, or how far along it is. */
  const stateOf = (entry: ManuscriptEntry): { text: string; className: string } => {
    if (entry.publishedChanged) return { text: m.changedElsewhere, className: 'text-warning' };
    if (entry.published) {
      return entry.draft?.pendingChanges
        ? { text: m.publishedPending, className: 'text-warning' }
        : { text: m.published, className: 'text-success' };
    }
    return { text: entry.draft ? copy.status[entry.draft.status] : m.unpublished, className: 'text-secondary' };
  };

  return (
    <div className="flex flex-col gap-7">
      {resume ? (
        <button
          type="button"
          onClick={() => void studio.openEntry(resume, { atEnd: true })}
          className="ink-focus ink-press flex w-full items-center gap-3 rounded-card border-brand border-outline bg-yellow px-4 py-4 text-left text-on-accent ink-shadow-button"
        >
          <span className="flex min-w-0 flex-1 flex-col gap-0.5">
            <span className="type-button-sm">{c.resume}</span>
            <span className="line-clamp-2 font-literary text-[21px] leading-[1.2] font-semibold break-words">{entryTitle(resume, labels)}</span>
          </span>
          <ArrowBadge />
        </button>
      ) : null}

      {manuscript.length === 0 ? (
        <EmptyManuscript />
      ) : (
        <section aria-labelledby="studio-chapters" className="flex flex-col gap-1">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <h2 id="studio-chapters" className="type-title-section text-primary">
                {copy.publish.chaptersTitle}
              </h2>
              <p className="type-caption tabular-nums text-secondary">
                {c.published(published, fmt(published), fmt(manuscript.length))}
              </p>
            </div>
            <button
              type="button"
              onClick={() => void create()}
              disabled={creating || atLimit}
              aria-busy={creating || undefined}
              className={cx(
                'ink-focus inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-pill border-brand px-4 type-button-sm',
                creating || atLimit ? 'border-default bg-sunken text-disabled' : 'border-outline bg-surface text-primary ink-dim',
              )}
            >
              <PlusIcon size={16} />
              {creating ? m.creating : m.newChapter}
            </button>
          </div>
          {atLimit ? <p className="type-caption text-secondary">{m.limitReached(fmt(limits.maxDrafts))}</p> : null}
          <ol className="m-0 flex list-none flex-col p-0">
            {manuscript.map((entry) => {
              const state = stateOf(entry);
              const count = entryWords(entry);
              return (
                <li key={entry.id} className="border-b border-divider last:border-b-0">
                  <button
                    type="button"
                    onClick={() => void studio.openEntry(entry)}
                    className="ink-focus flex min-h-[72px] w-full items-center gap-3 rounded-control py-3 text-left active:bg-sunken"
                  >
                    <span className="flex min-w-0 flex-1 flex-col gap-1">
                      <span className="type-label text-[11px] text-tertiary">{label(entry)}</span>
                      <span className="line-clamp-2 font-literary text-[20px] leading-[1.2] font-semibold break-words text-primary">
                        {entryTitle(entry, labels)}
                      </span>
                      <span className="flex flex-wrap items-center gap-x-1.5 type-caption">
                        <span className={cx('font-bold', state.className)}>{state.text}</span>
                        <span aria-hidden="true" className="text-tertiary">
                          ·
                        </span>
                        <span className="tabular-nums text-secondary">{m.words(count, fmt(count))}</span>
                      </span>
                    </span>
                    <ChevronRightIcon size={20} className="shrink-0 text-tertiary" />
                  </button>
                </li>
              );
            })}
          </ol>
        </section>
      )}

      <div className="flex flex-col overflow-hidden rounded-card border-quiet border-divider bg-surface">
        <HomeRow icon={<CalendarIcon size={20} />} label={c.progress} value={m.words(words, fmt(words))} onClick={() => void studio.goTo('progress')} />
        <HomeRow icon={<UploadIcon size={20} />} label={m.import} onClick={() => setImportOpen(true)} />
        <HomeRow icon={<TrashIcon size={20} />} label={m.trash} onClick={() => setTrashOpen(true)} />
      </div>
      <p className="type-caption text-tertiary">{copy.shell.privateNote}</p>

      <TrashSheet open={trashOpen} onClose={() => setTrashOpen(false)} />
      <ImportSheet open={importOpen} onClose={() => setImportOpen(false)} />
    </div>
  );
}

/** A work without chapters: the first line, or a plan for it. */
export function EmptyManuscript() {
  const studio = useStudio();
  const copy = STUDIO_COPY[studio.locale].manuscript;
  return (
    <section className="flex flex-col items-start gap-3">
      <h2 className="font-literary text-[28px] leading-[1.15] font-bold text-primary">{copy.emptyTitle}</h2>
      <p className="type-literary-body text-reader-muted italic">{copy.empty}</p>
      <div className="mt-2 flex flex-wrap items-center gap-3">
        <InkButton fullWidth={false} onClick={() => void studio.createChapter()}>
          {copy.emptyAction}
        </InkButton>
        <InkButton variant="ghost" fullWidth={false} onClick={() => void studio.goTo('plan')}>
          {copy.emptyPlan}
        </InkButton>
      </div>
    </section>
  );
}

function ArrowBadge() {
  return (
    <span aria-hidden="true" className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border-brand border-outline bg-surface text-primary">
      <ChevronRightIcon size={20} />
    </span>
  );
}

function HomeRow({ icon, label, value, onClick }: { icon: ReactNode; label: string; value?: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="ink-focus flex min-h-[52px] w-full items-center gap-3 border-t border-divider px-4 text-left text-primary first:border-t-0 active:bg-sunken"
    >
      <span aria-hidden="true" className="text-secondary">
        {icon}
      </span>
      <span className="min-w-0 flex-1 type-body-strong text-[15px]">{label}</span>
      {value ? <span className="shrink-0 type-caption tabular-nums text-secondary">{value}</span> : null}
      <ChevronRightIcon size={16} className="shrink-0 text-tertiary" />
    </button>
  );
}
