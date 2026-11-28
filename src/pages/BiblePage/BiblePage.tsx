import { useEffect, useState } from 'react';
import {
  Alert, Box, Button, IconButton, Tab, Tabs, Tooltip, Typography,
} from '@mui/material';
import { Add, ChevronLeft, ChevronRight, Close, FormatSize, MenuBook } from '@mui/icons-material';
import { useTranslation } from 'react-i18next';
import { bookName, nextChapter, prevChapter } from '../../bible/canon';
import { activeProvider } from '../../bible/versions';
import { DEFAULT_REF, useBibleTabs } from '../../bible/tabsStore';
import { BibleNavigator } from './BibleNavigator';
import { BiblePassage } from './BiblePassage';

export function BiblePage() {
  const { t, i18n } = useTranslation();
  const { tabs, activeId, fontScale, openTab, closeTab, setActive, goTo, step, setFontScale } = useBibleTabs();
  const [navOpen, setNavOpen] = useState(false);
  const [navMode, setNavMode] = useState<'replace' | 'new'>('replace');
  const [available, setAvailable] = useState<boolean | null>(null);

  const active = tabs.find(x => x.id === activeId) ?? null;

  useEffect(() => { activeProvider.isAvailable().then(setAvailable); }, []);
  useEffect(() => { if (tabs.length === 0) openTab(DEFAULT_REF); }, [tabs.length, openTab]);

  const openNavigator = (mode: 'replace' | 'new') => { setNavMode(mode); setNavOpen(true); };
  const tabLabel = (bookId: string, chapter: number) => `${bookName(bookId, i18n.language)} ${chapter}`;

  const getVerseCount = async (bookId: string, chapter: number) => {
    const verses = await activeProvider.getChapter(bookId, chapter);
    return verses ? verses.length : null;
  };

  return (
    <Box sx={{ maxWidth: 720, mx: 'auto' }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
        <MenuBook color="primary" />
        <Typography variant="h5" component="h1" sx={{ flexGrow: 1 }}>{t('bible.title')}</Typography>
        <Typography variant="caption" color="text.secondary">{activeProvider.version.abbreviation}</Typography>
        <Tooltip title={t('bible.fontSmaller')}>
          <span><IconButton size="small" onClick={() => setFontScale(fontScale - 0.1)} aria-label={t('bible.fontSmaller')}><FormatSize fontSize="small" /></IconButton></span>
        </Tooltip>
        <Tooltip title={t('bible.fontLarger')}>
          <span><IconButton size="small" onClick={() => setFontScale(fontScale + 0.1)} aria-label={t('bible.fontLarger')}><FormatSize /></IconButton></span>
        </Tooltip>
      </Box>

      {available === false && (
        <Alert severity="info" sx={{ mb: 2 }}>{t('bible.notInstalled')}</Alert>
      )}

      <Box sx={{ display: 'flex', alignItems: 'center', borderBottom: 1, borderColor: 'divider' }}>
        <Tabs
          value={active?.id ?? false}
          onChange={(_, v) => setActive(v)}
          variant="scrollable"
          scrollButtons="auto"
          allowScrollButtonsMobile
          sx={{ flexGrow: 1, minHeight: 40 }}
        >
          {tabs.map(tab => (
            <Tab
              key={tab.id}
              value={tab.id}
              sx={{ minHeight: 40, py: 0, textTransform: 'none' }}
              label={
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  {tabLabel(tab.bookId, tab.chapter)}
                  <Box
                    component="span"
                    role="button"
                    tabIndex={0}
                    aria-label={t('bible.closeTab')}
                    onClick={e => { e.stopPropagation(); closeTab(tab.id); }}
                    onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.stopPropagation(); closeTab(tab.id); } }}
                    sx={{ display: 'inline-flex', borderRadius: '50%', '&:hover': { bgcolor: 'action.hover' } }}
                  >
                    <Close sx={{ fontSize: 16 }} />
                  </Box>
                </Box>
              }
            />
          ))}
        </Tabs>
        <Tooltip title={t('bible.newTab')}>
          <IconButton onClick={() => openNavigator('new')} aria-label={t('bible.newTab')}><Add /></IconButton>
        </Tooltip>
      </Box>

      <Box sx={{ display: 'flex', gap: 1, my: 1.5 }}>
        <Button variant="outlined" size="small" startIcon={<MenuBook />} onClick={() => openNavigator('replace')} disabled={!active}>
          {t('bible.navigate')}
        </Button>
      </Box>

      {active && (
        <>
          <BiblePassage key={active.id} tab={active} provider={activeProvider} fontScale={fontScale} />

          <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 3 }}>
            <Button startIcon={<ChevronLeft />} disabled={!prevChapter(active)} onClick={() => step(-1)}>
              {t('bible.prev')}
            </Button>
            <Button endIcon={<ChevronRight />} disabled={!nextChapter(active)} onClick={() => step(1)}>
              {t('bible.next')}
            </Button>
          </Box>
        </>
      )}

      <Typography variant="caption" color="text.secondary" display="block" sx={{ mt: 3 }}>
        {activeProvider.version.name}. {activeProvider.version.copyright}
      </Typography>

      <BibleNavigator
        open={navOpen}
        onClose={() => setNavOpen(false)}
        getVerseCount={getVerseCount}
        onSelect={ref => (navMode === 'new' ? openTab(ref) : goTo(ref))}
      />
    </Box>
  );
}
