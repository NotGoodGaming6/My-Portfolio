import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Menu, X, Terminal as TerminalIcon, Globe, Sun, Moon, ChevronUp } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

const Layout = ({ children }) => {
  const { language, setLanguage, t } = useLanguage();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'dark');
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    const handleScroll = () => {
      const shouldShow = window.scrollY > 320;
      setShowBackToTop((prev) => (prev === shouldShow ? prev : shouldShow));
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: t('nav.home'), path: '/' },
    { name: t('nav.projects'), path: '/projects' },
    { name: t('nav.blog'), path: '/blog' },
    { name: t('nav.about'), path: '/about' },
    { name: t('nav.contact'), path: '/contact' },
  ];

  const languages = ['AZ', 'EN', 'RU'];

  const prefetchRoute = (path) => {
    switch (path) {
      case '/': import('@/pages/Home/HomePage'); break;
      case '/projects': import('@/pages/Projects/ProjectsPage'); break;
      case '/about': import('@/pages/About/AboutPage'); break;
      case '/blog': import('@/pages/Blog/BlogPage'); break;
      case '/contact': import('@/pages/Contact/ContactPage'); break;
      default: break;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-on-surface relative selection:bg-primary-container selection:text-on-primary-container overflow-x-clip transition-colors duration-300">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-primary focus:text-background focus:rounded font-label-sm text-xs font-bold"
      >
        Skip to content
      </a>

      <nav className="bg-background/85 backdrop-blur-xl fixed top-0 w-full z-40 border-b border-white/10 transition-colors duration-300">
        
        <motion.div
          className="absolute top-0 left-0 right-0 h-[2px] bg-primary origin-left"
          style={{ scaleX }}
        />

        <div className="max-w-7xl mx-auto px-4 md:px-6 h-20 flex items-center justify-between">
          <Link 
            to="/" 
            className="font-display-lg text-lg sm:text-xl text-primary tracking-tighter flex items-center gap-2 whitespace-nowrap"
          >
            <TerminalIcon className="w-5 h-5 text-primary shrink-0" />
            <span>ELVİN NƏBİYEV</span>
          </Link>

          <ul className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.path}>
                <NavLink
                  to={link.path}
                  onMouseEnter={() => prefetchRoute(link.path)}
                  className={({ isActive }) =>
                    `font-label-sm text-xs uppercase tracking-widest transition-colors py-1 whitespace-nowrap ${
                      isActive
                        ? 'text-primary border-b-2 border-primary font-bold'
                        : 'text-on-surface-variant hover:text-primary'
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              </li>
            ))}
          </ul>
          
          <div className="hidden md:flex items-center gap-4">
            
            <button
              type="button"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="relative w-12 h-6 rounded-full bg-white/10 p-0.5 border border-white/15 transition-colors flex items-center cursor-pointer"
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              <div 
                className={`w-5 h-5 rounded-full flex items-center justify-center transition-transform duration-300 shadow-sm ${
                  theme === 'light' ? 'translate-x-6 bg-amber-400 text-amber-950' : 'translate-x-0 bg-primary text-background'
                }`}
              >
                {theme === 'dark' ? <Moon className="w-3 h-3" /> : <Sun className="w-3 h-3" />}
              </div>
            </button>

            <div className="flex items-center gap-1.5 bg-white/5 border border-white/10 rounded px-2 py-1.5">
              <Globe className="w-3.5 h-3.5 text-on-surface-variant" />
              {languages.map((lang) => (
                <button
                  type="button"
                  key={lang}
                  onClick={() => setLanguage(lang)}
                  className={`px-2 py-0.5 rounded font-label-sm text-xs font-bold transition-colors cursor-pointer ${
                    language === lang
                      ? 'bg-primary text-background'
                      : 'text-on-surface-variant hover:text-primary'
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>

          </div>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-primary min-w-[44px] min-h-[44px] flex items-center justify-center cursor-pointer"
            aria-label={isMobileMenuOpen ? 'Close mobile menu' : 'Open mobile menu'}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -15, scaleY: 0.95 }}
              animate={{ opacity: 1, y: 0, scaleY: 1 }}
              exit={{ opacity: 0, y: -15, scaleY: 0.95 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformOrigin: 'top center' }}
              className="md:hidden absolute top-20 left-0 w-full bg-background/95 border-b border-white/10 backdrop-blur-xl flex flex-col py-6 px-4 z-30 shadow-2xl"
            >
              <ul className="flex flex-col gap-6 mb-6">
                {navLinks.map((link, index) => (
                  <motion.li 
                    key={link.path}
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + index * 0.04, duration: 0.25 }}
                  >
                    <NavLink
                      to={link.path}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={({ isActive }) =>
                        `font-label-sm text-[14px] uppercase tracking-widest block py-2 ${
                          isActive ? 'text-primary font-bold' : 'text-on-surface-variant'
                        }`
                      }
                    >
                      {link.name}
                    </NavLink>
                  </motion.li>
                ))}
              </ul>
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25, duration: 0.25 }}
                className="flex flex-col gap-4"
              >
                <div className="flex items-center justify-between border border-white/10 rounded px-4 py-3 bg-white/5">
                  <span className="font-label-sm text-xs text-on-surface-variant uppercase flex items-center gap-2">
                    {theme === 'dark' ? <Moon className="w-4 h-4 text-primary" /> : <Sun className="w-4 h-4 text-yellow-400" />} Mode
                  </span>
                  <button
                    type="button"
                    onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                    aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                    className="relative w-12 h-6 rounded-full bg-white/10 p-0.5 border border-white/15 transition-colors flex items-center cursor-pointer"
                  >
                    <div 
                      className={`w-5 h-5 rounded-full flex items-center justify-center transition-transform duration-300 shadow-sm ${
                        theme === 'light' ? 'translate-x-6 bg-amber-400 text-amber-950' : 'translate-x-0 bg-primary text-background'
                      }`}
                    >
                      {theme === 'dark' ? <Moon className="w-3 h-3" /> : <Sun className="w-3 h-3" />}
                    </div>
                  </button>
                </div>

                <div className="flex items-center justify-between border border-white/10 rounded px-4 py-3 bg-white/5">
                  <span className="font-label-sm text-xs text-on-surface-variant uppercase flex items-center gap-2">
                    <Globe className="w-4 h-4" /> Language
                  </span>
                  <div className="flex gap-2">
                    {languages.map((lang) => (
                      <button
                        type="button"
                        key={lang}
                        onClick={() => {
                          setLanguage(lang);
                          setIsMobileMenuOpen(false);
                        }}
                        className={`px-3 py-1 rounded font-label-sm text-xs font-bold transition-colors cursor-pointer ${
                          language === lang ? 'bg-primary text-background' : 'border border-white/10 text-on-surface-variant'
                        }`}
                      >
                        {lang}
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main id="main-content" className="flex-grow pt-20 relative z-10">
        {children}
      </main>

      <footer className="border-t border-white/10 py-12 bg-background relative z-10 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          
          <div className="flex flex-col gap-2">
            <Link to="/" className="font-display-lg text-xl text-primary tracking-tighter flex items-center gap-2">
              <TerminalIcon className="w-5 h-5 text-primary" />
              <span>ELVİN NƏBİYEV</span>
            </Link>
            <p className="font-body-md text-xs text-on-surface-variant max-w-sm">
              Full-Stack Software Engineer — Bakı Dövlət Universiteti (BDU) & Codeart Mentorship.
            </p>
          </div>

          <div className="flex flex-wrap gap-6 text-on-surface-variant font-label-sm text-xs uppercase">
            <Link to="/" className="hover:text-primary transition-colors">{t('nav.home')}</Link>
            <Link to="/projects" className="hover:text-primary transition-colors">{t('nav.projects')}</Link>
            <Link to="/blog" className="hover:text-primary transition-colors">{t('nav.blog')}</Link>
            <Link to="/about" className="hover:text-primary transition-colors">{t('nav.about')}</Link>
            <Link to="/contact" className="hover:text-primary transition-colors">{t('nav.contact')}</Link>
          </div>

          <div className="flex flex-col items-start md:items-end gap-2">
            <div className="font-code-snippet text-xs text-on-surface-variant">
              © {new Date().getFullYear()} Elvin Nəbiyev. {t('nav.rights')}
            </div>
            <div className="flex items-center gap-2 font-label-sm text-[11px] text-on-surface-variant uppercase">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              <span>{t('home.location')}</span>
            </div>
          </div>

        </div>
      </footer>

      <motion.button
        type="button"
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: showBackToTop ? 1 : 0, scale: showBackToTop ? 1 : 0.85 }}
        transition={{ duration: 0.25 }}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className={`fixed bottom-6 right-6 z-40 p-3 rounded-full bg-primary text-background shadow-lg hover:opacity-90 active:scale-95 transition-all cursor-pointer ${showBackToTop ? 'pointer-events-auto' : 'pointer-events-none'}`}
        aria-label="Scroll to top"
        title="Yuxarı qalx / Scroll to Top"
      >
        <ChevronUp className="w-5 h-5 stroke-[2.5]" />
      </motion.button>
    </div>
  );
};

export default Layout;
