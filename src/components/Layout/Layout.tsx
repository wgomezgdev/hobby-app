import type { ReactNode } from 'react';
import { Avatar, BottomNavigation, BottomNavigationAction, Box, Fab, Paper } from '@mui/material';
import { Add, BarChart, Groups, Home, MenuBook } from '@mui/icons-material';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../hooks/useAuth';

// Icon with a soft pill behind it when its tab is active (shape + colour, not colour alone).
function NavIcon({ active, children }: { active: boolean; children: ReactNode }) {
  return (
    <Box
      sx={{
        width: 56, height: 32, borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center',
        bgcolor: active ? 'primary.main' : 'transparent', color: active ? '#fff' : 'inherit',
        transition: 'background-color 200ms',
      }}
    >
      {children}
    </Box>
  );
}

function getActiveTab(pathname: string): string {
  if (pathname === '/') return '/';
  if (pathname.startsWith('/library') || pathname.startsWith('/books') || pathname === '/ranking') return '/library';
  if (pathname.startsWith('/clubs')) return '/clubs';
  if (pathname === '/stats') return '/stats';
  if (pathname === '/profile' || pathname === '/settings' || pathname === '/bible') return '/profile';
  return '/';
}

export function Layout() {
  const location = useLocation();
  const navigate = useNavigate();
  const activeTab = getActiveTab(location.pathname);
  const { user } = useAuth();
  const { t } = useTranslation();

  return (
    <Box sx={{
      display: 'flex',
      flexDirection: 'column',
      minHeight: '100vh',
      pt: 'env(safe-area-inset-top)',
      pb: 'calc(96px + env(safe-area-inset-bottom))',
    }}>
      <Box component="main" sx={{ flexGrow: 1, p: { xs: 2, sm: 3 } }}>
        <Outlet />
      </Box>

      <Paper
        component="nav"
        aria-label={t('nav.main')}
        elevation={0}
        sx={{
          position: 'fixed',
          left: 12,
          right: 12,
          bottom: 'calc(12px + env(safe-area-inset-bottom))',
          zIndex: 100,
          maxWidth: 560,
          mx: 'auto',
          borderRadius: 28,
          bgcolor: 'rgba(255,255,255,0.94)',
          backdropFilter: 'blur(12px)',
          border: '1px solid #EFDFCE',
          boxShadow: '0 8px 28px rgba(80,40,0,0.16)',
        }}
      >
        <Box sx={{ position: 'relative' }}>
          <BottomNavigation
            value={activeTab}
            onChange={(_, val) => navigate(val)}
            sx={{
              height: 64,
              borderRadius: 28,
              // MUI gives each action min-width 80px; six slots (5 tabs + the gap for the
              // add button) would then be wider than a phone and spill off both edges.
              '& .MuiBottomNavigationAction-root': { minWidth: 0, maxWidth: 'none', px: 0.5, color: 'text.secondary', gap: 0.25 },
              '& .MuiBottomNavigationAction-root.Mui-selected': { color: 'primary.main' },
              '& .MuiBottomNavigationAction-label': { fontSize: '0.6875rem', fontWeight: 500 },
              '& .MuiBottomNavigationAction-label.Mui-selected': { fontSize: '0.6875rem', fontWeight: 700 },
            }}
          >
            <BottomNavigationAction label={t('nav.home')} value="/" icon={<NavIcon active={activeTab === '/'}><Home /></NavIcon>} />
            <BottomNavigationAction label={t('nav.library')} value="/library" icon={<NavIcon active={activeTab === '/library'}><MenuBook /></NavIcon>} />
            <BottomNavigationAction aria-hidden tabIndex={-1} sx={{ visibility: 'hidden', pointerEvents: 'none' }} value="" />
            <BottomNavigationAction label={t('nav.clubs')} value="/clubs" icon={<NavIcon active={activeTab === '/clubs'}><Groups /></NavIcon>} />
            <BottomNavigationAction label={t('nav.stats')} value="/stats" icon={<NavIcon active={activeTab === '/stats'}><BarChart /></NavIcon>} />
            <BottomNavigationAction
              label={t('nav.profile')}
              value="/profile"
              icon={
                user?.photoURL
                  ? <Avatar src={user.photoURL} sx={{ width: 24, height: 24 }} />
                  : <Avatar sx={{ width: 24, height: 24, bgcolor: 'primary.main', fontSize: 12 }}>
                      {user?.displayName?.[0] ?? 'P'}
                    </Avatar>
              }
            />
          </BottomNavigation>

          <Fab
            color="primary"
            aria-label={t('nav.addBook')}
            size="large"
            onClick={() => navigate('/books/new')}
            sx={{
              position: 'absolute',
              top: '50%',
              // Centre of the 3rd of 6 equal slots (the hidden spacer), not of the whole bar.
              left: 'calc(100% * 2.5 / 6)',
              transform: 'translate(-50%, -50%)',
              zIndex: 1,
            }}
          >
            <Add />
          </Fab>
        </Box>
      </Paper>
    </Box>
  );
}
