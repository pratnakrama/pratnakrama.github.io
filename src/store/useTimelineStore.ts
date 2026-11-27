import { create } from 'zustand';
import type { MacroDomain } from '@/types/timeline';
import { EPOCH_BANDS } from '@/data/timeline-events';

/**
 * State for the interactive ledger only. Language comes from the URL
 * (LocaleContext) and the theme is owned by the site header, so neither is
 * stored here and nothing in this store is persisted.
 */
interface TimelineState {
  activeEpochId: string | null;
  selectedDomain: MacroDomain | null;
  searchQuery: string;
  inspectItemId: string | null;
  isAboutOpen: boolean;
  expandedRowIds: Record<string, boolean>;

  setActiveEpochId: (id: string | null) => void;
  setSelectedDomain: (domain: MacroDomain | null) => void;
  setSearchQuery: (query: string) => void;
  setInspectItemId: (id: string | null) => void;
  setIsAboutOpen: (open: boolean) => void;
  toggleRowExpanded: (id: string) => void;
  expandAllRows: (ids: string[]) => void;
  collapseAllRows: () => void;
}

export const useTimelineStore = create<TimelineState>()((set) => ({
  activeEpochId: EPOCH_BANDS[0]?.id ?? null,
  selectedDomain: null,
  searchQuery: '',
  inspectItemId: null,
  isAboutOpen: false,
  expandedRowIds: {},

  setActiveEpochId: (id) => set({ activeEpochId: id }),
  setSelectedDomain: (domain) => set({ selectedDomain: domain }),
  setSearchQuery: (query) => set({ searchQuery: query }),
  setInspectItemId: (id) => set({ inspectItemId: id }),
  setIsAboutOpen: (open) => set({ isAboutOpen: open }),
  toggleRowExpanded: (id) =>
    set((state) => ({ expandedRowIds: { ...state.expandedRowIds, [id]: !state.expandedRowIds[id] } })),
  expandAllRows: (ids) => set({ expandedRowIds: Object.fromEntries(ids.map((id) => [id, true])) }),
  collapseAllRows: () => set({ expandedRowIds: {} }),
}));
