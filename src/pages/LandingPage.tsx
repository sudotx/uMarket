import { Link } from 'react-router-dom';

// Floating 3D Element Components
const FloatingTicket = ({ className }: { className?: string }) => (
  <div className={`float-element ${className}`}>
    <svg width="120" height="60" viewBox="0 0 120 60" fill="none" className="drop-shadow-lg">
      <path d="M10 5h100a5 5 0 015 5v40a5 5 0 01-5 5H10a5 5 0 01-5-5V10a5 5 0 015-5z" fill="#FF4D8D"/>
      <path d="M15 15h30v5H15zM15 25h50v3H15zM15 33h40v3H15z" fill="white" fillOpacity="0.8"/>
      <circle cx="95" cy="30" r="12" fill="white" fillOpacity="0.3"/>
      <text x="90" y="35" fill="white" fontSize="12" fontWeight="bold">$</text>
    </svg>
  </div>
);

const FloatingNO = ({ className }: { className?: string }) => (
  <div className={`float-element ${className}`}>
    <svg width="80" height="50" viewBox="0 0 80 50" className="drop-shadow-lg">
      <text x="5" y="38" fontSize="36" fontWeight="900" fill="#0A0A0A" fontFamily="Space Grotesk">NO!</text>
    </svg>
  </div>
);

const FloatingYES = ({ className }: { className?: string }) => (
  <div className={`float-element ${className}`}>
    <div className="bg-success text-white px-4 py-2 rounded-lg font-display font-bold text-xl shadow-lg transform rotate-6">
      YES
    </div>
  </div>
);

const FloatingChart = ({ className }: { className?: string }) => (
  <div className={`float-element ${className}`}>
    <div className="bg-white rounded-xl shadow-elevated p-3 w-32">
      <div className="flex items-center gap-2 mb-2">
        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-primary to-no"></div>
        <span className="text-xs font-medium text-muted">BTC/USD</span>
      </div>
      <svg viewBox="0 0 100 40" className="w-full h-8">
        <path d="M0 35 L20 30 L40 25 L60 15 L80 20 L100 10" fill="none" stroke="#FF4D8D" strokeWidth="2"/>
        <path d="M0 35 L20 30 L40 25 L60 15 L80 20 L100 10 L100 40 L0 40 Z" fill="url(#chartGradient)" fillOpacity="0.2"/>
        <defs>
          <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FF4D8D"/>
            <stop offset="100%" stopColor="#FF4D8D" stopOpacity="0"/>
          </linearGradient>
        </defs>
      </svg>
      <div className="text-right">
        <span className="text-xs font-bold text-success">+12.4%</span>
      </div>
    </div>
  </div>
);

const FloatingCoin = ({ className, color = "#F7931A" }: { className?: string; color?: string }) => (
  <div className={`float-element ${className}`}>
    <div className="w-12 h-12 rounded-full shadow-lg flex items-center justify-center" style={{ backgroundColor: color }}>
      <span className="text-white font-bold text-lg">$</span>
    </div>
  </div>
);

const FloatingAlert = ({ className }: { className?: string }) => (
  <div className={`float-element ${className}`}>
    <div className="bg-warning text-secondary px-4 py-3 rounded-xl shadow-lg flex items-center gap-2">
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd"/>
      </svg>
      <span className="font-medium text-sm">!</span>
    </div>
  </div>
);

const FloatingCard = ({ className }: { className?: string }) => (
  <div className={`float-element ${className}`}>
    <div className="bg-white rounded-xl shadow-elevated p-3 w-48 transform -rotate-6">
      <div className="flex items-start gap-2 mb-2">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex-shrink-0"></div>
        <div className="flex-1 min-w-0">
          <p className="text-[10px] font-medium text-secondary truncate">Will Optimus robots hit...</p>
          <p className="text-[8px] text-muted">by 2025?</p>
        </div>
      </div>
      <div className="space-y-1">
        <div className="flex items-center justify-between text-[9px]">
          <span className="text-muted">Conviction</span>
          <span className="font-medium">67%</span>
        </div>
        <div className="h-1.5 bg-border rounded-full overflow-hidden">
          <div className="h-full w-[67%] bg-primary rounded-full"></div>
        </div>
      </div>
    </div>
  </div>
);

const FloatingDice = ({ className }: { className?: string }) => (
  <div className={`float-element ${className}`}>
    <div className="w-10 h-10 bg-no rounded-lg shadow-lg flex items-center justify-center transform rotate-12">
      <span className="text-white text-xl">KO</span>
    </div>
  </div>
);

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-surface overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center bg-grid">
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-mesh pointer-events-none"></div>

        {/* Floating Elements */}
        <FloatingTicket className="top-[15%] left-[5%] animate-float stagger-1 transform -rotate-12" />
        <FloatingNO className="top-[20%] left-[25%] animate-float-slow stagger-2" />
        <FloatingYES className="top-[12%] right-[30%] animate-float stagger-3" />
        <FloatingChart className="top-[18%] right-[8%] animate-float-slow stagger-4" />
        <FloatingAlert className="top-[25%] right-[20%] animate-float-fast stagger-5" />
        <FloatingCard className="bottom-[25%] left-[8%] animate-float stagger-6" />
        <FloatingCoin className="bottom-[20%] left-[25%] animate-bounce-soft stagger-1" color="#F7931A" />
        <FloatingCoin className="top-[30%] left-[15%] animate-bounce-soft stagger-3" color="#8B5CF6" />
        <FloatingDice className="bottom-[15%] right-[10%] animate-float-slow stagger-2" />
        <FloatingTicket className="bottom-[30%] right-[25%] animate-float stagger-4 transform rotate-6" />

        {/* Hero Content */}
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          {/* Lightning Icon */}
          <div className="inline-flex items-center justify-center w-16 h-16 mb-8 animate-fade-in">
            <svg viewBox="0 0 24 24" className="w-12 h-12 text-secondary" fill="currentColor">
              <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
            </svg>
          </div>

          {/* Headline */}
          <h1 className="text-display-xl font-display font-bold text-secondary mb-6 animate-slide-up">
            Trade Your<br/>
            <span className="text-gradient">Convictions</span>
          </h1>

          {/* Subheadline */}
          <p className="text-xl text-muted max-w-2xl mx-auto mb-10 animate-slide-up stagger-1">
            Turn your beliefs into tradable assets.<br/>
            Watch the crowd price them in real time.
          </p>

          {/* CTA Buttons */}
          <div className="flex items-center justify-center gap-4 animate-slide-up stagger-2">
            <Link to="/markets" className="btn btn-primary px-8 py-3 text-base">
              Launch App
            </Link>
            <button className="btn btn-outline px-8 py-3 text-base">
              Join Waitlist
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-4 bg-surface-alt">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-display font-display font-bold text-secondary mb-4">
              How it works
            </h2>
            <p className="text-lg text-muted max-w-2xl mx-auto">
              Predict outcomes, trade positions, and earn from your insights.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="card card-elevated p-8 text-center group hover:shadow-glow transition-all duration-300">
              <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
                </svg>
              </div>
              <h3 className="text-xl font-display font-semibold text-secondary mb-3">
                Discover Markets
              </h3>
              <p className="text-muted">
                Browse trending prediction markets across crypto, sports, politics, and culture.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="card card-elevated p-8 text-center group hover:shadow-glow transition-all duration-300">
              <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-success/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <svg className="w-8 h-8 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/>
                </svg>
              </div>
              <h3 className="text-xl font-display font-semibold text-secondary mb-3">
                Take Positions
              </h3>
              <p className="text-muted">
                Buy shares in outcomes you believe will happen. Prices reflect crowd consensus.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="card card-elevated p-8 text-center group hover:shadow-glow transition-all duration-300">
              <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-no/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <svg className="w-8 h-8 text-no" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
              </div>
              <h3 className="text-xl font-display font-semibold text-secondary mb-3">
                Earn Rewards
              </h3>
              <p className="text-muted">
                When your predictions are correct, redeem your shares for USDC.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 bg-secondary text-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-display font-bold text-primary mb-2">$24M+</div>
              <div className="text-white/60">Trading Volume</div>
            </div>
            <div>
              <div className="text-4xl font-display font-bold text-primary mb-2">150K+</div>
              <div className="text-white/60">Active Traders</div>
            </div>
            <div>
              <div className="text-4xl font-display font-bold text-primary mb-2">500+</div>
              <div className="text-white/60">Live Markets</div>
            </div>
            <div>
              <div className="text-4xl font-display font-bold text-primary mb-2">89%</div>
              <div className="text-white/60">Resolution Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 bg-grid relative overflow-hidden">
        <div className="absolute inset-0 bg-mesh pointer-events-none"></div>
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <h2 className="text-display font-display font-bold text-secondary mb-6">
            Ready to trade your convictions?
          </h2>
          <p className="text-lg text-muted mb-10">
            Join thousands of traders making predictions on real-world events.
          </p>
          <Link to="/markets" className="btn btn-primary px-10 py-4 text-lg">
            Start Trading Now
          </Link>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
