import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Phone, MapPin, ShieldCheck, Send, Sun, Moon } from 'lucide-react';
import { BUSINESS_VERIFIED } from '../data/verifiedData';
import { formatPhoneHref, buildWhatsAppUrl } from '../utils/contact';
import { useTheme } from '../context/ThemeContext';
import { SocialIcons } from './SocialIcons';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/borewells', label: 'K.M Borewells' },
  { to: '/enterprises', label: 'K.M Enterprises' },
  { to: '/products', label: 'Products' },
  { to: '/services', label: 'Services' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/about', label: 'About Us' },
  { to: '/contact', label: 'Contact' },
];

export const Navbar: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { isDark, toggleTheme } = useTheme();
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top Utility Bar — Desktop */}
      <div className="hidden bg-navy text-slate-200 lg:block border-b border-white/10 dark:bg-[#030a14] dark:border-cyanbrand/15">
        <div className="flex w-full items-center justify-between px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-12 py-1.5 text-xs">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-cyanbrand" />
              {BUSINESS_VERIFIED.shortAddress}
            </span>
            <span className="text-white/25">|</span>
            <span className="inline-flex items-center gap-1.5 tabular-nums">
              <ShieldCheck className="h-3.5 w-3.5 text-turquoise" />
              GSTIN: <strong className="font-semibold text-white">{BUSINESS_VERIFIED.gstin}</strong>
            </span>
          </div>
          <div className="flex items-center gap-4 tabular-nums">
            {BUSINESS_VERIFIED.phones.map((p, idx) => (
              <a
                key={p.tel}
                href={formatPhoneHref(p.tel)}
                className="inline-flex items-center gap-1 font-medium text-slate-100 transition hover:text-cyanbrand"
              >
                {idx === 0 && <Phone className="h-3.5 w-3.5 text-cyanbrand" />}
                {p.display}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav
        aria-label="Main navigation"
        className={`w-full transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 dark:bg-[#071426]/95 backdrop-blur-md shadow-lg border-b border-slate-200/80 dark:border-white/10'
            : 'bg-white dark:bg-[#071426] border-b border-slate-200/70 dark:border-white/10'
        }`}
      >
        <div className="flex w-full items-center justify-between gap-2 px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-12 py-2.5">
          {/* Official Logo */}
          <Link to="/" className="flex shrink-0 items-center gap-2.5 group">
            <div className="h-11 w-11 sm:h-12 sm:w-12 overflow-hidden rounded-xl bg-white p-0.5 shadow-sm ring-1 ring-slate-200 dark:ring-cyanbrand/35 transition group-hover:ring-electric">
              <img
                src="/assets/logo/kmbs-logo.jpg"
                alt="K.M Borewells Official Logo"
                className="h-full w-full object-contain"
              />
            </div>
            <div className="leading-tight">
              <div className="font-display text-sm sm:text-base font-extrabold tracking-tight text-navy dark:text-white">
                K.M Borewells
              </div>
              <div className="text-[11px] font-semibold text-royal dark:text-cyan-300">
                &amp; K.M Enterprises
              </div>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-0.5 xl:gap-1 2xl:gap-1.5">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `whitespace-nowrap rounded-lg px-2 xl:px-2.5 2xl:px-3.5 py-2 text-[12px] xl:text-[13px] 2xl:text-sm font-semibold transition-all ${
                    isActive
                      ? 'bg-electric/10 text-royal dark:bg-cyanbrand/20 dark:text-cyan-200'
                      : 'text-slate-700 hover:bg-slate-100 hover:text-navy dark:text-slate-200 dark:hover:bg-white/10 dark:hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>

          {/* Desktop Right Actions */}
          <div className="hidden lg:flex shrink-0 items-center gap-2">
            {/* Morning / Night Theme Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to Morning (Light) Theme' : 'Switch to Night (Dark) Theme'}
              title={isDark ? 'Switch to Morning Theme' : 'Switch to Night Theme'}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-slate-200 bg-slate-100 px-3 text-xs font-bold text-navy transition hover:border-electric/40 hover:bg-ice dark:border-cyanbrand/35 dark:bg-slate-800/90 dark:text-amber-300 dark:hover:bg-slate-700"
            >
              {isDark ? (
                <>
                  <Sun className="h-3.5 w-3.5 text-amber-300" />
                  <span className="hidden 2xl:inline">Morning</span>
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5 text-royal" />
                  <span className="hidden 2xl:inline">Night</span>
                </>
              )}
            </button>

            <div className="hidden xl:block">
              <SocialIcons variant={isDark ? 'dark' : 'light'} size="sm" />
            </div>
            <Link
              to="/contact"
              className="inline-flex whitespace-nowrap items-center gap-1.5 rounded-full bg-gradient-to-r from-royal via-electric to-cyanbrand px-4 py-2 text-xs font-bold uppercase tracking-wide text-white shadow-md transition hover:shadow-glow hover:-translate-y-0.5"
            >
              <Send className="h-3.5 w-3.5" />
              Enquiry
            </Link>
          </div>

          {/* Mobile Buttons */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to Morning Theme' : 'Switch to Night Theme'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-navy transition dark:border-cyanbrand/35 dark:bg-slate-800 dark:text-amber-300"
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4 text-royal" />}
            </button>
            <a
              href={formatPhoneHref(BUSINESS_VERIFIED.phones[0].tel)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-r from-royal to-electric text-white shadow"
              aria-label="Call K.M Borewells"
            >
              <Phone className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-navy transition hover:bg-slate-100 dark:border-white/15 dark:bg-slate-800 dark:text-white"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {open && (
          <div className="border-t border-slate-200 bg-white px-4 pb-6 pt-3 shadow-xl dark:border-white/10 dark:bg-[#071426] lg:hidden">
            <div className="grid grid-cols-1 gap-1">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `rounded-xl px-4 py-3 text-sm font-semibold transition ${
                      isActive
                        ? 'bg-gradient-to-r from-royal/10 to-cyanbrand/10 text-royal dark:from-cyanbrand/20 dark:to-electric/20 dark:text-cyan-200'
                        : 'text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-white/5'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>

            <div className="mt-4 flex flex-col gap-3 border-t border-slate-100 pt-4 dark:border-white/10">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Theme: {isDark ? 'Night Mode' : 'Morning Mode'}
                </span>
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-100 px-3 py-1.5 text-xs font-bold text-navy dark:border-cyanbrand/35 dark:bg-slate-800 dark:text-amber-300"
                >
                  {isDark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5 text-royal" />}
                  {isDark ? 'Switch to Morning' : 'Switch to Night'}
                </button>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Connect With Us
                </span>
                <SocialIcons variant={isDark ? 'dark' : 'light'} size="sm" />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <a
                  href={formatPhoneHref(BUSINESS_VERIFIED.phones[0].tel)}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-navy px-4 py-3 text-xs font-bold text-white dark:bg-electric"
                >
                  <Phone className="h-4 w-4 text-cyanbrand dark:text-white" />
                  Call Now
                </a>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-xs font-bold text-white"
                >
                  WhatsApp
                </a>
              </div>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-royal via-electric to-cyanbrand px-4 py-3 text-xs font-bold uppercase tracking-wide text-white"
              >
                <Send className="h-4 w-4" />
                Send Enquiry
              </Link>
              <p className="text-center text-[11px] text-slate-500 dark:text-slate-400">
                GSTIN: {BUSINESS_VERIFIED.gstin} • Sriperumbudur - 602 105
              </p>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
