import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { type Locale, type MacroDomain } from '@/types/timeline';
import { PREFS_STORAGE_KEY } from '@/lib/prefs';
import { EPOCH_BANDS } from '@/data/timeline-events';

export type Theme = 'light' | 'dark';


interface TimelineState {
  locale: Locale;
  theme: Theme;
  activeEpochId: string | null;
  selectedDomain: MacroDomain | null;
  searchQuery: string;
  inspectItemId: string | null;
  isNavbarCollapsed: boolean;
  isAboutOpen: boolean;
  expandedRowIds: Record<string, boolean>;

  // Actions
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  setActiveEpochId: (id: string | null) => void;
  setSelectedDomain: (domain: MacroDomain | null) => void;
  setSearchQuery: (query: string) => void;
  setInspectItemId: (id: string | null) => void;
  setIsNavbarCollapsed: (collapsed: boolean) => void;
  setIsAboutOpen: (open: boolean) => void;
  toggleRowExpanded: (id: string) => void;
  expandAllRows: (ids: string[]) => void;
  collapseAllRows: () => void;
}

export const useTimelineStore = create<TimelineState>()(
  persist(
    (set, get) => ({
      // In the browser the page's <html lang> (set from the URL) is the truth.
      // Server renders set it explicitly per page (see LedgerApp).
      locale:
        typeof document !== 'undefined' && document.documentElement.lang === 'bn' ? 'bn' : 'en',
      theme: 'dark', // Default to the newly implemented archival matte dark mode
      activeEpochId: EPOCH_BANDS[0]?.id ?? null,
      selectedDomain: null,
      searchQuery: '',
      inspectItemId: null,
      isNavbarCollapsed: false,
      isAboutOpen: false,
      expandedRowIds: {},

      // The language lives in the URL (/en/, /bn/): switching saves the
      // preference, then navigates to the other language's ledger.
      setLocale: (locale) => {
        if (locale === get().locale) return;
        set({ locale });
        if (typeof window !== 'undefined') window.location.assign(`/${locale}/`);
      },
      toggleLocale: () => get().setLocale(get().locale === 'en' ? 'bn' : 'en'),
      setTheme: (theme) => set({ theme }),
      toggleTheme: () => set((state) => ({ theme: state.theme === 'light' ? 'dark' : 'light' })),
      setActiveEpochId: (id) => set({ activeEpochId: id }),
      setSelectedDomain: (domain) => set({ selectedDomain: domain }),
      setSearchQuery: (query) => set({ searchQuery: query }),
      setInspectItemId: (id) => set({ inspectItemId: id }),
      setIsNavbarCollapsed: (collapsed) => set({ isNavbarCollapsed: collapsed }),
      setIsAboutOpen: (open) => set({ isAboutOpen: open }),

      toggleRowExpanded: (id) =>
        set((state) => ({
          expandedRowIds: {
            ...state.expandedRowIds,
            [id]: !state.expandedRowIds[id],
          },
        })),
      expandAllRows: (ids) =>
        set(() => {
          const next: Record<string, boolean> = {};
          ids.forEach((id) => {
            next[id] = true;
          });
          return { expandedRowIds: next };
        }),
      collapseAllRows: () => set({ expandedRowIds: {} }),
    }),
    {
      name: PREFS_STORAGE_KEY,
      // window.localStorage throws on the server, which createJSONStorage treats as "no storage".
      storage: createJSONStorage(() => window.localStorage),
      partialize: (state) => ({ locale: state.locale, theme: state.theme }),
      // The saved locale is only read by the root redirect; on a language page
      // the URL wins, so restoring preferences only restores the theme.
      merge: (persisted, current) => ({
        ...current,
        theme: (persisted as Partial<TimelineState> | undefined)?.theme ?? current.theme,
      }),
      // Rehydrated manually after mount so server and client first render match.
      skipHydration: true,
    },
  ),
);
