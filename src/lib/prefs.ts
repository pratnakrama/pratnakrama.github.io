// localStorage key for persisted reader preferences (locale, theme).
// Shared by the zustand store and the pre-hydration script in app/layout.tsx.
export const PREFS_STORAGE_KEY = 'pratnakrama-prefs';

// Which reading view the reader chose last ("simple" or "ledger"); the site
// root uses it to decide where to send returning readers.
export const VIEW_STORAGE_KEY = 'pratnakrama-view';
