import { useEffect, useState } from 'react';
import { useGetRedirectUrl } from '../hooks/useQueries';
import FireBackground from '../components/FireBackground';
import FireLogo from '../components/FireLogo';
import CountdownTimer from '../components/CountdownTimer';
import { Loader2, RefreshCw } from 'lucide-react';
import { Link } from '@tanstack/react-router';

export default function RedirectPage() {
  const { data: redirectUrl, isLoading, error, refetch, isFetched } = useGetRedirectUrl();
  const [showCountdown, setShowCountdown] = useState(false);

  useEffect(() => {
    if (error) {
      console.error('[RedirectPage] Error loading redirect URL:', error);
    }
  }, [error]);

  useEffect(() => {
    if (redirectUrl && redirectUrl.trim() && redirectUrl !== 'https://undefined') {
      console.log('[RedirectPage] Valid redirect URL loaded, showing countdown');
      setShowCountdown(true);
    } else if (isFetched && redirectUrl) {
      console.log('[RedirectPage] Redirect URL loaded but invalid:', redirectUrl);
    }
  }, [redirectUrl, isFetched]);

  const handleRedirect = () => {
    if (redirectUrl && redirectUrl.trim() && redirectUrl !== 'https://undefined') {
      console.log('[RedirectPage] Redirecting to:', redirectUrl);
      window.location.href = redirectUrl;
    } else {
      console.warn('[RedirectPage] Cannot redirect - invalid URL:', redirectUrl);
    }
  };

  const isValidUrl = redirectUrl && redirectUrl.trim() && redirectUrl !== 'https://undefined';

  return (
    <div className="min-h-screen relative">
      <FireBackground />
      
      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Header with admin link */}
        <header className="p-6 flex justify-end">
          <Link
            to="/admin"
            className="px-4 py-2 text-sm font-semibold text-fire-yellow hover:text-fire-orange transition-colors uppercase tracking-wide"
          >
            Admin Panel
          </Link>
        </header>
        
        {/* Main content */}
        <main className="flex-1 flex flex-col items-center justify-center px-4 pb-20">
          <div className="max-w-4xl w-full text-center space-y-12">
            {/* Logo */}
            <FireLogo className="w-40 h-40 mx-auto" />
            
            {/* Title */}
            <h1 className="text-6xl md:text-7xl font-display font-bold fire-text-gradient uppercase tracking-wider drop-shadow-[0_0_30px_rgba(255,107,0,0.5)]">
              Vanakam Da Pulla
            </h1>
            
            {/* Loading or Countdown */}
            {isLoading ? (
              <div className="flex flex-col items-center gap-4">
                <Loader2 className="w-16 h-16 text-fire-orange animate-spin" />
                <p className="text-2xl text-fire-yellow font-semibold">Loading...</p>
              </div>
            ) : error ? (
              <div className="space-y-4">
                <p className="text-2xl text-fire-yellow font-semibold">Unable to load redirect configuration</p>
                <p className="text-gray-400">Please try refreshing the page or contact support if the issue persists.</p>
                <button
                  onClick={() => refetch()}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-fire-orange hover:bg-fire-orange/80 text-white font-semibold rounded-lg transition-colors"
                >
                  <RefreshCw className="w-5 h-5" />
                  Retry
                </button>
              </div>
            ) : showCountdown && isValidUrl ? (
              <CountdownTimer onComplete={handleRedirect} seconds={5} />
            ) : !isValidUrl ? (
              <div className="space-y-4">
                <p className="text-2xl text-fire-yellow font-semibold">Redirect URL not configured</p>
                <p className="text-gray-400">Please contact the administrator to configure the redirect destination.</p>
                <Link
                  to="/admin"
                  className="inline-block px-6 py-3 bg-fire-orange hover:bg-fire-orange/80 text-white font-semibold rounded-lg transition-colors"
                >
                  Go to Admin Panel
                </Link>
              </div>
            ) : null}
          </div>
        </main>
        
        {/* Footer */}
        <footer className="p-6 text-center text-sm text-gray-500">
          <p>
            Built with ❤️ using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-fire-yellow hover:text-fire-orange transition-colors"
            >
              caffeine.ai
            </a>
          </p>
          <p className="mt-2">© {new Date().getFullYear()} VANAKAM DA PULLA. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
}
