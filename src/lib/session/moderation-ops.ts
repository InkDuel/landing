'use client';

import type { Locale } from '@/lib/i18n';

import { apiPath, apiRequest } from './api';

// The moderation queue (operator only). Like the covers, the backend answers
// 404 to anyone else. What an operator sees of whoever reported is what they
// said, never who they are: the identity stays in the backend's record.

export const CASE_STATES = ['open', 'in_review', 'actioned', 'dismissed'] as const;
export type CaseState = (typeof CASE_STATES)[number];

export const CASE_ACTIONS = ['review', 'dismiss', 'resolve', 'hide', 'restore', 'restrict', 'unrestrict'] as const;
export type CaseAction = (typeof CASE_ACTIONS)[number];

export type ModerationCase = {
  id: string;
  code: string;
  targetType: string;
  status: CaseState;
  level: string;
  reasons: Array<{ reason: string; count: number }>;
  reports: number;
  openedAt: string;
};

export type ModerationDetail = {
  case: ModerationCase;
  authorUsername: string;
  currentStatus: string;
  restricted: boolean;
  /** What was copied when it was first reported (Comunidad only). */
  evidence: { text: string; username: string; capturedAt: string };
  excerpts: Array<{ role: 'context' | 'reported'; text: string; status: string; createdAt: string }>;
  reports: Array<{ reason: string; detail: string; createdAt: string }>;
  audit: Array<{ action: string; note: string; until: string; at: string }>;
  actions: CaseAction[];
  oneWay: CaseAction[];
};

const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null;
const str = (value: unknown): string => (typeof value === 'string' ? value : '');
const num = (value: unknown): number => (typeof value === 'number' && Number.isFinite(value) ? value : 0);
const list = (value: unknown): Record<string, unknown>[] => (Array.isArray(value) ? value.filter(isRecord) : []);
const actions = (value: unknown): CaseAction[] => CASE_ACTIONS.filter((action) => Array.isArray(value) && value.includes(action));

const LEVELS = ['critical', 'high', 'medium', 'low'];

/** As the alerts name it: MOD- and the first eight of the ID. */
export const caseCode = (id: string): string => `MOD-${id.slice(0, 8).toUpperCase()}`;

export function parseCase(value: unknown): ModerationCase | null {
  if (!isRecord(value) || !str(value.id)) return null;
  const reasons = isRecord(value.reasons) ? value.reasons : {};
  return {
    id: str(value.id),
    code: caseCode(str(value.id)),
    targetType: str(value.targetType),
    status: CASE_STATES.find((state) => state === value.status) ?? 'open',
    level: LEVELS.includes(str(value.level)) ? str(value.level) : 'low',
    reasons: Object.entries(reasons).map(([reason, count]) => ({ reason, count: num(count) })),
    reports: num(value.reports),
    openedAt: str(value.openedAt) || str(value.createdAt),
  };
}

export function parseDetail(value: unknown): ModerationDetail | null {
  const data = isRecord(value) ? value : {};
  const parsed = parseCase(data.case);
  if (!parsed) return null;
  const raw = isRecord(data.case) && isRecord(data.case.evidence) ? data.case.evidence : {};
  return {
    case: parsed,
    authorUsername: str(data.authorUsername),
    currentStatus: str(data.currentStatus),
    restricted: data.authorRestricted === true,
    evidence: { text: str(raw.text), username: str(raw.username), capturedAt: str(raw.capturedAt) },
    excerpts: list(data.excerpts).map((item) => ({
      role: item.role === 'reported' ? 'reported' : 'context',
      text: str(item.text),
      status: str(item.status),
      createdAt: str(item.createdAt),
    })),
    reports: list(data.reports).map((item) => ({ reason: str(item.reason), detail: str(item.detail), createdAt: str(item.createdAt) })),
    audit: list(data.audit).map((item) => ({ action: str(item.action), note: str(item.note), until: str(item.until), at: str(item.at) })),
    actions: actions(data.actions),
    oneWay: actions(data.oneWay),
  };
}

const MAX_PAGES = 10;

export const moderationOpsApi = {
  /** The whole queue of one state, the gravest first and then the oldest. */
  async queue(state: CaseState, options: { locale: Locale; signal?: AbortSignal }): Promise<ModerationCase[]> {
    const items: ModerationCase[] = [];
    let cursor = '';
    for (let page = 0; page < MAX_PAGES; page++) {
      const data = await apiRequest('GET', '/api/ops/community/cases', { ...options, query: { status: state, limit: '50', cursor } });
      if (!isRecord(data)) break;
      items.push(...list(data.items).flatMap((item) => parseCase(item) ?? []));
      cursor = str(data.nextCursor);
      if (!cursor) break;
    }
    return items.sort((a, b) => LEVELS.indexOf(a.level) - LEVELS.indexOf(b.level) || a.openedAt.localeCompare(b.openedAt));
  },
  async detail(id: string, options: { locale: Locale; signal?: AbortSignal }): Promise<ModerationDetail | null> {
    return parseDetail(await apiRequest('GET', `/api/ops/community/cases${apiPath(id)}`, options));
  },
  async act(id: string, body: { action: CaseAction; note: string; days: number }, options: { locale: Locale }): Promise<ModerationDetail | null> {
    return parseDetail(await apiRequest('POST', `/api/ops/community/cases${apiPath(id)}/actions`, { ...options, body }));
  },
};
