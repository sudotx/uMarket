import { Outlet, useLocation } from 'react-router-dom';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import AuroraBackground from './components/layout/AuroraBackground';
import { ThemeProvider } from './context/ThemeContext';
import './App.css';

function AppLayout() {
  const location = useLocation();
  const isLandingPage = location.pathname === '/';

  return (
    <div className="min-h-screen flex flex-col relative bg-surface text-secondary transition-colors duration-300">
      <AuroraBackground />
      <div className="relative z-10 flex flex-col flex-grow">
        <Header />
        <main className="flex-grow">
          <Outlet />
        </main>
        {!isLandingPage && <Footer />}
      </div>
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AppLayout />
    </ThemeProvider>
  );
}

export default App;
