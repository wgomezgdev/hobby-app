import { useMemo, useState } from 'react';
import {
  Box, Button, Dialog, DialogContent, DialogTitle, IconButton, InputAdornment,
  List, ListItemButton, ListItemText, TextField, ToggleButton, ToggleButtonGroup, Typography,
} from '@mui/material';
import { ArrowBack, Close, Search } from '@mui/icons-material';
import { useTranslation } from 'react-i18next';
import { BOOKS, bookName, getBook, type Testament } from '../../bible/canon';

interface Props {
  open: boolean;
  onClose: () => void;
  /** Called with the chosen passage; verse is optional. */
  onSelect: (ref: { bookId: string; chapter: number; verse?: number }) => void;
  /** Number of verses of a chapter when known, to offer the verse step. */
  getVerseCount: (bookId: string, chapter: number) => Promise<number | null>;
  /** Language used for book names (the language of the version being read). */
  language: string;
}

type Step = 'book' | 'chapter' | 'verse';

const normalize = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

export function BibleNavigator({ open, onClose, onSelect, getVerseCount, language }: Props) {
  const { t } = useTranslation();
  const lang = language;
  const [step, setStep] = useState<Step>('book');
  const [testament, setTestament] = useState<Testament>('OT');
  const [query, setQuery] = useState('');
  const [bookId, setBookId] = useState<string | null>(null);
  const [chapter, setChapter] = useState<number | null>(null);
  const [verseCount, setVerseCount] = useState<number | null>(null);

  const reset = () => { setStep('book'); setQuery(''); setBookId(null); setChapter(null); setVerseCount(null); };
  const close = () => { onClose(); reset(); };

  const q = normalize(query.trim());
  const books = useMemo(() => BOOKS.filter(b =>
    q ? normalize(b.es).includes(q) || normalize(b.en).includes(q) : b.testament === testament,
  ), [q, testament]);

  const book = bookId ? getBook(bookId) : undefined;

  const pickChapter = async (n: number) => {
    if (!bookId) return;
    setChapter(n);
    const count = await getVerseCount(bookId, n);
    setVerseCount(count);
    setStep('verse');
  };

  const finish = (verse?: number) => {
    if (!bookId || !chapter) return;
    onSelect({ bookId, chapter, verse });
    close();
  };

  const back = () => {
    if (step === 'verse') setStep('chapter');
    else if (step === 'chapter') setStep('book');
  };

  const title = step === 'book'
    ? t('bible.nav.book')
    : step === 'chapter' && book
      ? bookName(book.id, lang)
      : book ? `${bookName(book.id, lang)} ${chapter}` : '';

  return (
    <Dialog open={open} onClose={close} fullWidth maxWidth="xs" scroll="paper">
      <DialogTitle sx={{ display: 'flex', alignItems: 'center', gap: 1, pr: 1 }}>
        {step !== 'book' && (
          <IconButton size="small" onClick={back} aria-label={t('bible.nav.back')}><ArrowBack /></IconButton>
        )}
        <Box sx={{ flexGrow: 1 }}>{title}</Box>
        <IconButton size="small" onClick={close} aria-label={t('bible.nav.close')}><Close /></IconButton>
      </DialogTitle>

      <DialogContent dividers sx={{ p: step === 'book' ? 0 : 2 }}>
        {step === 'book' && (
          <>
            <Box sx={{ p: 2, pb: 1 }}>
              <TextField
                size="small" fullWidth value={query} onChange={e => setQuery(e.target.value)}
                placeholder={t('bible.nav.search')}
                InputProps={{ startAdornment: <InputAdornment position="start"><Search fontSize="small" /></InputAdornment> }}
              />
              {!q && (
                <ToggleButtonGroup
                  exclusive fullWidth size="small" value={testament} sx={{ mt: 1.5 }}
                  onChange={(_, v) => v && setTestament(v)}
                >
                  <ToggleButton value="OT">{t('bible.nav.oldTestament')}</ToggleButton>
                  <ToggleButton value="NT">{t('bible.nav.newTestament')}</ToggleButton>
                </ToggleButtonGroup>
              )}
            </Box>
            <List dense disablePadding>
              {books.map(b => (
                <ListItemButton key={b.id} onClick={() => { setBookId(b.id); setStep('chapter'); }}>
                  <ListItemText primary={bookName(b.id, lang)} secondary={t('bible.nav.chaptersCount', { count: b.chapters })} />
                </ListItemButton>
              ))}
              {books.length === 0 && (
                <Typography color="text.secondary" sx={{ p: 2 }}>{t('bible.nav.noResults')}</Typography>
              )}
            </List>
          </>
        )}

        {step === 'chapter' && book && (
          <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 1 }}>
            {Array.from({ length: book.chapters }, (_, i) => i + 1).map(n => (
              <Button key={n} variant="outlined" size="small" onClick={() => pickChapter(n)} sx={{ minWidth: 0 }}>
                {n}
              </Button>
            ))}
          </Box>
        )}

        {step === 'verse' && (
          <>
            <Button fullWidth variant="contained" sx={{ mb: 2 }} onClick={() => finish()}>
              {t('bible.nav.wholeChapter')}
            </Button>
            {verseCount ? (
              <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 1 }}>
                {Array.from({ length: verseCount }, (_, i) => i + 1).map(n => (
                  <Button key={n} variant="outlined" size="small" onClick={() => finish(n)} sx={{ minWidth: 0, px: 0 }}>
                    {n}
                  </Button>
                ))}
              </Box>
            ) : (
              <Typography color="text.secondary" variant="body2">{t('bible.nav.versesUnavailable')}</Typography>
            )}
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
