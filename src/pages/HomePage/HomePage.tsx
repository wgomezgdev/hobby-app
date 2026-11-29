import { useState } from 'react';
import { Avatar, Box, ButtonBase, Button, Card, CardActionArea, Skeleton, Typography } from '@mui/material';
import { Add, AutoStories, ChevronRight, MenuBook } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useHomeData } from '../../hooks/useHomeData';
import { useAllRatings } from '../../hooks/useRatings';
import { StarRating } from '../../components/StarRating/StarRating';
import { useAuth } from '../../hooks/useAuth';
import { useLibraryUiStore } from '../../stores/libraryUiStore';
import type { Book, BookStatus } from '../../types/entities';

const RECENT_LIMIT = 10;

const sectionTitleSx = {
  fontWeight: 600,
  letterSpacing: '0.06em',
  textTransform: 'uppercase' as const,
  color: 'text.secondary',
};

function Cover({ book, width, height }: { book: Book; width: number; height: number }) {
  const [imgError, setImgError] = useState(false);
  if (book.cover && !imgError) {
    return (
      <Box
        component="img"
        src={book.cover}
        alt={book.title}
        onError={() => setImgError(true)}
        sx={{ width, height, objectFit: 'cover', borderRadius: 1, flexShrink: 0, boxShadow: '0 3px 8px rgba(45,22,0,0.18)' }}
      />
    );
  }
  return (
    <Box
      role="img"
      aria-label={book.title}
      sx={{ width, height, bgcolor: 'background.default', border: '1px solid #F1E1D1', borderRadius: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}
    >
      <AutoStories sx={{ color: 'text.secondary', fontSize: Math.min(width, height) / 2.4 }} />
    </Box>
  );
}

function ProgressBar({ value, height, label }: { value: number; height: number; label: string }) {
  const pct = Math.max(0, Math.min(100, Math.round(value)));
  return (
    <Box
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={pct}
      sx={{ height, borderRadius: `${height / 2}px`, bgcolor: '#F1E1D1', overflow: 'hidden' }}
    >
      <Box sx={{ width: `${pct}%`, height: '100%', bgcolor: 'primary.main', borderRadius: `${height / 2}px` }} />
    </Box>
  );
}

export function HomePage() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const data = useHomeData();
  const ratings = useAllRatings();
  const { user } = useAuth();
  const setFilter = useLibraryUiStore(s => s.setFilter);

  const h = new Date().getHours();
  const greetingKey = h >= 5 && h < 12 ? 'home.greeting.morning'
    : h >= 12 && h < 20 ? 'home.greeting.afternoon'
    : 'home.greeting.evening';

  const ratingsMap = new Map((ratings ?? []).map(r => [r.bookId, r.stars]));

  if (!data) {
    return (
      <Box sx={{ p: 1 }} role="status" aria-label={t('home.myLibrary')}>
        <Skeleton width="40%" height={20} />
        <Skeleton width="60%" height={40} sx={{ mb: 2 }} />
        <Skeleton variant="rounded" height={230} sx={{ mb: 1.5, borderRadius: 3 }} />
        <Skeleton variant="rounded" height={80} sx={{ mb: 3, borderRadius: 2 }} />
        <Skeleton variant="rounded" height={64} sx={{ mb: 1.5, borderRadius: 2 }} />
        <Skeleton variant="rounded" height={64} sx={{ borderRadius: 2 }} />
      </Box>
    );
  }

  const { readingCount, finishedCount, pendingCount, readingBooks, finishedBooks } = data;
  const [hero, ...otherReading] = readingBooks;
  const recent = finishedBooks.slice(0, RECENT_LIMIT);
  const goLibrary = (filter: BookStatus) => { setFilter(filter); navigate('/library'); };

  return (
    <Box sx={{ pb: 2 }}>
      {/* Header */}
      <Box component="header" sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
        <Box sx={{ flexGrow: 1, minWidth: 0 }}>
          <Typography variant="body2" color="text.secondary">{t(greetingKey)}</Typography>
          <Typography variant="h1" sx={{ fontSize: '1.875rem', lineHeight: 1.2, fontWeight: 700 }}>
            {t('home.myLibrary')}
          </Typography>
        </Box>
        <ButtonBase
          onClick={() => navigate('/profile')}
          aria-label={t('home.profileAria')}
          sx={{ borderRadius: '50%', width: 44, height: 44 }}
        >
          <Avatar
            src={user?.photoURL ?? undefined}
            alt=""
            sx={{ bgcolor: 'primary.main', width: 44, height: 44, fontWeight: 700 }}
          >
            {user?.displayName?.[0] ?? 'RP'}
          </Avatar>
        </ButtonBase>
      </Box>

      {/* Continue reading */}
      <Box component="section" aria-labelledby="home-continue" sx={{ mb: 3 }}>
        <Typography id="home-continue" component="h2" variant="body2" sx={{ ...sectionTitleSx, mb: 1.5 }}>
          {t('home.continueReading')}
        </Typography>

        {hero ? (
          <Card sx={{ borderRadius: 3, p: 2, mb: 1.5 }}>
            <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
              <Cover book={hero} width={96} height={144} />
              <Box sx={{ flexGrow: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                <Typography component="h3" variant="h6" sx={{ fontWeight: 700, lineHeight: 1.3 }}>{hero.title}</Typography>
                <Typography variant="body2" color="text.secondary">{hero.author}</Typography>
                <Box sx={{ mt: 'auto', display: 'flex', alignItems: 'baseline', gap: 0.75, flexWrap: 'wrap' }}>
                  <Typography sx={{ fontSize: '2rem', fontWeight: 700, lineHeight: 1.1, color: 'primary.main' }}>
                    {Math.round(hero.currentProgress)}%
                  </Typography>
                  <Typography variant="caption" color="text.secondary">{hero.currentPage && hero.totalPages ? t('home.pageOf', { current: hero.currentPage, total: hero.totalPages }) : null}</Typography>
                </Box>
              </Box>
            </Box>
            <Box sx={{ mb: 2 }}>
              <ProgressBar value={hero.currentProgress} height={8} label={t('home.progressLabel')} />
            </Box>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <Button
                variant="contained"
                disableElevation
                startIcon={<Add />}
                onClick={() => navigate(`/books/${hero.id}/sessions/new`)}
                sx={{ flexGrow: 1, height: 48, borderRadius: 24, fontWeight: 600, textTransform: 'none', fontSize: '1rem' }}
              >
                {t('home.logSession')}
              </Button>
              <Button
                variant="outlined"
                onClick={() => navigate(`/books/${hero.id}`)}
                sx={{ height: 48, borderRadius: 24, px: 2.5, textTransform: 'none', fontSize: '0.9375rem' }}
              >
                {t('home.details')}
              </Button>
            </Box>
          </Card>
        ) : (
          <Card sx={{ p: 2.5, textAlign: 'center' }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>{t('home.notReading')}</Typography>
            <Button variant="contained" disableElevation onClick={() => navigate('/library')} sx={{ borderRadius: 24, textTransform: 'none', minHeight: 44 }}>
              {t('home.startReading')}
            </Button>
          </Card>
        )}

        {otherReading.map(book => (
          <Card key={book.id} sx={{ mb: 1.5, p: 1.5, display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <CardActionArea
              onClick={() => navigate(`/books/${book.id}`)}
              sx={{ display: 'flex', alignItems: 'center', gap: 1.5, justifyContent: 'flex-start', flexGrow: 1, minWidth: 0, borderRadius: 1 }}
            >
              <Cover book={book} width={44} height={64} />
              <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                <Typography variant="subtitle2" fontWeight={600} noWrap>{book.title}</Typography>
                <Typography variant="caption" color="text.secondary" noWrap display="block">{book.author}</Typography>
                <Box sx={{ mt: 1 }}>
                  <ProgressBar value={book.currentProgress} height={6} label={t('home.progressLabel')} />
                </Box>
              </Box>
            </CardActionArea>
            <Button
              variant="outlined"
              aria-label={t('home.logSessionFor', { title: book.title })}
              onClick={() => navigate(`/books/${book.id}/sessions/new`)}
              sx={{ minWidth: 44, width: 44, height: 44, borderRadius: '50%', p: 0, flexShrink: 0 }}
            >
              <Add />
            </Button>
          </Card>
        ))}
      </Box>

      {/* Library counts */}
      <Box component="section" aria-labelledby="home-lib" sx={{ mb: 1.5 }}>
        <Typography id="home-lib" component="h2" variant="body2" sx={{ ...sectionTitleSx, mb: 1.5 }}>
          {t('home.libraryHeading')}
        </Typography>
        <Card sx={{ borderRadius: 2, display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))' }}>
          {[
            { label: t('home.stats.read'), count: finishedCount, filter: 'FINISHED' as BookStatus },
            { label: t('home.stats.inProgress'), count: readingCount, filter: 'READING' as BookStatus },
            { label: t('home.stats.pending'), count: pendingCount, filter: 'WANT_TO_READ' as BookStatus },
          ].map(({ label, count, filter }, i) => (
            <CardActionArea
              key={filter}
              onClick={() => goLibrary(filter)}
              sx={{ py: 1.5, px: 1, minHeight: 64, textAlign: 'center', borderLeft: i > 0 ? '1px solid #F1E1D1' : 'none' }}
            >
              <Typography sx={{ fontSize: '1.5rem', fontWeight: 700, lineHeight: 1.2 }}>{count}</Typography>
              <Typography variant="caption" color="text.secondary">{label}</Typography>
            </CardActionArea>
          ))}
        </Card>
      </Box>

      {/* Bible shortcut */}
      <Card sx={{ mb: 3 }}>
        <CardActionArea onClick={() => navigate('/bible')} sx={{ px: 2, py: 1.5, minHeight: 64, display: 'flex', alignItems: 'center', gap: 1.5, justifyContent: 'flex-start' }}>
          <Box sx={{ width: 40, height: 40, borderRadius: 1.5, bgcolor: '#FBE6D6', color: 'primary.main', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <MenuBook />
          </Box>
          <Box sx={{ flexGrow: 1, minWidth: 0 }}>
            <Typography variant="subtitle1" fontWeight={600} lineHeight={1.3}>{t('home.bibleTitle')}</Typography>
            <Typography variant="caption" color="text.secondary">{t('home.bibleSubtitle')}</Typography>
          </Box>
          <ChevronRight sx={{ color: 'text.secondary' }} />
        </CardActionArea>
      </Card>

      {/* Recently finished */}
      {recent.length > 0 && (
        <Box component="section" aria-labelledby="home-done">
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
            <Typography id="home-done" component="h2" variant="body2" sx={sectionTitleSx}>
              {t('home.recentlyFinished')}
            </Typography>
            <Button onClick={() => goLibrary('FINISHED')} sx={{ minHeight: 44, textTransform: 'none', fontWeight: 600 }}>
              {t('home.seeAll', { count: finishedCount })}
            </Button>
          </Box>
          <Box
            component="ul"
            sx={{ listStyle: 'none', m: 0, mx: -2, px: 2, pb: 0.5, display: 'flex', gap: 1.5, overflowX: 'auto', scrollSnapType: 'x proximity' }}
          >
            {recent.map(book => (
              <Box component="li" key={book.id} sx={{ flex: 'none', width: 104, scrollSnapAlign: 'start' }}>
                <ButtonBase
                  onClick={() => navigate(`/books/${book.id}`)}
                  sx={{ display: 'block', textAlign: 'left', width: '100%', borderRadius: 1 }}
                >
                  <Cover book={book} width={104} height={152} />
                  <Typography variant="caption" fontWeight={600} noWrap display="block" sx={{ mt: 1 }}>{book.title}</Typography>
                </ButtonBase>
                {ratingsMap.has(book.id!) && (
                  <StarRating value={ratingsMap.get(book.id!) ?? null} readOnly />
                )}
              </Box>
            ))}
          </Box>
        </Box>
      )}
    </Box>
  );
}
