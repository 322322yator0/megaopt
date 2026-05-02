'use client';

import { useState } from 'react';
import { HeartIcon } from '@phosphor-icons/react/dist/ssr';

export function FavoriteButton() {
  const [active, setActive] = useState(false);
  return (
    <button
      onClick={(e) => { e.preventDefault(); e.stopPropagation(); setActive((v) => !v); }}
      aria-label="В избранное"
      className={`absolute top-2.5 right-2.5 w-8 h-8 rounded-lg bg-white border flex items-center justify-center transition-colors ${active ? 'border-copper text-copper' : 'border-cream-400 text-muted-400 hover:text-copper hover:border-copper'}`}
    >
      <HeartIcon size={14} weight={active ? 'fill' : 'regular'} />
    </button>
  );
}