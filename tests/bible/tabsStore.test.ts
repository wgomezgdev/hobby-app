import { beforeEach, describe, expect, it } from 'vitest';
import { MAX_TABS, useBibleTabs } from '../../src/bible/tabsStore';

const reset = () => useBibleTabs.setState({ tabs: [], activeId: null, fontScale: 1 });

describe('bible tabs store', () => {
  beforeEach(reset);

  it('opens tabs and activates the newest', () => {
    const s = useBibleTabs.getState();
    s.openTab({ bookId: 'JHN', chapter: 3 });
    s.openTab({ bookId: 'PSA', chapter: 23 });
    const { tabs, activeId } = useBibleTabs.getState();
    expect(tabs).toHaveLength(2);
    expect(activeId).toBe(tabs[1].id);
  });

  it('ignores invalid references', () => {
    useBibleTabs.getState().openTab({ bookId: 'JHN', chapter: 99 });
    expect(useBibleTabs.getState().tabs).toHaveLength(0);
  });

  it('goTo replaces the active tab only', () => {
    const s = useBibleTabs.getState();
    s.openTab({ bookId: 'GEN', chapter: 1 });
    s.openTab({ bookId: 'EXO', chapter: 1 });
    s.goTo({ bookId: 'ROM', chapter: 8, verse: 28 });
    const { tabs } = useBibleTabs.getState();
    expect(tabs[0]).toMatchObject({ bookId: 'GEN', chapter: 1 });
    expect(tabs[1]).toMatchObject({ bookId: 'ROM', chapter: 8, verse: 28 });
  });

  it('closing the active tab activates a neighbour; closing the last leaves none', () => {
    const s = useBibleTabs.getState();
    s.openTab({ bookId: 'GEN', chapter: 1 });
    s.openTab({ bookId: 'EXO', chapter: 1 });
    const [a, b] = useBibleTabs.getState().tabs;
    s.closeTab(b.id);
    expect(useBibleTabs.getState().activeId).toBe(a.id);
    s.closeTab(a.id);
    expect(useBibleTabs.getState()).toMatchObject({ tabs: [], activeId: null });
  });

  it('step moves the active tab across chapters and clears the verse', () => {
    const s = useBibleTabs.getState();
    s.openTab({ bookId: 'GEN', chapter: 50, verse: 3 });
    s.step(1);
    expect(useBibleTabs.getState().tabs[0]).toMatchObject({ bookId: 'EXO', chapter: 1, verse: undefined });
  });

  it('caps the number of tabs by reusing the active one', () => {
    const s = useBibleTabs.getState();
    for (let i = 1; i <= MAX_TABS + 3; i++) s.openTab({ bookId: 'PSA', chapter: i });
    const { tabs, activeId } = useBibleTabs.getState();
    expect(tabs).toHaveLength(MAX_TABS);
    expect(tabs.find(t => t.id === activeId)?.chapter).toBe(MAX_TABS + 3);
  });

  it('clamps font scale', () => {
    useBibleTabs.getState().setFontScale(5);
    expect(useBibleTabs.getState().fontScale).toBe(1.6);
    useBibleTabs.getState().setFontScale(0);
    expect(useBibleTabs.getState().fontScale).toBe(0.8);
  });
});

describe('bible versions per tab', () => {
  beforeEach(() => useBibleTabs.setState({ tabs: [], activeId: null, fontScale: 1, versionId: 'rv1909' }));

  it('new tabs inherit the active tab version', () => {
    const s = useBibleTabs.getState();
    s.openTab({ bookId: 'JHN', chapter: 1, versionId: 'kjv' });
    s.openTab({ bookId: 'JHN', chapter: 2 });
    expect(useBibleTabs.getState().tabs.map(t => t.versionId)).toEqual(['kjv', 'kjv']);
  });

  it('setVersion changes only the active tab and the default', () => {
    const s = useBibleTabs.getState();
    s.openTab({ bookId: 'GEN', chapter: 1 });
    s.openTab({ bookId: 'EXO', chapter: 1 });
    s.setVersion('web');
    const { tabs, versionId } = useBibleTabs.getState();
    expect(tabs.map(t => t.versionId)).toEqual(['rv1909', 'web']);
    expect(versionId).toBe('web');
  });

  it('rejects unknown versions', () => {
    const s = useBibleTabs.getState();
    s.openTab({ bookId: 'GEN', chapter: 1 });
    s.setVersion('nope');
    expect(useBibleTabs.getState().tabs[0].versionId).toBe('rv1909');
    s.openTab({ bookId: 'GEN', chapter: 2, versionId: 'nope' });
    expect(useBibleTabs.getState().tabs[1].versionId).toBe('rv1909');
  });

  it('goTo keeps the tab version', () => {
    const s = useBibleTabs.getState();
    s.openTab({ bookId: 'GEN', chapter: 1, versionId: 'asv' });
    s.goTo({ bookId: 'PSA', chapter: 1 });
    expect(useBibleTabs.getState().tabs[0].versionId).toBe('asv');
  });
});
