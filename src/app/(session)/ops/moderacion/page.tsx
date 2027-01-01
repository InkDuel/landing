'use client';

import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';

import { ModerationCaseReview, ModerationQueue } from '@/components/session/moderation-queue';
import { RequireSession, SessionPage } from '@/components/session/session-page';

// Operator only (the backend answers 404 to everyone else). Not linked from
// anywhere: the Discord alert points here, with the case in the address.
export default function ModerationPage() {
  return (
    <SessionPage context="product" width="reading">
      <Suspense>
        <RequireSession>
          <Moderation />
        </RequireSession>
      </Suspense>
    </SessionPage>
  );
}

function Moderation() {
  const caseId = useSearchParams().get('caso') ?? '';
  return caseId ? <ModerationCaseReview key={caseId} caseId={caseId} /> : <ModerationQueue />;
}
