import React from 'react';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { ApiError } from '@/lib/session/api';
import { caseCode, parseDetail } from '@/lib/session/moderation-ops';

const apiRequest = vi.fn();
vi.mock('@/lib/session/api', async (original) => ({
  ...(await original<typeof import('@/lib/session/api')>()),
  apiRequest: (...args: unknown[]) => apiRequest(...args),
}));
vi.mock('./session-root', () => ({ useSessionLocale: () => ({ locale: 'pt' }) }));

import { ModerationCaseReview, ModerationQueue } from './moderation-queue';

const kase = {
  id: 'abcdefgh234567abcdef',
  targetType: 'reply',
  status: 'open',
  level: 'high',
  reasons: { harassment: 2 },
  reports: 2,
  evidence: { text: 'lo que decía antes', capturedAt: '2026-12-31T21:00:00Z' },
  openedAt: '2026-12-31T21:42:00Z',
};
const detail = {
  case: kase,
  authorUsername: 'carla',
  currentStatus: 'active',
  authorRestricted: false,
  excerpts: [
    { role: 'context', text: 'la raíz', createdAt: '2026-12-31T20:00:00Z' },
    { role: 'reported', text: '<b>texto</b> https://evil.example', createdAt: '2026-12-31T20:30:00Z' },
  ],
  reports: [{ reporterId: 'reporter-uid', reason: 'harassment', detail: 'me sigue', createdAt: '2026-12-31T21:42:00Z' }],
  audit: [],
  actions: ['review', 'dismiss', 'resolve', 'hide', 'restrict', 'nuke'],
  oneWay: [],
};

beforeEach(() => apiRequest.mockReset());
afterEach(cleanup);

describe('moderation payload', () => {
  it('names the case as the alert does and drops what it does not know', () => {
    expect(caseCode(kase.id)).toBe('MOD-ABCDEFGH');
    expect(parseDetail(detail)?.actions).toEqual(['review', 'dismiss', 'resolve', 'hide', 'restrict']);
    expect(JSON.stringify(parseDetail(detail))).not.toContain('reporter-uid');
    expect(parseDetail({ case: {} })).toBeNull();
    expect(parseDetail(null)).toBeNull();
  });
});

describe('ModerationQueue', () => {
  it('anyone the backend refuses sees a missing page, nothing else', async () => {
    apiRequest.mockRejectedValueOnce(new ApiError(404, 'http'));
    render(<ModerationQueue />);
    expect(await screen.findByText('No encontramos esta página')).toBeTruthy();
    expect(screen.queryByText('Pendientes')).toBeNull();
  });

  it('reads every page and puts the gravest first', async () => {
    apiRequest
      .mockResolvedValueOnce({ items: [{ ...kase, id: 'mildcase2345', level: 'medium' }], nextCursor: 'more' })
      .mockResolvedValueOnce({ items: [{ ...kase, id: 'gravecase234', level: 'critical' }] });
    render(<ModerationQueue />);
    const links = await screen.findAllByRole('link');
    expect(links.map((a) => a.getAttribute('href'))).toEqual(['/ops/moderacion?caso=gravecase234', '/ops/moderacion?caso=mildcase2345']);
    expect(apiRequest).toHaveBeenLastCalledWith('GET', '/api/ops/community/cases', expect.objectContaining({ query: { status: 'open', limit: '50', cursor: 'more' } }));
  });

  it('a failure is not an empty queue', async () => {
    apiRequest.mockRejectedValueOnce(new ApiError(500, 'http'));
    render(<ModerationQueue />);
    expect(await screen.findByText('No pudimos cargar la información.')).toBeTruthy();
    expect(screen.queryByText('No hay casos en este estado.')).toBeNull();
  });
});

describe('ModerationCaseReview', () => {
  it('shows the thread, the copy and who wrote it, never who reported', async () => {
    apiRequest.mockResolvedValueOnce(detail);
    const { container } = render(<ModerationCaseReview caseId={kase.id} />);
    expect(await screen.findByText('MOD-ABCDEFGH')).toBeTruthy();
    for (const text of ['la raíz', '<b>texto</b> https://evil.example', 'lo que decía antes', 'me sigue', 'Cuenta: @carla']) expect(screen.getByText(text)).toBeTruthy();
    expect(container.innerHTML).not.toContain('reporter-uid');
    expect(container.querySelector('a[href*="evil"]')).toBeNull();
    expect(screen.getAllByText(/31 dic 2026.*18:42/).length).toBeGreaterThan(0);
  });

  it('hiding needs a note and an explicit confirmation', async () => {
    apiRequest.mockResolvedValueOnce(detail).mockResolvedValueOnce({ ...detail, currentStatus: 'moderation_hidden', case: { ...kase, status: 'actioned' }, actions: ['review', 'restore'] });
    render(<ModerationCaseReview caseId={kase.id} />);
    fireEvent.click(await screen.findByText('Ocultar contenido'));
    const submit = () => screen.getAllByText('Ocultar contenido').at(-1)!.closest('button') as HTMLButtonElement;
    fireEvent.click(submit());
    fireEvent.change(screen.getByLabelText('Nota interna (obligatoria)'), { target: { value: ' acoso directo ' } });
    expect(submit().disabled).toBe(true);
    expect(apiRequest).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByRole('checkbox'));
    fireEvent.click(submit());
    await screen.findByText('Ahora está oculto.');
    expect(apiRequest).toHaveBeenLastCalledWith(
      'POST',
      `/api/ops/community/cases/${kase.id}/actions`,
      expect.objectContaining({ body: { action: 'hide', note: 'acoso directo', days: 0 } }),
    );
    expect(screen.getByText('Resuelto')).toBeTruthy();
  });

  it('a decision that was not saved keeps the note', async () => {
    apiRequest.mockResolvedValueOnce(detail).mockRejectedValueOnce(new ApiError(503, 'http'));
    render(<ModerationCaseReview caseId={kase.id} />);
    fireEvent.click(await screen.findByText('Descartar'));
    fireEvent.change(screen.getByLabelText('Nota interna (obligatoria)'), { target: { value: 'es ficción' } });
    fireEvent.click(screen.getAllByText('Descartar').at(-1)!);
    expect(await screen.findByText('No se guardó. Inténtalo de nuevo.')).toBeTruthy();
    expect((screen.getByLabelText('Nota interna (obligatoria)') as HTMLTextAreaElement).value).toBe('es ficción');
  });

  it('a case that moved meanwhile is read again', async () => {
    apiRequest.mockResolvedValueOnce(detail).mockRejectedValueOnce(new ApiError(409, 'http')).mockResolvedValueOnce({ ...detail, case: { ...kase, status: 'dismissed' }, actions: ['review'] });
    render(<ModerationCaseReview caseId={kase.id} />);
    fireEvent.click(await screen.findByText('Descartar'));
    fireEvent.change(screen.getByLabelText('Nota interna (obligatoria)'), { target: { value: 'x' } });
    fireEvent.click(screen.getAllByText('Descartar').at(-1)!);
    expect(await screen.findByText(/El caso cambió/)).toBeTruthy();
    await waitFor(() => expect(screen.getByText('Descartado')).toBeTruthy());
  });
});
