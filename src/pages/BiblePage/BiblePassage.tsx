import { useEffect, useRef, useState } from 'react';
import { Alert, Box, Button, CircularProgress, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { bookName } from '../../bible/canon';
import type { BibleTextProvider } from '../../bible/provider';
import type { BibleTab } from '../../bible/tabsStore';

interface Props {
  tab: BibleTab;
  provider: BibleTextProvider;
  fontScale: number;
}

type State = { status: 'loading' } | { status: 'error' } | { status: 'ready'; verses: string[] };

export function BiblePassage({ tab, provider, fontScale }: Props) {
  const { t } = useTranslation();
  const [state, setState] = useState<State>({ status: 'loading' });
  const [attempt, setAttempt] = useState(0);
  const verseRefs = useRef<Record<number, HTMLElement | null>>({});

  useEffect(() => {
    let cancelled = false;
    setState({ status: 'loading' });
    provider.getChapter(tab.bookId, tab.chapter).then(verses => {
      if (cancelled) return;
      setState(verses ? { status: 'ready', verses } : { status: 'error' });
    });
    return () => { cancelled = true; };
  }, [provider, tab.bookId, tab.chapter, attempt]);

  useEffect(() => {
    if (state.status === 'ready' && tab.verse) {
      verseRefs.current[tab.verse]?.scrollIntoView({ block: 'center' });
    } else if (state.status === 'ready') {
      window.scrollTo({ top: 0 });
    }
  }, [state.status, tab.bookId, tab.chapter, tab.verse]);

  if (state.status === 'loading') {
    return <Box sx={{ textAlign: 'center', py: 6 }}><CircularProgress size={28} /></Box>;
  }
  if (state.status === 'error') {
    return (
      <Alert severity="warning" action={<Button color="inherit" size="small" onClick={() => setAttempt(a => a + 1)}>{t('bible.retry')}</Button>}>
        {t('bible.loadError')}
      </Alert>
    );
  }

  return (
    <Box>
      <Typography variant="h6" component="h2" sx={{ mb: 1.5 }}>
        {bookName(tab.bookId, provider.version.language)} {tab.chapter}
      </Typography>
      <Box sx={{ fontSize: `${fontScale}rem`, lineHeight: 1.8 }}>
        {state.verses.map((text, i) => {
          const n = i + 1;
          if (!text) return null;
          const highlighted = tab.verse === n;
          return (
            <Typography
              key={n}
              component="p"
              ref={(el: HTMLElement | null) => { verseRefs.current[n] = el; }}
              sx={{
                fontSize: 'inherit', lineHeight: 'inherit', m: 0, mb: 0.75, px: 0.5, borderRadius: 1,
                bgcolor: highlighted ? 'action.selected' : 'transparent',
              }}
            >
              <Box component="sup" sx={{ color: 'primary.main', fontWeight: 700, fontSize: '0.65em', mr: 0.5 }}>{n}</Box>
              {text}
            </Typography>
          );
        })}
      </Box>
    </Box>
  );
}
