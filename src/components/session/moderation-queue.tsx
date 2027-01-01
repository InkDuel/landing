'use client';

import Link from 'next/link';
import { type ReactNode, useCallback, useEffect, useId, useState } from 'react';

import { cx } from '@/components/ink/cx';
import { InkButton } from '@/components/ink/ink-button';
import { InkChip, type InkChipTone } from '@/components/ink/ink-chip';
import { InkHeadline } from '@/components/ink/ink-headline';
import { InkInlineBanner } from '@/components/ink/ink-inline-banner';
import { InkEmptyState, InkSkeleton, InkTextAction } from '@/components/ink/ink-states';
import { ApiError } from '@/lib/session/api';
import {
  CASE_STATES,
  type CaseAction,
  type CaseState,
  type ModerationCase,
  type ModerationDetail,
  moderationOpsApi,
} from '@/lib/session/moderation-ops';
import { MODERATION_COPY as copy } from '@/lib/session/moderation-ops-copy';

import { useSessionLocale } from './session-root';

// «Moderación»: the founder's queue of reported content. Reached from the
// Discord alert, linked from nowhere; the backend decides who may see it.
// Nothing is decided in one tap: every action says what it does and asks for
// a note, and hiding or restricting also for an explicit confirmation.

const PATH = '/ops/moderacion';
const TONES: Record<string, InkChipTone> = { critical: 'danger', high: 'draw', medium: 'neutral', low: 'muted' };
const CONFIRMED: readonly CaseAction[] = ['hide', 'restrict'];

type Load<T> = { state: 'loading' } | { state: 'ready'; data: T } | { state: 'notFound' } | { state: 'error' };

// Always the operational clock, wherever the operator is.
const DATE = new Intl.DateTimeFormat('es', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'America/Argentina/Buenos_Aires' });

function when(value: string): string {
  const date = new Date(value);
  return value && !Number.isNaN(date.getTime()) ? DATE.format(date) : '—';
}

const reasonsOf = (item: ModerationCase) =>
  item.reasons.map(({ reason, count }) => (copy.reasons[reason] ?? copy.reasons.unspecified) + (count > 1 ? ` (${count})` : '')).join(' · ');

/** Loads while [key] is the same; a new one starts over. */
function useLoad<T>(load: (signal: AbortSignal) => Promise<T | null>) {
  const [value, setValue] = useState<Load<T>>({ state: 'loading' });
  const [turn, setTurn] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    load(controller.signal).then(
      (data) => {
        if (!controller.signal.aborted) setValue(data === null ? { state: 'notFound' } : { state: 'ready', data });
      },
      (error) => {
        if (controller.signal.aborted) return;
        setValue(error instanceof ApiError && (error.status === 404 || error.status === 403) ? { state: 'notFound' } : { state: 'error' });
      },
    );
    return () => controller.abort();
  }, [load, turn]);
  const reload = useCallback(() => {
    setValue({ state: 'loading' });
    setTurn((n) => n + 1);
  }, []);
  return { value, setValue, reload };
}

function Loading({ state, reload }: { state: 'loading' | 'notFound' | 'error'; reload: () => void }) {
  if (state === 'loading') return <InkSkeleton lines={3} height="h-24" label={copy.loading} />;
  if (state === 'notFound') return <InkEmptyState title={copy.notFoundTitle} message={copy.notFoundBody} />;
  return <InkInlineBanner title={copy.error} action={<InkTextAction onClick={reload}>{copy.retry}</InkTextAction>} />;
}

export function ModerationQueue() {
  const { locale } = useSessionLocale();
  const [state, setState] = useState<CaseState>('open');
  return <ModerationList key={state} state={state} locale={locale} onState={setState} />;
}

function ModerationList({ state, locale, onState }: { state: CaseState; locale: Parameters<typeof moderationOpsApi.queue>[1]['locale']; onState: (state: CaseState) => void }) {
  const load = useCallback((signal: AbortSignal) => moderationOpsApi.queue(state, { locale, signal }), [state, locale]);
  const { value, reload } = useLoad(load);
  if (value.state === 'notFound') return <div className="pt-6"><Loading state="notFound" reload={reload} /></div>;
  return (
    <section className="flex flex-col gap-6 pt-6">
      <header className="flex flex-col gap-2">
        <InkHeadline text={copy.title} as="h1" size="title-page" />
        <p className="type-body text-secondary">{copy.lead}</p>
      </header>
      <div className="flex flex-wrap items-center gap-2">
        {CASE_STATES.map((option) => (
          <Choice key={option} selected={option === state} onClick={() => onState(option)}>
            {copy.states[option]}
          </Choice>
        ))}
        <InkTextAction onClick={reload}>{copy.reload}</InkTextAction>
      </div>
      {value.state !== 'ready' ? <Loading state={value.state} reload={reload} /> : null}
      {value.state === 'ready' && value.data.length === 0 ? <p className="type-body text-secondary">{copy.empty}</p> : null}
      {value.state === 'ready' && value.data.length > 0 ? (
        <ul className="flex flex-col gap-3">
          {value.data.map((item) => (
            <li key={item.id}>
              <Link
                href={`${PATH}?caso=${encodeURIComponent(item.id)}`}
                className="ink-focus ink-dim flex flex-col gap-2 rounded-card border-brand border-outline bg-surface p-4"
              >
                <span className="flex flex-wrap items-center gap-2">
                  <InkChip tone={TONES[item.level] ?? 'muted'}>{copy.priority(copy.levels[item.level] ?? copy.levels.low)}</InkChip>
                  <span className="type-caption font-extrabold text-primary">{item.code}</span>
                </span>
                <span className="type-body font-bold text-primary">{copy.targets[item.targetType] ?? '—'}</span>
                <span className="type-caption text-secondary">{reasonsOf(item)}</span>
                <span className="type-caption text-secondary">{`${copy.reportCount(item.reports)} · ${copy.since(when(item.openedAt))}`}</span>
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}

function Choice({ selected, onClick, children }: { selected: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={cx(
        'ink-focus min-h-11 rounded-pill border-quiet px-[14px] py-2 type-caption font-bold',
        selected ? 'border-inverse bg-inverse text-inverse' : 'border-default bg-surface text-secondary',
      )}
    >
      {children}
    </button>
  );
}

export function ModerationCaseReview({ caseId }: { caseId: string }) {
  const { locale } = useSessionLocale();
  const load = useCallback((signal: AbortSignal) => moderationOpsApi.detail(caseId, { locale, signal }), [caseId, locale]);
  const { value, setValue, reload } = useLoad(load);
  const [notice, setNotice] = useState('');

  const act = async (body: { action: CaseAction; note: string; days: number }): Promise<boolean> => {
    setNotice('');
    try {
      const data = await moderationOpsApi.act(caseId, body, { locale });
      if (data) setValue({ state: 'ready', data });
      else reload();
      return true;
    } catch (error) {
      if (error instanceof ApiError && error.status === 409) {
        setNotice(copy.changed);
        reload();
        return true;
      }
      setNotice(copy.actionError);
      return false;
    }
  };

  return (
    <section className="flex flex-col gap-6 pt-6">
      <Link href={PATH} className="ink-focus ink-dim inline-flex min-h-11 items-center self-start rounded-control type-button-sm text-blue">
        {copy.back}
      </Link>
      {notice ? <InkInlineBanner title={notice} /> : null}
      {value.state === 'ready' ? <CaseDetail detail={value.data} onAct={act} /> : <Loading state={value.state} reload={reload} />}
    </section>
  );
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-3">
      <h2 className="type-title-section text-primary">{title}</h2>
      {children}
    </section>
  );
}

function Quote({ label, meta, text, strong = false }: { label: string; meta: string; text: string; strong?: boolean }) {
  return (
    <div className={cx('flex flex-col gap-1 rounded-card p-4', strong ? 'border-brand border-outline bg-surface' : 'bg-sunken')}>
      <p className="type-caption text-secondary">
        <strong className="font-extrabold text-primary">{label}</strong> · {meta}
      </p>
      {/* Somebody else's text: plain, never as a link or markup. */}
      <p className="type-body whitespace-pre-wrap break-words text-content">{text}</p>
    </div>
  );
}

function stateOfContent(status: string): string {
  if (status === 'missing') return copy.missing;
  if (status.includes('hidden')) return copy.hidden;
  if (status.startsWith('deleted')) return copy.deleted;
  return '';
}

function CaseDetail({ detail, onAct }: { detail: ModerationDetail; onAct: (body: { action: CaseAction; note: string; days: number }) => Promise<boolean> }) {
  const item = detail.case;
  const content = stateOfContent(detail.currentStatus);
  const now = detail.excerpts.filter((e) => e.role === 'reported').map((e) => e.text);
  const evidence = detail.evidence.text || (detail.evidence.username ? `@${detail.evidence.username}` : '');
  return (
    <>
      <header className="flex flex-col gap-3">
        <InkHeadline text={item.code} as="h1" size="title-page" />
        <div className="flex flex-wrap gap-2">
          <InkChip tone={TONES[item.level] ?? 'muted'}>{copy.priority(copy.levels[item.level] ?? copy.levels.low)}</InkChip>
          <InkChip tone="outline">{copy.state[item.status]}</InkChip>
          {detail.restricted ? <InkChip tone="danger">{copy.restricted}</InkChip> : null}
        </div>
        <p className="type-body text-primary">{copy.targets[item.targetType] ?? '—'}</p>
        <p className="type-caption text-secondary">{reasonsOf(item)}</p>
        <p className="type-caption text-secondary">{`${copy.reportCount(item.reports)} · ${copy.since(when(item.openedAt))}`}</p>
        {detail.authorUsername ? <p className="type-caption text-secondary">{copy.author(detail.authorUsername)}</p> : null}
      </header>

      {detail.excerpts.length > 0 || content ? (
        <Block title={copy.content}>
          {content ? <p className="type-body text-secondary">{content}</p> : null}
          {detail.excerpts.map((excerpt, index) => (
            <Quote
              key={index}
              strong={excerpt.role === 'reported'}
              label={excerpt.role === 'reported' ? copy.reported : copy.context}
              meta={when(excerpt.createdAt)}
              text={excerpt.text}
            />
          ))}
        </Block>
      ) : null}
      {evidence && !now.includes(evidence) ? (
        <Block title={copy.evidence}>
          <Quote strong label={copy.reported} meta={when(detail.evidence.capturedAt)} text={evidence} />
        </Block>
      ) : null}

      <Block title={copy.reports}>
        <ul className="flex flex-col gap-2">
          {detail.reports.map((report, index) => (
            <li key={index} className="type-body text-content">
              <span className="font-bold">{copy.reasons[report.reason] ?? copy.reasons.unspecified}</span>
              <span className="type-caption text-secondary"> · {when(report.createdAt)}</span>
              {report.detail ? <p className="whitespace-pre-wrap break-words text-secondary">{report.detail}</p> : null}
            </li>
          ))}
        </ul>
      </Block>

      <Decision key={`${item.status}:${detail.audit.length}`} detail={detail} onAct={onAct} />

      <Block title={copy.history}>
        {detail.audit.length === 0 ? <p className="type-body text-secondary">{copy.noHistory}</p> : null}
        <ul className="flex flex-col gap-2">
          {detail.audit.map((entry, index) => (
            <li key={index} className="type-body text-content">
              <span className="font-bold">{copy.actions[entry.action as CaseAction] ?? entry.action}</span>
              <span className="type-caption text-secondary">
                {' '}· {when(entry.at)}
                {entry.until ? ` · ${copy.until(when(entry.until))}` : ''}
              </span>
              <p className="whitespace-pre-wrap break-words text-secondary">{entry.note}</p>
            </li>
          ))}
        </ul>
      </Block>
    </>
  );
}

function Decision({ detail, onAct }: { detail: ModerationDetail; onAct: (body: { action: CaseAction; note: string; days: number }) => Promise<boolean> }) {
  const [action, setAction] = useState<CaseAction | null>(null);
  const [note, setNote] = useState('');
  const [days, setDays] = useState(7);
  const [confirmed, setConfirmed] = useState(false);
  const [busy, setBusy] = useState(false);
  const noteId = useId();

  const choose = (next: CaseAction | null) => {
    setAction(next);
    setConfirmed(false);
  };
  const needsConfirmation = action !== null && CONFIRMED.includes(action);
  const ready = note.trim() !== '' && (!needsConfirmation || confirmed);

  const submit = async () => {
    if (!action || !ready || busy) return;
    setBusy(true);
    await onAct({ action, note: note.trim(), days: action === 'restrict' ? days : 0 });
    setBusy(false);
  };

  return (
    <Block title={copy.decide}>
      <div className="flex flex-wrap gap-2">
        {detail.actions.map((option) => (
          <Choice key={option} selected={option === action} onClick={() => choose(option)}>
            {copy.actions[option]}
          </Choice>
        ))}
      </div>
      {action ? (
        <fieldset disabled={busy} className="flex flex-col gap-4 rounded-card border-brand border-outline bg-surface p-4">
          <legend className="sr-only">{copy.actions[action]}</legend>
          <p className="type-body text-primary">{detail.oneWay.includes(action) ? copy.oneWay : copy.effects[action]}</p>
          {action === 'restrict' ? (
            <div role="group" aria-label={copy.duration} className="flex flex-wrap gap-2">
              {copy.durations.map((option) => (
                <Choice key={option.days} selected={option.days === days} onClick={() => setDays(option.days)}>
                  {option.label}
                </Choice>
              ))}
            </div>
          ) : null}
          <div className="flex flex-col gap-1.5">
            <label htmlFor={noteId} className="font-ui text-[12.5px] font-extrabold text-primary">
              {copy.note}
            </label>
            <textarea
              id={noteId}
              value={note}
              maxLength={1000}
              rows={3}
              aria-describedby={`${noteId}-hint`}
              onChange={(event) => setNote(event.target.value)}
              className="w-full rounded-control border-quiet border-control bg-surface px-[14px] py-3 type-body text-content outline-none focus:border-outline"
            />
            <p id={`${noteId}-hint`} className="type-caption text-secondary">
              {copy.noteHint}
            </p>
          </div>
          {needsConfirmation ? (
            <label className="flex min-h-11 items-center gap-3 type-body text-primary">
              <input type="checkbox" checked={confirmed} onChange={(event) => setConfirmed(event.target.checked)} className="ink-focus h-5 w-5 shrink-0" />
              {copy.confirm(detail.case.code)}
            </label>
          ) : null}
          <div className="flex flex-wrap gap-3">
            <InkButton
              variant={needsConfirmation ? 'destructive' : 'secondary'}
              fullWidth={false}
              disabled={!ready}
              busy={busy}
              busyLabel={copy.working}
              onClick={() => void submit()}
            >
              {copy.actions[action]}
            </InkButton>
            <InkButton variant="ghost" fullWidth={false} onClick={() => choose(null)}>
              {copy.cancel}
            </InkButton>
          </div>
        </fieldset>
      ) : null}
    </Block>
  );
}
