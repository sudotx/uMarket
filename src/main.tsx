import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './index.css';
import App from './App.tsx';
import LandingPage from './pages/LandingPage.tsx';
import MarketsPage from './pages/MarketsPage.tsx';
import MarketDetailPage from './pages/MarketDetailPage.tsx';
import AuthPage from './pages/AuthPage.tsx';
import CrowdfeedPage from './pages/CrowdfeedPage.tsx';
import LeaderboardPage from './pages/LeaderboardPage.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />}>
          <Route index element={<LandingPage />} />
          <Route path="markets" element={<MarketsPage />} />
          <Route path="markets/:marketId" element={<MarketDetailPage />} />
          <Route path="auth" element={<AuthPage />} />
          <Route path="crowdfeed" element={<CrowdfeedPage />} />
          <Route path="leaderboard" element={<LeaderboardPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
