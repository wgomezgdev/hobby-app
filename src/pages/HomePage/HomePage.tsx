import { useState } from 'react';
import { Avatar, Box, Button, ButtonBase, Card, CardActionArea, Skeleton, Typography } from '@mui/material';
import { Add, AutoStories, Check, ChevronRight, LocalFireDepartment, MenuBook } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useHomeData } from '../../hooks/useHomeData';
import { useAllRatings } from '../../hooks/useRatings';
import { StarRating } from '../../components/StarRating/StarRating';
import { useAuth } from '../../hooks/useAuth';
import { useLibraryUiStore } from '../../stores/libraryUiStore';
import { tokens } from '../../theme/theme';
import type { Book, BookStatus } from '../../types/entities';

const RECENT_LIMIT = 10;

/** Staggered fade-up entrance; disabled globally by prefers-reduced-motion (see theme). */
const rise = (i: number) => ({
  '@keyframes homeRise': { from: { opacity: 0, transform: 'translateY(12px)' }, to: { opacity: 1, transform: 'none' } },
  animation: 'homeRise 420ms cubic-bezier(0.2, 0.8, 0.2, 1) both',
  animationDelay: `${i * 60}ms`,
});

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
        sx={{ width, height, objectFit: 'cover', borderRadius: '12px', flexShrink: 0, boxShadow: '0 6px 14px rgba(16,35,26,0.28)' }}
      />
    );
  }
  return (
    <Box
      role="img"
      aria-label={book.title}
      sx={{ width, height, bgcolor: tokens.tint, borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}
    >
      <AutoStories sx={{ color: 'primary.main', fontSize: Math.min(width, height) / 2.4 }} />
    </Box>
  );
}

function ProgressBar({ value, height, label, onDark = false }: { value: number; height: number; label: string; onDark?: boolean }) {
  const pct = Math.max(0, Math.min(100, Math.round(value)));
  return (
    <Box
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={pct}
      sx={{ height, borderRadius: 999, bgcolor: onDark ? 'rgba(255,255,255,0.28)' : tokens.track, overflow: 'hidden' }}
    >
      <Box
        sx={{
          width: `${pct}%`,
          height: '100%',
          borderRadius: 999,
          bgcolor: onDark ? tokens.accentSoft : 'primary.main',
          transition: 'width 600ms cubic-bezier(0.2, 0.8, 0.2, 1)',
        }}
      />
    </Box>
  );
}

export function HomePage() {
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  const data = useHomeData();
  const ratings = useAllRatings();
  const { user } = useAuth();
  const setFilter = useLibraryUiStore(s => s.setFilter);

  const now = new Date();
  const h = now.getHours();
  const greetingKey = h >= 5 && h < 12 ? 'home.greeting.morning'
    : h >= 12 && h < 20 ? 'home.greeting.afternoon'
    : 'home.greeting.evening';
  const dateLabel = new Intl.DateTimeFormat(i18n.language, { weekday: 'long', day: 'numeric', month: 'long' }).format(now);
  const narrowDay = new Intl.DateTimeFormat(i18n.language, { weekday: 'narrow' });
  const longDay = new Intl.DateTimeFormat(i18n.language, { weekday: 'long' });

  const ratingsMap = new Map((ratings ?? []).map(r => [r.bookId, r.stars]));

  if (!data) {
    return (
      <Box sx={{ p: 1 }} role="status" aria-label={t('home.myLibrary')}>
        <Skeleton width="40%" height={20} />
        <Skeleton width="60%" height={40} sx={{ mb: 2 }} />
        <Skeleton variant="rounded" height={260} sx={{ mb: 2, borderRadius: '28px' }} />
        <Skeleton variant="rounded" height={120} sx={{ mb: 2, borderRadius: '20px' }} />
        <Skeleton variant="rounded" height={72} sx={{ mb: 1.5, borderRadius: '20px' }} />
        <Skeleton variant="rounded" height={64} sx={{ borderRadius: '20px' }} />
      </Box>
    );
  }

  const { readingCount, finishedCount, pendingCount, readingBooks, finishedBooks, week } = data;
  const [hero, ...otherReading] = readingBooks;
  const recent = finishedBooks.slice(0, RECENT_LIMIT);
  const goLibrary = (filter: BookStatus) => { setFilter(filter); navigate('/library'); };

  return (
    <Box sx={{ pb: 2 }}>
      {/* Header */}
      <Box component="header" sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2.5, ...rise(0) }}>
        <Box sx={{ flexGrow: 1, minWidth: 0 }}>
          <Typography variant="body2" color="text.secondary" sx={{ textTransform: 'capitalize' }}>
            {t(greetingKey)} · {dateLabel}
          </Typography>
          <Typography variant="h1" sx={{ fontSize: '2rem', lineHeight: 1.15 }}>
            {t('home.myLibrary')}
          </Typography>
        </Box>
        <ButtonBase
          onClick={() => navigate('/profile')}
          aria-label={t('home.profileAria')}
          sx={{ borderRadius: '50%', width: 44, height: 44, boxShadow: tokens.shadowSm }}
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
      <Box component="section" aria-labelledby="home-continue" sx={{ mb: 3, ...rise(1) }}>
        <Typography id="home-continue" component="h2" variant="body2" sx={{ ...sectionTitleSx, mb: 1.5 }}>
          {t('home.continueReading')}
        </Typography>

        {hero ? (
          <Card
            sx={{
              position: 'relative',
              overflow: 'hidden',
              borderRadius: '28px',
              border: 'none',
              color: '#fff',
              background: `linear-gradient(145deg, ${tokens.primary} 0%, ${tokens.primaryDark} 100%)`,
              boxShadow: tokens.shadowMd,
              mb: 1.5,
            }}
          >
            {hero.cover && (
              <>
                <Box
                  component="img"
                  src={hero.cover}
                  alt=""
                  aria-hidden
                  sx={{ position: 'absolute', inset: '-20%', width: '140%', height: '140%', objectFit: 'cover', filter: 'blur(32px) saturate(1.2)', opacity: 0.5 }}
                />
                <Box sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(8,24,17,0.55) 0%, rgba(8,24,17,0.88) 100%)' }} />
              </>
            )}
            <Box sx={{ position: 'relative', p: 2.5 }}>
              <Box sx={{ display: 'flex', gap: 2, mb: 2.5 }}>
                <Cover book={hero} width={104} height={156} />
                <Box sx={{ flexGrow: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                  <Typography component="h3" variant="h5" sx={{ lineHeight: 1.25, overflowWrap: 'anywhere' }}>{hero.title}</Typography>
                  <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.88)' }}>{hero.author}</Typography>
                  <Box sx={{ mt: 'auto', display: 'flex', alignItems: 'baseline', gap: 1, flexWrap: 'wrap' }}>
                    <Typography sx={{ fontFamily: '"Fraunces", Georgia, serif', fontSize: '2.5rem', fontWeight: 700, lineHeight: 1 }}>
                      {Math.round(hero.currentProgress)}%
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.88)' }}>
                      {hero.currentPage && hero.totalPages
                        ? t('home.pageOf', { current: hero.currentPage, total: hero.totalPages })
                        : null}
                    </Typography>
                  </Box>
                </Box>
              </Box>
              <Box sx={{ mb: 2.5 }}>
                <ProgressBar value={hero.currentProgress} height={8} label={t('home.progressLabel')} onDark />
              </Box>
              <Box sx={{ display: 'flex', gap: 1 }}>
                <Button
                  variant="contained"
                  startIcon={<Add />}
                  onClick={() => navigate(`/books/${hero.id}/sessions/new`)}
                  sx={{ flexGrow: 1, height: 48, bgcolor: '#fff', color: tokens.ink, '&:hover': { bgcolor: tokens.tint } }}
                >
                  {t('home.logSession')}
                </Button>
                <Button
                  variant="outlined"
                  onClick={() => navigate(`/books/${hero.id}`)}
                  sx={{ height: 48, color: '#fff', borderColor: 'rgba(255,255,255,0.7)', '&:hover': { borderColor: '#fff', bgcolor: 'rgba(255,255,255,0.12)' } }}
                >
                  {t('home.details')}
                </Button>
              </Box>
            </Box>
          </Card>
        ) : (
          <Card sx={{ p: 3, textAlign: 'center' }}>
            <Box sx={{ width: 64, height: 64, borderRadius: '50%', bgcolor: tokens.tint, color: 'primary.main', mx: 'auto', mb: 1.5, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <AutoStories sx={{ fontSize: 32 }} />
            </Box>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>{t('home.notReading')}</Typography>
            <Button variant="contained" onClick={() => navigate('/library')}>{t('home.startReading')}</Button>
          </Card>
        )}

        {otherReading.map(book => (
          <Card key={book.id} sx={{ mb: 1.5, p: 1.5, display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <CardActionArea
              onClick={() => navigate(`/books/${book.id}`)}
              sx={{ display: 'flex', alignItems: 'center', gap: 1.5, justifyContent: 'flex-start', flexGrow: 1, minWidth: 0, borderRadius: '16px' }}
            >
              <Cover book={book} width={44} height={64} />
              <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                <Typography variant="subtitle2" noWrap>{book.title}</Typography>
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

      {/* This week */}
      <Card component="section" aria-labelledby="home-week" sx={{ p: 2, mb: 3, ...rise(2) }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 1, mb: 1.5 }}>
          <Typography id="home-week" component="h2" variant="subtitle1">{t('home.weekTitle')}</Typography>
          {week.streak > 0 && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, px: 1.25, py: 0.5, borderRadius: 999, bgcolor: tokens.tint, color: tokens.primaryDark }}>
              <LocalFireDepartment sx={{ fontSize: 18 }} aria-hidden />
              <Typography variant="caption" fontWeight={600}>{t('home.streakDays', { count: week.streak })}</Typography>
            </Box>
          )}
        </Box>
        <Box component="ol" sx={{ listStyle: 'none', m: 0, p: 0, display: 'grid', gridTemplateColumns: 'repeat(7, minmax(0, 1fr))', gap: 0.5 }}>
          {week.days.map(day => {
            const read = day.minutes > 0;
            const label = t(read ? 'home.dayRead' : 'home.dayNone', { day: longDay.format(day.date) });
            return (
              <Box component="li" key={day.key} aria-label={label} sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0.75 }}>
                <Typography variant="caption" aria-hidden sx={{ fontWeight: day.isToday ? 700 : 400, color: day.isToday ? 'text.primary' : 'text.secondary', textTransform: 'uppercase' }}>
                  {narrowDay.format(day.date)}
                </Typography>
                <Box
                  aria-hidden
                  sx={{
                    width: 36, height: 36, borderRadius: '50%', boxSizing: 'border-box',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    bgcolor: read ? 'primary.main' : 'transparent',
                    color: '#fff',
                    border: read ? 'none' : day.isFuture ? `2px dashed ${tokens.outline}` : `2px solid ${tokens.track}`,
                    outline: day.isToday ? `2px solid ${tokens.ink}` : 'none',
                    outlineOffset: 2,
                  }}
                >
                  {read && <Check sx={{ fontSize: 18 }} />}
                </Box>
              </Box>
            );
          })}
        </Box>
        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1.5 }}>
          {week.minutes > 0 ? t('home.minutesThisWeek', { count: week.minutes }) : t('home.noReadingThisWeek')}
        </Typography>
      </Card>

      {/* Library counts */}
      <Box component="section" aria-labelledby="home-lib" sx={{ mb: 1.5, ...rise(3) }}>
        <Typography id="home-lib" component="h2" variant="body2" sx={{ ...sectionTitleSx, mb: 1.5 }}>
          {t('home.libraryHeading')}
        </Typography>
        <Card sx={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))' }}>
          {[
            { label: t('home.stats.read'), count: finishedCount, filter: 'FINISHED' as BookStatus },
            { label: t('home.stats.inProgress'), count: readingCount, filter: 'READING' as BookStatus },
            { label: t('home.stats.pending'), count: pendingCount, filter: 'WANT_TO_READ' as BookStatus },
          ].map(({ label, count, filter }, i) => (
            <CardActionArea
              key={filter}
              onClick={() => goLibrary(filter)}
              sx={{ py: 1.75, px: 1, minHeight: 72, textAlign: 'center', borderLeft: i > 0 ? `1px solid ${tokens.hairline}` : 'none' }}
            >
              <Typography sx={{ fontFamily: '"Fraunces", Georgia, serif', fontSize: '1.75rem', fontWeight: 700, lineHeight: 1.15 }}>{count}</Typography>
              <Typography variant="caption" color="text.secondary">{label}</Typography>
            </CardActionArea>
          ))}
        </Card>
      </Box>

      {/* Bible shortcut */}
      <Card sx={{ mb: 3, ...rise(4) }}>
        <CardActionArea onClick={() => navigate('/bible')} sx={{ px: 2, py: 1.5, minHeight: 68, display: 'flex', alignItems: 'center', gap: 1.5, justifyContent: 'flex-start' }}>
          <Box sx={{ width: 44, height: 44, borderRadius: '14px', bgcolor: tokens.tint, color: 'primary.main', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <MenuBook />
          </Box>
          <Box sx={{ flexGrow: 1, minWidth: 0 }}>
            <Typography variant="subtitle1" lineHeight={1.3}>{t('home.bibleTitle')}</Typography>
            <Typography variant="caption" color="text.secondary">{t('home.bibleSubtitle')}</Typography>
          </Box>
          <ChevronRight sx={{ color: 'text.secondary' }} />
        </CardActionArea>
      </Card>

      {/* Recently finished */}
      {recent.length > 0 && (
        <Box component="section" aria-labelledby="home-done" sx={rise(5)}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
            <Typography id="home-done" component="h2" variant="body2" sx={sectionTitleSx}>
              {t('home.recentlyFinished')}
            </Typography>
            <Button onClick={() => goLibrary('FINISHED')} sx={{ fontWeight: 600 }}>
              {t('home.seeAll', { count: finishedCount })}
            </Button>
          </Box>
          <Box
            component="ul"
            sx={{ listStyle: 'none', m: 0, mx: -2, px: 2, pb: 1, display: 'flex', gap: 1.5, overflowX: 'auto', scrollSnapType: 'x proximity' }}
          >
            {recent.map(book => (
              <Box component="li" key={book.id} sx={{ flex: 'none', width: 104, scrollSnapAlign: 'start' }}>
                <ButtonBase
                  onClick={() => navigate(`/books/${book.id}`)}
                  sx={{ display: 'block', textAlign: 'left', width: '100%', borderRadius: '12px' }}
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
