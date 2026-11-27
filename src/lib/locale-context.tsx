import { createContext, useContext } from 'react';
import type { Locale } from '@/types/timeline';

/**
 * Language of the page the ledger island is rendered on. Comes from the URL
 * (/en/ or /bn/) via LedgerApp's prop, so the server render and the browser
 * agree. (The zustand store can't do this: during server rendering it always
 * reports its initial state.)
 */
export const LocaleContext = createContext<Locale>('en');

export function useLocale(): Locale {
  return useContext(LocaleContext);
}
