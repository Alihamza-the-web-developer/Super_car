import { Link, useLocation } from "wouter";
import { useState, useEffect } from "react";
import { CompactThemeToggle } from "./ThemeToggle";
import { useTheme } from '@/contexts/ThemeContext';

export default function Navbar() {
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { isDarkModeAllowed } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { path: "/", label: "Home" },
    { path: "/services", label: "Services" },
    { path: "/fleet", label: "Fleet" },
    { path: "/history", label: "History" },
    { path: "/server", label: "Server" },
    { path: "/blog", label: "Blog" },
    { path: "/contact", label: "Contact" },
    { path: "/about", label: "About" },
  ];

  const handleNavClick = (href: string) => {
    if (href.startsWith("/#")) {
      const element = document.querySelector(href.substring(1));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav 
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-black/95 dark:bg-black/95 shadow-lg' 
          : 'bg-black/90 dark:bg-gray-900/90'
      } backdrop-blur-xl border-b border-white/10 dark:border-white/5`}
      style={{ backdropFilter: 'blur(20px)' }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <img 
              src="/icons/ChatGPT Image Sep 16, 2025, 07_51_19 AM.png" 
              alt="Black Car Luxury Service Logo" 
              className="h-16 w-auto transition-transform duration-300 group-hover:scale-105"
            />
            <div className="flex flex-col">
              <span className="text-white dark:text-white font-serif text-2xl font-bold tracking-tight leading-none">
                Black Car
              </span>
              <span className="text-yellow-400 dark:text-yellow-400 font-sans text-sm tracking-wider uppercase font-medium">
                Service
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <div key={link.path}>
                {link.path.startsWith("/#") ? (
                  <button
                    onClick={() => handleNavClick(link.path)}
                    className="text-white dark:text-white hover:text-luxury-gold transition-luxury text-sm font-medium tracking-wide relative group"
                    data-testid={`nav-${link.label.toLowerCase()}`}
                  >
                    {link.label}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-luxury-gold transition-luxury group-hover:w-full"></span>
                  </button>
                ) : (
                  <Link
                    href={link.path}
                    className={`text-white dark:text-white hover:text-luxury-gold transition-luxury text-sm font-medium tracking-wide relative group ${
                      location === link.path ? 'text-luxury-gold' : ''
                    }`}
                    data-testid={`nav-${link.label.toLowerCase()}`}
                  >
                    {link.label}
                    <span className={`absolute -bottom-1 left-0 h-0.5 bg-luxury-gold transition-luxury ${
                      location === link.path ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}></span>
                  </Link>
                )}
              </div>
            ))}
          </div>

          {/* Theme Toggle - Only show on allowed pages */}
          {isDarkModeAllowed && (
            <div className="flex items-center">
              <CompactThemeToggle />
            </div>
          )}

          {/* Mobile Menu Button */}
          <button
            className="md:hidden flex flex-col space-y-1 p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            data-testid="mobile-menu-toggle"
          >
            <span className={`w-6 h-0.5 bg-white transition-luxury ${isMobileMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`}></span>
            <span className={`w-6 h-0.5 bg-white transition-luxury ${isMobileMenuOpen ? 'opacity-0' : ''}`}></span>
            <span className={`w-6 h-0.5 bg-white transition-luxury ${isMobileMenuOpen ? '-rotate-45 -translate-y-1.5' : ''}`}></span>
          </button>
        </div>

        {/* Mobile Navigation */}
        <div className={`md:hidden transition-luxury overflow-hidden ${
          isMobileMenuOpen ? 'max-h-80 pb-4' : 'max-h-0'
        }`}>
          <div className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <div key={link.path}>
                {link.path.startsWith("/#") ? (
                  <button
                    onClick={() => handleNavClick(link.path)}
                    className="text-white dark:text-white hover:text-luxury-gold transition-luxury text-left w-full py-2"
                    data-testid={`mobile-nav-${link.label.toLowerCase()}`}
                  >
                    {link.label}
                  </button>
                ) : (
                  <Link
                    href={link.path}
                    className={`text-white dark:text-white hover:text-luxury-gold transition-luxury block py-2 ${
                      location === link.path ? 'text-luxury-gold' : ''
                    }`}
                    onClick={() => setIsMobileMenuOpen(false)}
                    data-testid={`mobile-nav-${link.label.toLowerCase()}`}
                  >
                    {link.label}
                  </Link>
                )}
              </div>
            ))}
            
            {/* Mobile Theme Toggle - Only show on allowed pages */}
            {isDarkModeAllowed && (
              <div className="pt-3 mt-3 border-t border-white/20">
                <div className="flex items-center justify-center">
                  <CompactThemeToggle />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
