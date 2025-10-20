import { useState, useEffect } from 'react';
import { WalletSelector } from '../components/WalletSelector';
import HeroSection from './HeroSection';

function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // active nav state (default to Home)
  const [activeNav, setActiveNav] = useState<string>('Home');

  // Handle scroll effect for navbar
  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      setScrolled(isScrolled);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Update active tab from URL hash (e.g. #home, #analytics)
  useEffect(() => {
    const mapHashToName = (hash: string) => {
      const map: Record<string, string> = {
        '#home': 'Home',
        '#analytics': 'Analytics',
        '#swap': 'Swap',
        '#dashboard': 'Dashboard',
        '#about': 'About',
      };
      return map[hash.toLowerCase()] ?? 'Home';
    };

    const updateFromHash = () => {
      const hash = window.location.hash || '#home';
      setActiveNav(mapHashToName(hash));
    };

    updateFromHash();
    window.addEventListener('hashchange', updateFromHash);
    return () => window.removeEventListener('hashchange', updateFromHash);
  }, []);

  // Navigation links
  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Analytics', href: '#analytics' },
    { name: 'Swap', href: '#swap' },
    { name: 'Dashboard', href: '#dashboard' },
    { name: 'About', href: '#about' },
    { name: 'Wallet', component: <WalletSelector />, button: true, href: '#wallet' },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/80 backdrop-blur-lg shadow-lg border-b border-gray-200'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Brand/Logo Section - Left */}
            <div className="flex-shrink-0 flex items-center">
              <a href="#home" className="flex items-center space-x-3 group" onClick={() => setActiveNav('Home')}>
                {/* Logo Icon */}
                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>

                {/* Brand Name */}
                <span className="text-xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent group-hover:scale-105 transition-transform duration-300">
                  DEX Analyzer
                </span>
              </a>
            </div>

            {/* Navigation Links - Center (Desktop) */}
            <div className="hidden md:flex items-center justify-center flex-1 max-w-2xl">
              <div className="flex items-center space-x-1 bg-white/50 backdrop-blur-sm rounded-2xl p-1 border border-gray-200 shadow-sm">
                {navLinks.map((link) => {
                  const isActive = activeNav === link.name;
                  return (
                    <a
                      key={link.name}
                      href={link.href}
                      onClick={() => setActiveNav(link.name)}
                      className={`px-4 py-2 text-sm font-medium rounded-xl transition-all duration-300 relative group ${
                        isActive
                          ? 'text-blue-600'
                          : 'text-gray-700 hover:text-blue-600 hover:bg-white'
                      }`}
                      aria-current={isActive ? 'page' : undefined}
                    >
                      {link.name}
                      <span className="absolute bottom-1 left-4 right-4 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center"></span>
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Right Section - Wallet */}
            <div className="flex items-center space-x-3">
              <WalletSelector />

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden p-2 rounded-xl bg-white/50 backdrop-blur-sm border border-gray-200 shadow-sm hover:shadow-md hover:scale-110 transition-all duration-300"
                aria-label="Toggle menu"
              >
                <div className="w-5 h-5 flex flex-col justify-center space-y-1">
                  <span className={`w-full h-0.5 bg-gray-600 rounded-full transition-all duration-300 ${isMobileMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`}></span>
                  <span className={`w-full h-0.5 bg-gray-600 rounded-full transition-all duration-300 ${isMobileMenuOpen ? 'opacity-0' : 'opacity-100'}`}></span>
                  <span className={`w-full h-0.5 bg-gray-600 rounded-full transition-all duration-300 ${isMobileMenuOpen ? '-rotate-45 -translate-y-1.5' : ''}`}></span>
                </div>
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          <div className={`md:hidden transition-all duration-300 overflow-hidden ${isMobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
            <div className="bg-white/80 backdrop-blur-lg rounded-2xl border border-gray-200 shadow-lg mt-2 p-4">
              {/* Mobile Navigation Links */}
              <div className="space-y-2">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      setActiveNav(link.name);
                    }}
                    className="block px-4 py-3 text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-white rounded-xl transition-all duration-300"
                  >
                    {link.name}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </nav>
      <HeroSection />
    </>
  );
}

export default Navbar;
