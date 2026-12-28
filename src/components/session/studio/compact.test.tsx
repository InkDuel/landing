import { readFileSync } from 'node:fs';

import React from 'react';
import { act, cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { DEFAULT_LIMITS, type DraftSummary, type ManuscriptEntry, type StudioOverview } from '@/lib/session/studio/models';
import { STUDIO_COPY } from '@/lib/session/studio/studio-copy';

import { COMPACT_QUERY, useScrollLock, useVisualViewport } from './compact';
import { insertAtCaret } from './compact-editor';
import { StudioMenu } from './editor-parts';
import { StudioShell } from './studio-shell';
import { StudioSheet } from './studio-ui';

// Studio on a phone: the work is the first screen, a chapter takes the whole
// screen and no section is ever out of sight. The desktop keeps its own
// composition. The editor itself is replaced: here only the frame matters.

// The browser's history, so the tests can press its Back button too.
const browser = vi.hoisted(() => ({ entries: [''], at: 0, notify: () => {} }));
const nav = vi.hoisted(() => {
  const query = (href: string) => href.split('?')[1] ?? '';
  const move = (change: () => void) => {
    change();
    browser.notify();
  };
  return {
    push: vi.fn((href: string) => move(() => browser.entries.splice(++browser.at, Infinity, query(href)))),
    replace: vi.fn((href: string) => move(() => (browser.entries[browser.at] = query(href)))),
    back: vi.fn(() => move(() => (browser.at = Math.max(0, browser.at - 1)))),
  };
});
vi.mock('next/navigation', async () => {
  const { useSyncExternalStore } = await import('react');
  return {
    useRouter: () => nav,
    useSearchParams: () =>
      new URLSearchParams(
        useSyncExternalStore(
          (notify) => {
            browser.notify = notify;
            return () => {};
          },
          () => browser.entries[browser.at],
        ),
      ),
  };
});
vi.mock('../session-root', () => ({ useSessionLocale: () => ({ locale: 'es' }) }));
vi.mock('./studio-editor', async () => {
  const { useStudio } = await import('./studio-context');
  return {
    StudioEditor: ({ entry, onOpenManuscript }: { entry: ManuscriptEntry; onOpenManuscript: () => void }) => {
      const studio = useStudio();
      return (
        <article data-testid="page">
          {entry.id}
          <button type="button" onClick={onOpenManuscript}>
            volver
          </button>
          <button type="button" onClick={() => void studio.goTo('publish', entry.id)}>
            publicar
          </button>
        </article>
      );
    },
  };
});
vi.mock('@/lib/session/studio/api', async (original) => {
  const actual = await original<typeof import('@/lib/session/studio/api')>();
  const text = { title: 'Diecinueve', status: 'idea', revision: 2, wordCount: 3, charCount: 14, pendingChanges: true, deleted: false };
  return { ...actual, studioApi: { ...actual.studioApi, draft: vi.fn(async (_work: string, id: string) => ({ ...text, id, body: 'La casa volvió.' })) } };
});
vi.mock('@/lib/session/works', async (original) => {
  const actual = await original<typeof import('@/lib/session/works')>();
  return { ...actual, worksApi: { ...actual.worksApi, chapter: vi.fn(async () => ({ title: 'Diecinueve', content: 'La casa.', revision: 1 })) } };
});

vi.mock('./plan-area', () => ({ PlanArea: () => null }));

const copy = STUDIO_COPY.es;

// jsdom has <dialog> but not its modal methods.
HTMLDialogElement.prototype.showModal = function () {
  this.open = true;
};
HTMLDialogElement.prototype.close = function () {
  this.open = false;
};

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

const mount = (search = '', initial = overview()) => {
  browser.entries = [search];
  browser.at = 0;
  return render(<StudioShell initial={initial} uid="u1" />);
};
const here = () => browser.entries[browser.at];
const cancelReview = async () => within(await screen.findByRole('dialog', { name: copy.publish.reviewTitle })).getByRole('button', { name: copy.shell.cancel });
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
    mount();
    fireEvent.click(screen.getByText('Diecinueve').closest('button')!);
    fireEvent.click(await screen.findByText('volver'));
    await waitFor(() => expect(nav.back).toHaveBeenCalledTimes(1));
    expect(here()).toBe('');
  });

  it('a review that was cancelled leaves nothing behind in the history', async () => {
    mount();
    fireEvent.click(screen.getByText('Diecinueve').closest('button')!);
    fireEvent.click(await screen.findByText('publicar'));
    fireEvent.click(await cancelReview());
    fireEvent.click(await screen.findByText('volver'));
    await screen.findByText(copy.compact.resume);
    // Back where it all started: the browser's Back leaves the work.
    expect(browser.at).toBe(0);
    expect(here()).toBe('');
  });

  it("the browser's Back never asks for a review again", async () => {
    mount();
    fireEvent.click(screen.getByText('Diecinueve').closest('button')!);
    fireEvent.click(await screen.findByText('publicar'));
    await cancelReview();
    expect(browser.entries).toEqual(['', 'doc=Diecinueve', 'area=publish']);
    act(() => nav.back());
    expect((await screen.findByTestId('page')).textContent).toContain('Diecinueve');
    expect(browser.entries.some((e) => e.includes('area=publish') && e.includes('doc='))).toBe(false);
  });

  it('an empty work still reaches the trash, the import and the progress', async () => {
    mount('', { ...overview(), manuscript: [] });
    expect(screen.getByText(copy.manuscript.emptyTitle)).toBeTruthy();
    expect(screen.getByRole('button', { name: copy.manuscript.emptyAction })).toBeTruthy();
    expect(screen.queryByText(copy.compact.resume)).toBeNull();
    for (const label of [copy.manuscript.import, copy.manuscript.trash]) expect(screen.getByRole('button', { name: label })).toBeTruthy();
    fireEvent.click(screen.getByText(copy.compact.progress));
    await waitFor(() => expect(here()).toBe('area=progress'));
  });

  it('a chapter that is not there shows the work, with its header and sections', () => {
    mount('doc=borrado');
    expect(screen.queryByTestId('page')).toBeNull();
    expect(screen.getByText(copy.compact.resume)).toBeTruthy();
    expect(screen.getByRole('button', { name: `${copy.shell.editTitle}: La casa de las mareas` })).toBeTruthy();
    expect(tabBar()).not.toBeNull();
    expect(document.documentElement.dataset.studioLock).toBeUndefined();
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

describe('a phone on its side with the keyboard up', () => {
  function Viewport() {
    useVisualViewport(true);
    return null;
  }

  it('the bars step aside while there is no room for the text, and come back', () => {
    const vv = Object.assign(new EventTarget(), { height: 307, offsetTop: 0, scale: 1 });
    vi.stubGlobal('visualViewport', vv);
    const tight = () => document.documentElement.dataset.studioTight === '1';
    const resize = (height: number) => {
      vv.height = height;
      vv.dispatchEvent(new Event('resize'));
    };
    const view = render(<Viewport />);
    expect(tight()).toBe(false);
    resize(70);
    expect(tight()).toBe(true);
    // Upright, the keyboard leaves room for both.
    resize(479);
    expect(tight()).toBe(false);
    resize(70);
    view.unmount();
    expect(tight()).toBe(false);
    vi.unstubAllGlobals();
  });
});

// A phone on its side is wider than 767 px and still a phone: what the hooks
// call compact, the styles must too.
describe('one rule for what a phone is', () => {
  it('the `compact` variant uses the same query as the hooks', () => {
    const css = readFileSync('src/styles/ink.css', 'utf8');
    expect(css).toMatch(/@custom-variant compact \{\s*@media (.+) \{/);
    expect(css.match(/@custom-variant compact \{\s*@media (.+) \{/)![1]).toBe(COMPACT_QUERY);
  });

  it('the sheet and the menu follow it, never the width alone', () => {
    const { container } = render(
      <StudioSheet open onClose={() => {}} title="Notas" closeLabel="Cerrar" footer={<StudioMenu label="Más" items={[{ key: 'a', label: 'Versiones', onSelect: () => {} }]} />}>
        texto
      </StudioSheet>,
    );
    fireEvent.click(screen.getByLabelText('Más'));
    const classes = [...container.querySelectorAll('dialog, dialog *')].map((el) => el.getAttribute('class') ?? '').join(' ');
    expect(classes).toContain('compact:');
    expect(classes).not.toMatch(/(^|\s)(max-)?md:/);
    cleanup();
  });
});
