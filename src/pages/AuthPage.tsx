import { useState } from 'react';
import { Link } from 'react-router-dom';

const AuthPage = () => {
  const [email, setEmail] = useState('');

  return (
    <div className="min-h-screen bg-grid flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-mesh pointer-events-none"></div>

      <div className="relative w-full max-w-md">
        {/* Auth Card */}
        <div className="card card-elevated p-8">
          {/* Close Button */}
          <div className="flex justify-end mb-4">
            <Link
              to="/"
              className="p-2 rounded-lg text-muted hover:text-secondary hover:bg-surface-alt transition-all"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </Link>
          </div>

          {/* Logo */}
          <div className="text-center mb-8">
            <Link to="/" className="inline-flex items-center gap-1.5">
              <span className="text-2xl font-display font-bold text-primary">XO</span>
              <span className="text-2xl font-display font-bold text-secondary">MARKET</span>
            </Link>
          </div>

          {/* Title */}
          <h1 className="text-xl font-display font-semibold text-secondary text-center mb-8">
            Log in or sign up
          </h1>

          {/* Email Input */}
          <div className="space-y-4">
            <div>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="input text-center"
              />
            </div>

            {/* Divider */}
            <div className="relative py-4">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-border"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-surface-alt text-muted">or continue with</span>
              </div>
            </div>

            {/* Social Buttons */}
            <button className="w-full btn bg-surface-alt text-secondary hover:bg-border gap-3">
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              Google
            </button>

            <button className="w-full btn bg-secondary text-white hover:bg-secondary/90 gap-3">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
              Twitter
            </button>

            <button className="w-full btn btn-outline gap-3">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
              </svg>
              Continue with wallet
            </button>
          </div>

          {/* Footer */}
          <div className="mt-8 text-center">
            <p className="text-xs text-muted">
              Protected by{' '}
              <a href="#" className="font-semibold text-secondary hover:text-primary transition-colors">
                privy
              </a>
            </p>
          </div>
        </div>

        {/* Terms */}
        <p className="text-xs text-muted text-center mt-6 px-4">
          By continuing, you agree to our{' '}
          <a href="#" className="text-secondary hover:text-primary transition-colors">Terms of Service</a>
          {' '}and{' '}
          <a href="#" className="text-secondary hover:text-primary transition-colors">Privacy Policy</a>
        </p>
      </div>
    </div>
  );
};

export default AuthPage;
