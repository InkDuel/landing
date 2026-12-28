'use client';

import { useState } from 'react';

import { SearchIcon } from '@/components/ink/icons';

import { useCompact } from './compact';
import { StudioIconButton } from './studio-ui';

/** The yellow action at the size of a phone's toolbar. */
export const compactAddClass = 'max-md:min-h-11 max-md:px-3.5 max-md:py-1.5 max-md:text-[16px]';

/**
 * Search and filters behind one button on a phone, so a list starts with its
 * first item. They stay open while something is filtered: a hidden filter
 * would make items look lost. On wide screens they are always in sight.
 */
export function useCompactFilters(filtered: boolean, label: string) {
  const compact = useCompact();
  const [open, setOpen] = useState(false);
  const shown = !compact || open || filtered;
  const button = compact ? (
    <StudioIconButton label={label} aria-expanded={shown} pressed={shown} disabled={filtered} onClick={() => setOpen((v) => !v)}>
      <SearchIcon size={20} />
    </StudioIconButton>
  ) : null;
  return { shown, button };
}
