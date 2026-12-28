'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';

import { cx } from '@/components/ink/cx';
import { ArrowUpRightIcon, BoardIcon, BookOpenIcon, ChevronLeftIcon, PencilIcon, UsersIcon } from '@/components/ink/icons';
import { Kicker } from '@/components/ink/kicker';
import type { StudioWork } from '@/lib/session/studio/models';
import { STUDIO_COPY } from '@/lib/session/studio/studio-copy';

import { useSessionLocale } from '../session-root';
import { myWorksHref } from '../works-parts';
import { type StudioArea, useStudio } from './studio-context';

// The frame of a work on a phone: a short header and the sections as a tab
// bar, always in sight (as five tabs in a row, «Publicar» fell off the edge).
// Progress is a glance, not a place to work: it opens from the chapters.

const TABS: readonly { area: StudioArea; icon: ReactNode }[] = [
  { area: 'write', icon: <PencilIcon size={20} /> },
  { area: 'plan', icon: <BoardIcon size={20} /> },
  { area: 'universe', icon: <UsersIcon size={20} /> },
  { area: 'publish', icon: <BookOpenIcon size={20} /> },
];

export function CompactHeader({
  work,
  area,
  status,
  onEditTitle,
}: {
  work: StudioWork;
  area: StudioArea;
  status: string;
  onEditTitle: () => void;
}) {
  const { locale } = useSessionLocale();
  const studio = useStudio();
  const copy = STUDIO_COPY[locale];
  const hasTitle = work.title.trim() !== '';
  const title = hasTitle ? work.title : copy.shell.addTitle;
  const lastWord = title.trimEnd().lastIndexOf(' ') + 1;

  // Inside a section the work is the way back, on one line.
  if (area !== 'write') {
    return (
      <header className="studio-chrome pt-1 pb-3">
        <button
          type="button"
          onClick={() => void studio.goTo('write', null)}
          aria-label={`${copy.compact.toWork}: ${title}`}
          className="ink-focus ink-dim -ml-2 inline-flex min-h-11 max-w-full items-center gap-1 rounded-control pr-2 pl-1 text-left text-secondary"
        >
          <ChevronLeftIcon size={20} className="shrink-0" />
          <span className="truncate font-literary text-[16px] font-semibold">{title}</span>
        </button>
      </header>
    );
  }

  return (
    <header className="studio-chrome flex flex-col gap-2 pt-1 pb-5">
      <div className="flex items-center justify-between gap-3">
        <Link
          href={myWorksHref()}
          className="ink-focus ink-dim -ml-2 inline-flex min-h-11 items-center gap-1 rounded-control pr-2 pl-1 type-button-sm text-secondary no-underline"
        >
          <ChevronLeftIcon size={20} />
          {copy.shell.breadcrumbWorks}
        </Link>
        {work.isGalleryEligible ? (
          <Link
            href={`/work/${encodeURIComponent(work.id)}`}
            className="ink-focus ink-dim -mr-2 inline-flex min-h-11 items-center gap-1 rounded-control px-2 type-button-sm text-blue no-underline"
          >
            {copy.shell.viewWork}
            <ArrowUpRightIcon size={16} />
          </Link>
        ) : null}
      </div>
      <Kicker as="span" className={work.isGalleryEligible ? 'text-success' : undefined}>
        {status}
      </Kicker>
      <h1 className="m-0 min-w-0">
        <button
          type="button"
          onClick={onEditTitle}
          aria-label={hasTitle ? `${copy.shell.editTitle}: ${work.title}` : copy.shell.addTitle}
          className="ink-focus -mx-1 inline-flex max-w-full items-start gap-1.5 rounded-control px-1 text-left"
        >
          <span
            className={cx(
              'min-w-0 font-literary text-[30px] leading-[1.12] font-bold break-words',
              hasTitle ? 'text-primary' : 'text-placeholder italic',
            )}
          >
            {title.slice(0, lastWord)}
            {/* The pencil stays with the last word, wherever the title breaks. */}
            <span className="inline-block max-w-full">
              {title.slice(lastWord)}
              <PencilIcon size={16} aria-hidden="true" className="ml-2.5 inline align-baseline text-tertiary" />
            </span>
          </span>
        </button>
      </h1>
    </header>
  );
}

export function CompactTabBar({ area, onArea }: { area: StudioArea; onArea: (area: StudioArea) => void }) {
  const { locale } = useSessionLocale();
  const copy = STUDIO_COPY[locale].areas;
  return (
    <nav
      aria-label={copy.label}
      className="studio-chrome fixed inset-x-0 bottom-0 z-30 border-t border-divider bg-page pb-[env(safe-area-inset-bottom)]"
    >
      <ul className="m-0 mx-auto grid max-w-[520px] list-none grid-cols-4 p-0 px-2">
        {TABS.map((tab) => {
          const current = tab.area === area;
          return (
            <li key={tab.area} className="min-w-0">
              <button
                type="button"
                aria-current={current ? 'page' : undefined}
                onClick={() => {
                  // The current tab goes back to the top, as every tab bar does.
                  if (current) window.scrollTo({ top: 0, behavior: 'smooth' });
                  else onArea(tab.area);
                }}
                className={cx(
                  'ink-focus flex min-h-[60px] w-full flex-col items-center justify-center gap-1 rounded-control text-[12px] leading-none font-extrabold',
                  current ? 'text-primary' : 'text-secondary',
                )}
              >
                <span
                  aria-hidden="true"
                  className={cx('inline-flex h-7 w-12 items-center justify-center rounded-full', current && 'bg-yellow text-on-accent')}
                >
                  {tab.icon}
                </span>
                <span className="max-w-full truncate">{copy[tab.area]}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
