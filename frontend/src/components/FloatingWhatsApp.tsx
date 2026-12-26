import React, { useEffect, useState } from 'react';
import { MessageCircle, ArrowUp } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/contact';

export const FloatingWhatsApp: React.FC = () => {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll to top"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-navy text-white shadow-lg ring-1 ring-white/15 transition hover:-translate-y-0.5 hover:bg-royal"
        >
          <ArrowUp className="h-5 w-5" />
        </button>
      )}
      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with K.M Borewells and K.M Enterprises"
        className="group relative flex items-center gap-2.5 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 px-4 py-3 text-white shadow-xl transition duration-300 hover:scale-105 hover:shadow-emerald-500/40"
      >
        <span className="absolute -inset-1 rounded-full bg-emerald-400/30 animate-ping pointer-events-none" />
        <MessageCircle className="relative h-6 w-6 shrink-0" />
        <span className="relative hidden text-xs font-bold uppercase tracking-wide sm:inline">
          WhatsApp
        </span>
      </a>
    </div>
  );
};
