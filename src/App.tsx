import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import BottomNav from './components/layout/BottomNav';

import Arena from './pages/Arena';
import Clips from './pages/Clips';
import Battles from './pages/Battles';
import BattleDetail from './pages/BattleDetail';
import ClipDetail from './pages/ClipDetail';
import Rankings from './pages/Rankings';
import Upload from './pages/Upload';
import Profile from './pages/Profile';
import Settings from './pages/Settings';
import Subscribe from './pages/Subscribe';
import Login from './pages/Login';
import Awards from './pages/Awards';
import FinalBoss from './pages/FinalBoss';
import NotFound from './pages/NotFound';

// Routes where the bottom nav should be hidden (full-screen experiences)
const HIDE_NAV_ROUTES = ['/clips', '/login'];

function AppLayout() {
  const { pathname } = useLocation();
  const hideNav = HIDE_NAV_ROUTES.some((r) => pathname === r || pathname.startsWith(r + '/'));

  return (
    <div className={`${hideNav ? '' : 'max-w-lg mx-auto'} min-h-screen bg-boss-black`}>
      <Routes>
        <Route path="/"            element={<Navigate to="/arena" replace />} />
        <Route path="/arena"       element={<Arena />} />
        <Route path="/clips"       element={<Clips />} />
        <Route path="/battles"     element={<Battles />} />
        <Route path="/battle/:id"  element={<BattleDetail />} />
        <Route path="/clip/:id"    element={<ClipDetail />} />
        <Route path="/rankings"    element={<Rankings />} />
        <Route path="/upload"      element={<Upload />} />
        <Route path="/profile"     element={<Profile />} />
        <Route path="/settings"    element={<Settings />} />
        <Route path="/subscribe"   element={<Subscribe />} />
        <Route path="/login"       element={<Login />} />
        <Route path="/awards"      element={<Awards />} />
        <Route path="/final-boss"  element={<FinalBoss />} />
        <Route path="*"            element={<NotFound />} />
      </Routes>
      {!hideNav && <BottomNav />}
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppLayout />
      </AuthProvider>
    </BrowserRouter>
  );
}
