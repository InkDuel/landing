import React from 'react';
import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { DEFAULT_LIMITS, type DraftSummary, type ManuscriptEntry, type StudioOverview } from '@/lib/session/studio/models';
import { STUDIO_COPY } from '@/lib/session/studio/studio-copy';

import { COMPACT_QUERY, useScrollLock } from './compact';
import { insertAtCaret } from './compact-editor';
import { StudioShell } from './studio-shell';

// Studio on a phone: the work is the first screen, a chapter takes the whole
// screen and no section is ever out of sight. The desktop keeps its own
// composition. The editor itself is replaced: here only the frame matters.

const nav = { search: '', push: vi.fn(), replace: vi.fn(), back: vi.fn() };
vi.mock('next/navigation', () => ({
  useRouter: () => nav,
  useSearchParams: () => new URLSearchParams(nav.search),
}));
vi.mock('../session-root', () => ({ useSessionLocale: () => ({ locale: 'es' }) }));
vi.mock('./studio-editor', () => ({
  StudioEditor: ({ entry, onOpenManuscript }: { entry: ManuscriptEntry; onOpenManuscript: () => void }) => (
    <article data-testid="page">
      {entry.id}
      <button type="button" onClick={onOpenManuscript}>
        volver
      </button>
    </article>
  ),
}));

vi.mock('./plan-area', () => ({ PlanArea: () => null }));

const copy = STUDIO_COPY.es;

const draft = (id: string, extra: Partial<DraftSummary> = {}) =>
  ({ id, title: id, status: 'idea', wordCount: 40, charCount: 200, pendingChanges: false, deleted: false, ...extra }) as DraftSummary;

const entry = (id: string, extra: Partial<ManuscriptEntry> = {}): ManuscriptEntry => ({
  id,
  chapterId: null,
  orderIndex: 0,
  published: false,
  chapterTitle: '',
  chapterRevision: null,
  chapterWordCount: 0,
  chapterCharCount: 0,
  seededFromDuel: false,
  draft: draft(id),
  publishedChanged: false,
  ...extra,
});

const overview = (): StudioOverview =>
  ({
    work: {
      id: 'w1',
      title: 'La casa de las mareas',
      language: 'es',
      published: false,
      isGalleryEligible: false,
      moderationState: 'active',
      chapterCount: 1,
      publishedChapterCount: 1,
      nextChapterOrder: 2,
      originType: 'original',
    },
    limits: DEFAULT_LIMITS,
    manuscript: [
      entry('Diecinueve', { chapterId: 'c1', orderIndex: 1, published: true, chapterTitle: 'Diecinueve', draft: draft('Diecinueve', { pendingChanges: true }) }),
      entry('Destellos'),
    ],
    settings: {
      workGoalWords: 0,
      dailyGoalWords: 0,
      sessionGoalWords: 0,
      streakEnabled: false,
      timezone: 'Europe/Madrid',
      onboardingDismissed: true,
      lastDraftId: 'Destellos',
      revision: 1,
    },
  }) as StudioOverview;

function screenIs(phone: boolean) {
  vi.stubGlobal('matchMedia', (query: string) => ({
    matches: phone ? query === COMPACT_QUERY : query.startsWith('(min-width'),
    media: query,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }));
}

const mount = (search = '') => {
  nav.search = search;
  return render(<StudioShell initial={overview()} uid="u1" />);
};
const tabBar = () => screen.queryByRole('navigation', { name: copy.areas.label });

describe('Studio on a phone', () => {
  beforeEach(() => {
    screenIs(true);
    window.scrollTo = vi.fn() as typeof window.scrollTo;
  });
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
    vi.clearAllMocks();
    delete document.documentElement.dataset.studioLock;
  });

  it('opens on the work, not on a chapter, and offers to go on with the last one', async () => {
    mount();
    expect(screen.queryByTestId('page')).toBeNull();
    expect(nav.replace).not.toHaveBeenCalled();
    const resume = screen.getByText(copy.compact.resume).closest('button') as HTMLElement;
    expect(resume.textContent).toContain('Destellos');
    fireEvent.click(resume);
    await waitFor(() => expect(nav.push).toHaveBeenCalledWith(expect.stringContaining('doc=Destellos')));
  });

  it('tells in one line what readers see of each chapter', () => {
    mount();
    const list = within(screen.getByRole('region', { name: copy.publish.chaptersTitle }));
    expect(list.getByText('Diecinueve').closest('button')!.textContent).toContain(copy.manuscript.publishedPending);
    expect(list.getByText('Destellos').closest('button')!.textContent).toContain(copy.status.idea);
  });

  it('keeps the four sections in sight, «Publicar» included', () => {
    mount('area=plan');
    const labels = within(tabBar()!).getAllByRole('button').map((b) => b.textContent);
    expect(labels).toEqual([copy.areas.write, copy.areas.plan, copy.areas.universe, copy.areas.publish]);
    expect(within(tabBar()!).getByRole('button', { name: copy.areas.plan }).getAttribute('aria-current')).toBe('page');
  });

  it('gives the whole screen to an open chapter, and leaves it for the chapters', async () => {
    mount('doc=Diecinueve');
    expect(screen.getByTestId('page').textContent).toContain('Diecinueve');
    expect(tabBar()).toBeNull();
    expect(document.documentElement.dataset.studioLock).toBe('1');
    fireEvent.click(screen.getByText('volver'));
    // Opened from a link: there is no earlier screen of Studio to go back to.
    await waitFor(() => expect(nav.replace).toHaveBeenCalled());
    expect(nav.replace.mock.calls[0][0]).not.toContain('doc=');
    expect(nav.back).not.toHaveBeenCalled();
  });

  it('goes back in the history when the chapter was opened from the work', async () => {
    const view = mount();
    fireEvent.click(screen.getByText('Diecinueve').closest('button')!);
    await waitFor(() => expect(nav.push).toHaveBeenCalled());
    nav.search = 'doc=Diecinueve';
    view.rerender(<StudioShell initial={overview()} uid="u1" />);
    fireEvent.click(await screen.findByText('volver'));
    await waitFor(() => expect(nav.back).toHaveBeenCalledTimes(1));
  });

  it('a wide screen keeps opening the last chapter in the workspace', async () => {
    screenIs(false);
    mount();
    await waitFor(() => expect(nav.push.mock.calls.concat(nav.replace.mock.calls).flat().join()).toContain('doc=Destellos'));
    expect(screen.queryByText(copy.compact.resume)).toBeNull();
    expect(document.documentElement.dataset.studioLock).toBeUndefined();
  });
});

describe('dialogue dash key', () => {
  it('writes at the cursor, over the selection, and tells React', () => {
    const onChange = vi.fn();
    render(<textarea aria-label="texto" defaultValue="Hola mundo" onChange={(e) => onChange(e.target.value)} />);
    const field = screen.getByLabelText('texto') as HTMLTextAreaElement;
    field.focus();
    field.setSelectionRange(5, 10);
    insertAtCaret(field, '—');
    expect(field.value).toBe('Hola —');
    expect(onChange).toHaveBeenLastCalledWith('Hola —');
    expect(field.selectionStart).toBe(6);
    cleanup();
  });
});

describe('scroll lock', () => {
  function Lock({ page, sheet }: { page: boolean; sheet: boolean }) {
    useScrollLock(page);
    useScrollLock(sheet);
    return null;
  }

  it('a sheet closing over the page leaves the page locked', () => {
    window.scrollTo = vi.fn() as typeof window.scrollTo;
    const locked = () => document.documentElement.dataset.studioLock === '1';
    const view = render(<Lock page sheet />);
    view.rerender(<Lock page sheet={false} />);
    expect(locked()).toBe(true);
    view.rerender(<Lock page={false} sheet={false} />);
    expect(locked()).toBe(false);
    cleanup();
  });
});
