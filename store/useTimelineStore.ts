import { create } from 'zustand';
import { Locale, Category } from '@/types/timeline';

export type Theme = 'light' | 'dark';

interface TimelineState {
  locale: Locale;
  theme: Theme;
  activeEpochId: string | null;
  selectedCategory: Category | null;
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
  setSelectedCategory: (category: Category | null) => void;
  setSearchQuery: (query: string) => void;
  setInspectItemId: (id: string | null) => void;
  setIsNavbarCollapsed: (collapsed: boolean) => void;
  setIsAboutOpen: (open: boolean) => void;
  toggleRowExpanded: (id: string) => void;
  expandAllRows: (ids: string[]) => void;
  collapseAllRows: () => void;
}

export const useTimelineStore = create<TimelineState>((set) => ({
  locale: 'en',
  theme: 'dark', // Default to the newly implemented archival matte dark mode
  activeEpochId: 'epoch-lithic',
  selectedCategory: null,
  searchQuery: '',
  inspectItemId: null,
  isNavbarCollapsed: false,
  isAboutOpen: false,
  expandedRowIds: {},

  setLocale: (locale) => set({ locale }),
  toggleLocale: () =>
    set((state) => ({ locale: state.locale === 'en' ? 'bn' : 'en' })),
  setTheme: (theme) => set({ theme }),
  toggleTheme: () =>
    set((state) => ({ theme: state.theme === 'light' ? 'dark' : 'light' })),
  setActiveEpochId: (id) => set({ activeEpochId: id }),
  setSelectedCategory: (category) => set({ selectedCategory: category }),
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
}));
