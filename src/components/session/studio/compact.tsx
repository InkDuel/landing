'use client';

import { type RefObject, useCallback, useEffect, useLayoutEffect, useSyncExternalStore } from 'react';

// Studio on a phone («compact»). Two places instead of one stacked desktop:
// the work (chapters and sections, with a tab bar) and the page (full screen,
// nothing but the text and a thin bar above the keyboard). Tablets and desktop
// keep the three-column workspace.

/** Same query as the `compact` variant in ink.css: narrow screens and phones on their side. */
export const COMPACT_QUERY = '(max-width: 767px), (max-height: 500px) and (pointer: coarse)';

export function useMediaQuery(query: string): boolean {
  const subscribe = useCallback(
    (notify: () => void) => {
      const mq = typeof window.matchMedia === 'function' ? window.matchMedia(query) : null;
      mq?.addEventListener('change', notify);
      return () => mq?.removeEventListener('change', notify);
    },
    [query],
  );
  return useSyncExternalStore(
    subscribe,
    () => typeof window.matchMedia === 'function' && window.matchMedia(query).matches,
    () => false,
  );
}

export function useCompact(): boolean {
  return useMediaQuery(COMPACT_QUERY);
}

/** Studio is a workspace: on a phone the site's own header steps aside while it is open. */
export function useStudioChrome(active: boolean) {
  useLayoutEffect(() => {
    if (!active) return;
    const root = document.documentElement;
    root.dataset.studioOpen = '1';
    return () => {
      delete root.dataset.studioOpen;
    };
  }, [active]);
}

/** Under this height the bars of a page or a sheet would leave no room for the text. */
const TIGHT_HEIGHT = 200;

/**
 * The part of the screen the keyboard leaves free, as --vv-top, --vv-height
 * and --vv-bottom. Mobile browsers slide the keyboard over the page without
 * resizing it, so anything pinned to the bottom would end up underneath.
 * `data-studio-tight` marks a phone on its side with the keyboard up: the
 * bars (data-studio-bar) step aside until it closes.
 */
export function useVisualViewport(active: boolean) {
  useLayoutEffect(() => {
    const vv = window.visualViewport;
    if (!active || !vv) return;
    const { style, dataset } = document.documentElement;
    const update = () => {
      // Pinch zoom also shrinks the visual viewport: that is not a keyboard.
      if (vv.scale > 1.01) return;
      style.setProperty('--vv-top', `${Math.round(vv.offsetTop)}px`);
      style.setProperty('--vv-height', `${Math.round(vv.height)}px`);
      style.setProperty('--vv-bottom', `${Math.max(0, Math.round(window.innerHeight - vv.height - vv.offsetTop))}px`);
      if (vv.height < TIGHT_HEIGHT) dataset.studioTight = '1';
      else delete dataset.studioTight;
    };
    update();
    vv.addEventListener('resize', update);
    vv.addEventListener('scroll', update);
    return () => {
      vv.removeEventListener('resize', update);
      vv.removeEventListener('scroll', update);
      for (const name of ['--vv-top', '--vv-height', '--vv-bottom']) style.removeProperty(name);
      delete dataset.studioTight;
    };
  }, [active]);
}

let locks = 0;
let lockedAt = 0;

/**
 * While the page or a sheet is open nothing behind it scrolls. Counted: a
 * sheet over the page gives its lock back without opening the page's.
 */
export function useScrollLock(active: boolean) {
  useLayoutEffect(() => {
    if (!active) return;
    const root = document.documentElement;
    if (locks === 0) lockedAt = window.scrollY;
    locks += 1;
    root.dataset.studioLock = '1';
    return () => {
      locks -= 1;
      if (locks > 0) return;
      delete root.dataset.studioLock;
      window.scrollTo({ top: lockedAt, behavior: 'instant' });
    };
  }, [active]);
}

/** Brings the field being written back in sight once the keyboard has taken its part of a sheet. */
export function useFieldInSight(ref: RefObject<HTMLElement | null>, active: boolean) {
  useEffect(() => {
    const vv = window.visualViewport;
    if (!active || !vv) return;
    let timer: ReturnType<typeof setTimeout> | null = null;
    const onResize = () => {
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => {
        const field = document.activeElement;
        if (field?.matches('input, textarea') && ref.current?.contains(field)) field.scrollIntoView({ block: 'center' });
      }, 120);
    };
    vv.addEventListener('resize', onResize);
    return () => {
      if (timer) clearTimeout(timer);
      vv.removeEventListener('resize', onResize);
    };
  }, [ref, active]);
}

/**
 * Grows a textarea with its text where `field-sizing: content` is missing
 * (Safari before 26): the page scrolls, never a box inside the page.
 */
export function useAutoGrow(ref: RefObject<HTMLTextAreaElement | null>, value: string, active: boolean) {
  useLayoutEffect(() => {
    const el = ref.current;
    if (!active || !el || (typeof CSS !== 'undefined' && CSS.supports?.('field-sizing', 'content'))) return;
    const scroller = el.closest<HTMLElement>('[data-studio-scroller]');
    const top = scroller?.scrollTop ?? 0;
    el.style.height = 'auto';
    el.style.height = `${el.scrollHeight}px`;
    if (scroller) scroller.scrollTop = top;
  }, [ref, value, active]);
  useEffect(() => {
    const el = ref.current;
    if (!active) return;
    return () => {
      if (el) el.style.height = '';
    };
  }, [ref, active]);
}
