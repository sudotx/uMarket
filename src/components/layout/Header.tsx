import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Header = () => {
  const location = useLocation();
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Markets', path: '/markets' },
    { name: 'Crowdfeed', path: '/crowdfeed' },
    { name: 'Leaderboard', path: '/leaderboard' },
  ];

  const isActiveLink = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 bg-[#0a0a0e]/90 backdrop-blur-xl border-b border-white/[0.06] transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-6">
        
        {/* Left Side: Logo */}
        <div className="flex items-center gap-8">
          <Link to="/" className="flex items-center gap-1 group select-none">
            <span className="text-2xl font-display font-black text-gradient-aurora group-hover:opacity-90 transition-opacity">
              u
            </span>
            <span className="text-xl font-display font-extrabold text-white tracking-tight">
              MARKET
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-4 py-2 rounded text-xs font-bold font-mono tracking-wider transition-all ${
                  isActiveLink(link.path)
                    ? 'text-white bg-white/[0.06] border border-white/[0.08]'
                    : 'text-muted hover:text-white hover:bg-white/[0.02] border border-transparent'
                }`}
              >
                {link.name.toUpperCase()}
              </Link>
            ))}
          </nav>
        </div>

        {/* Center/Right Search box & Buttons */}
        <div className="flex items-center gap-4 flex-1 max-w-sm justify-end">
          
          {/* Universal Search Input */}
          <div className="relative w-full max-w-[200px] sm:max-w-[240px] hidden sm:block">
            <input
              type="text"
              placeholder="Search markets..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#060608] text-secondary placeholder:text-muted/30 text-xs px-4 py-2 rounded border border-white/[0.08] focus:outline-none focus:border-[#7C3AED]/40 transition-colors"
            />
          </div>

          {/* CTA Link to login / connect */}
          <Link
            to="/auth"
            className="px-4 py-2 rounded bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-xs font-bold text-white transition-all uppercase tracking-wider font-mono shrink-0"
          >
            Connect Wallet
          </Link>

          {/* Mobile Menu Toggle button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded bg-white/[0.03] hover:bg-white/[0.06] border border-white/[0.06] text-muted hover:text-white transition-all"
            aria-label="Toggle Navigation Menu"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

      </div>

      {/* Mobile drop menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-white/[0.06] bg-[#0a0a0e] px-6 py-4 space-y-2">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setMobileMenuOpen(false)}
              className={`block px-4 py-2.5 rounded text-xs font-bold font-mono tracking-wider transition-all ${
                isActiveLink(link.path)
                  ? 'text-white bg-white/[0.06] border border-white/[0.08]'
                  : 'text-muted hover:text-white hover:bg-white/[0.02]'
              }`}
            >
              {link.name.toUpperCase()}
            </Link>
          ))}
          <div className="pt-2">
            <input
              type="text"
              placeholder="Search markets..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#060608] text-secondary placeholder:text-muted/30 text-xs px-4 py-2.5 rounded border border-white/[0.08] focus:outline-none"
            />
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
