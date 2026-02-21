import { useState, useEffect } from 'react';
import { useGetRedirectUrl, useUpdateRedirectUrl } from '../hooks/useQueries';
import FireBackground from '../components/FireBackground';
import FireLogo from '../components/FireLogo';
import { toast } from 'sonner';
import { Loader2, Save, ExternalLink, ArrowLeft, Lock } from 'lucide-react';
import { Link } from '@tanstack/react-router';

export default function AdminPanel() {
  const { data: redirectUrl, isLoading: urlLoading } = useGetRedirectUrl();
  const updateUrl = useUpdateRedirectUrl();
  
  const [newUrl, setNewUrl] = useState('');
  const [password, setPassword] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passwordError, setPasswordError] = useState('');

  // Update input when redirect URL loads
  useEffect(() => {
    if (redirectUrl && !newUrl) {
      setNewUrl(redirectUrl);
    }
  }, [redirectUrl, newUrl]);

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (password === 'admin123') {
      setIsAuthenticated(true);
      setPasswordError('');
      toast.success('Access granted!');
    } else {
      setPasswordError('Incorrect password. Please try again.');
      toast.error('Incorrect password');
    }
  };

  const handleUrlSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!newUrl.trim()) {
      toast.error('Please enter a valid URL');
      return;
    }

    // Basic URL validation
    try {
      new URL(newUrl);
    } catch {
      toast.error('Please enter a valid URL (e.g., https://example.com)');
      return;
    }

    try {
      await updateUrl.mutateAsync(newUrl);
      toast.success('Redirect URL updated successfully!');
    } catch (error: any) {
      console.error('Failed to update URL:', error);
      toast.error('Failed to update redirect URL. Please try again.');
    }
  };

  // Show password screen if not authenticated
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen relative">
        <FireBackground />
        
        <div className="relative z-10 min-h-screen flex flex-col">
          {/* Header */}
          <header className="p-6 flex items-center justify-between">
            <Link
              to="/"
              className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-fire-yellow hover:text-fire-orange transition-colors uppercase tracking-wide"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>
          </header>
          
          {/* Main content */}
          <main className="flex-1 flex items-center justify-center px-4">
            <div className="max-w-md w-full space-y-8">
              {/* Logo and title */}
              <div className="text-center space-y-4">
                <FireLogo className="w-24 h-24 mx-auto" />
                <div className="relative inline-block">
                  <div className="absolute inset-0 blur-2xl bg-fire-orange/50 animate-pulse-glow" />
                  <Lock className="relative w-16 h-16 text-fire-orange mx-auto animate-fire-flicker" />
                </div>
                <h1 className="text-4xl md:text-5xl font-display font-bold fire-text-gradient uppercase tracking-wider">
                  Vanakam Da Pulla
                </h1>
                <p className="text-lg text-fire-yellow/80">
                  Enter password to access the control panel
                </p>
              </div>
              
              {/* Password form */}
              <div className="relative">
                {/* Glow effect */}
                <div className="absolute inset-0 fire-glow blur-xl" />
                
                {/* Card */}
                <div className="relative bg-gradient-to-br from-fire-dark to-black border-2 border-fire-orange rounded-2xl p-8 shadow-2xl">
                  <form onSubmit={handlePasswordSubmit} className="space-y-6">
                    <div>
                      <label htmlFor="password" className="block text-sm font-semibold text-fire-yellow mb-2 uppercase tracking-wide">
                        Password
                      </label>
                      <input
                        id="password"
                        type="password"
                        value={password}
                        onChange={(e) => {
                          setPassword(e.target.value);
                          setPasswordError('');
                        }}
                        placeholder="Enter admin password"
                        className="w-full px-4 py-3 bg-fire-dark/50 border-2 border-fire-orange/50 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-fire-orange focus:ring-2 focus:ring-fire-orange/50 transition-all"
                        autoFocus
                      />
                      {passwordError && (
                        <p className="mt-2 text-sm text-red-500">{passwordError}</p>
                      )}
                    </div>
                    
                    <button
                      type="submit"
                      disabled={!password.trim()}
                      className="relative w-full px-6 py-3 font-display text-lg font-bold uppercase tracking-wider rounded-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden group"
                    >
                      <div className="absolute inset-0 fire-bg-gradient" />
                      <div className="absolute inset-0 fire-glow opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <div className="absolute inset-0 border-2 border-fire-yellow/50 rounded-lg" />
                      
                      <span className="relative z-10 flex items-center justify-center gap-2 text-white">
                        <Lock className="w-5 h-5" />
                        Access Admin Panel
                      </span>
                    </button>
                  </form>
                </div>
              </div>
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

  return (
    <div className="min-h-screen relative">
      <FireBackground />
      
      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Header */}
        <header className="p-6 flex items-center justify-between">
          <Link
            to="/"
            className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-fire-yellow hover:text-fire-orange transition-colors uppercase tracking-wide"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
          <button
            onClick={() => {
              setIsAuthenticated(false);
              setPassword('');
              toast.success('Logged out successfully');
            }}
            className="px-4 py-2 text-sm font-semibold text-fire-yellow hover:text-fire-orange transition-colors uppercase tracking-wide"
          >
            Logout
          </button>
        </header>
        
        {/* Main content */}
        <main className="flex-1 flex items-center justify-center px-4 py-12">
          <div className="max-w-3xl w-full space-y-8">
            {/* Logo and title */}
            <div className="text-center space-y-4">
              <FireLogo className="w-24 h-24 mx-auto" />
              <h1 className="text-4xl md:text-5xl font-display font-bold fire-text-gradient uppercase tracking-wider">
                Admin Control Panel
              </h1>
            </div>
            
            {/* Admin panel card */}
            <div className="relative">
              {/* Glow effect */}
              <div className="absolute inset-0 fire-glow blur-xl" />
              
              {/* Card */}
              <div className="relative bg-gradient-to-br from-fire-dark to-black border-2 border-fire-orange rounded-2xl p-8 shadow-2xl">
                <h2 className="text-3xl font-display font-bold text-fire-yellow mb-6 uppercase tracking-wide">
                  Configure Redirect URL
                </h2>
                
                {/* Current URL display */}
                {urlLoading ? (
                  <div className="mb-6 p-4 bg-fire-dark/50 border border-fire-orange/30 rounded-lg">
                    <p className="text-sm text-gray-400 mb-2">Current Redirect URL:</p>
                    <div className="flex items-center gap-2">
                      <Loader2 className="w-4 h-4 text-fire-orange animate-spin" />
                      <span className="text-gray-500">Loading...</span>
                    </div>
                  </div>
                ) : redirectUrl ? (
                  <div className="mb-6 p-4 bg-fire-dark/50 border border-fire-orange/30 rounded-lg">
                    <p className="text-sm text-gray-400 mb-2">Current Redirect URL:</p>
                    <a
                      href={redirectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-fire-yellow hover:text-fire-orange transition-colors break-all"
                    >
                      <span>{redirectUrl}</span>
                      <ExternalLink className="w-4 h-4 flex-shrink-0" />
                    </a>
                  </div>
                ) : null}
                
                {/* Update form */}
                <form onSubmit={handleUrlSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="url" className="block text-sm font-semibold text-fire-yellow mb-2 uppercase tracking-wide">
                      New Redirect URL
                    </label>
                    <input
                      id="url"
                      type="url"
                      value={newUrl}
                      onChange={(e) => setNewUrl(e.target.value)}
                      placeholder="https://example.com"
                      className="w-full px-4 py-3 bg-fire-dark/50 border-2 border-fire-orange/50 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-fire-orange focus:ring-2 focus:ring-fire-orange/50 transition-all"
                      disabled={updateUrl.isPending}
                    />
                    <p className="mt-2 text-sm text-gray-400">
                      Enter the full URL including https://
                    </p>
                  </div>
                  
                  <button
                    type="submit"
                    disabled={updateUrl.isPending || !newUrl.trim()}
                    className="relative w-full px-6 py-3 font-display text-lg font-bold uppercase tracking-wider rounded-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden group"
                  >
                    <div className="absolute inset-0 fire-bg-gradient" />
                    <div className="absolute inset-0 fire-glow opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute inset-0 border-2 border-fire-yellow/50 rounded-lg" />
                    
                    <span className="relative z-10 flex items-center justify-center gap-2 text-white">
                      {updateUrl.isPending ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          Updating...
                        </>
                      ) : (
                        <>
                          <Save className="w-5 h-5" />
                          Update Redirect URL
                        </>
                      )}
                    </span>
                  </button>
                </form>
              </div>
            </div>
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
