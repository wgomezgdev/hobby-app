import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { isValidRef, nextChapter, prevChapter, type ChapterRef } from './canon';
import { isKnownVersion } from './versions';

export const FALLBACK_VERSION = 'rv1909';

export interface BibleTab extends ChapterRef {
  id: string;
  /** Each tab can show a different version (parallel reading). */
  versionId: string;
  /** Verse to highlight/scroll to when the tab is shown. */
  verse?: number;
}

export const MAX_TABS = 12;

interface BibleTabsState {
  tabs: BibleTab[];
  activeId: string | null;
  fontScale: number;
  /** Fallback version for new tabs when there is no active tab (last one chosen). */
  versionId: string;
  openTab: (ref: ChapterRef & { verse?: number; versionId?: string }) => void;
  /** Change the version of the active tab (and the default for new tabs). */
  setVersion: (versionId: string) => void;
  closeTab: (id: string) => void;
  setActive: (id: string) => void;
  /** Replace the passage of the active tab (opens one if none). */
  goTo: (ref: ChapterRef & { verse?: number }) => void;
  step: (dir: 1 | -1) => void;
  setFontScale: (scale: number) => void;
}

const DEFAULT_REF: ChapterRef = { bookId: 'JHN', chapter: 1 };

let counter = 0;
const newId = () => `t${Date.now().toString(36)}${(counter++).toString(36)}`;

export function createTab(ref: ChapterRef & { verse?: number; versionId?: string }): BibleTab {
  return {
    id: newId(), bookId: ref.bookId, chapter: ref.chapter, verse: ref.verse,
    versionId: isKnownVersion(ref.versionId) ? ref.versionId : FALLBACK_VERSION,
  };
}

export const useBibleTabs = create<BibleTabsState>()(
  persist(
    (set, get) => ({
      tabs: [],
      activeId: null,
      fontScale: 1,
      versionId: FALLBACK_VERSION,

      setVersion: versionId => {
        if (!isKnownVersion(versionId)) return;
        const { tabs, activeId } = get();
        set({
          versionId,
          tabs: tabs.map(t => (t.id === activeId ? { ...t, versionId } : t)),
        });
      },

      openTab: ref => {
        if (!isValidRef(ref)) return;
        const { tabs } = get();
        if (tabs.length >= MAX_TABS) {
          // Reuse the active tab instead of growing without bound.
          get().goTo(ref);
          return;
        }
        const current = tabs.find(t => t.id === get().activeId);
        const tab = createTab({ ...ref, versionId: ref.versionId ?? current?.versionId ?? get().versionId });
        set({ tabs: [...tabs, tab], activeId: tab.id });
      },

      closeTab: id => {
        const { tabs, activeId } = get();
        const idx = tabs.findIndex(t => t.id === id);
        if (idx < 0) return;
        const next = tabs.filter(t => t.id !== id);
        let nextActive = activeId;
        if (activeId === id) nextActive = next[Math.min(idx, next.length - 1)]?.id ?? null;
        set({ tabs: next, activeId: nextActive });
      },

      setActive: id => {
        if (get().tabs.some(t => t.id === id)) set({ activeId: id });
      },

      goTo: ref => {
        if (!isValidRef(ref)) return;
        const { tabs, activeId } = get();
        if (!activeId || !tabs.some(t => t.id === activeId)) {
          get().openTab(ref);
          return;
        }
        set({
          tabs: tabs.map(t => (t.id === activeId
            ? { ...t, bookId: ref.bookId, chapter: ref.chapter, verse: ref.verse }
            : t)),
        });
      },

      step: dir => {
        const { tabs, activeId } = get();
        const tab = tabs.find(t => t.id === activeId);
        if (!tab) return;
        const target = dir === 1 ? nextChapter(tab) : prevChapter(tab);
        if (target) get().goTo(target);
      },

      setFontScale: scale => set({ fontScale: Math.min(1.6, Math.max(0.8, scale)) }),
    }),
    {
      name: 'reading-pal.bible.tabs',
      version: 2,
      storage: createJSONStorage(() => localStorage),
      partialize: s => ({ tabs: s.tabs, activeId: s.activeId, fontScale: s.fontScale, versionId: s.versionId }),
      // Drop anything that no longer validates (corrupt or edited storage).
      merge: (persisted, current) => {
        const p = persisted as Partial<BibleTabsState> | undefined;
        const tabs = (p?.tabs ?? [])
          .filter(t => t && typeof t.id === 'string' && isValidRef(t))
          // v1 tabs had no version: they were all Reina-Valera 1909.
          .map(t => ({ ...t, versionId: isKnownVersion(t.versionId) ? t.versionId : FALLBACK_VERSION }))
          .slice(0, MAX_TABS);
        const versionId = isKnownVersion(p?.versionId) ? p.versionId : FALLBACK_VERSION;
        const activeId = tabs.some(t => t.id === p?.activeId) ? (p!.activeId as string) : tabs[0]?.id ?? null;
        const fontScale = typeof p?.fontScale === 'number' ? Math.min(1.6, Math.max(0.8, p.fontScale)) : 1;
        return { ...current, tabs, activeId, fontScale, versionId };
      },
    },
  ),
);

export { DEFAULT_REF };
