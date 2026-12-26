import React, { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react';
import { useBusinessData } from '../context/BusinessContext';

export const GalleryPage: React.FC = () => {
  const { gallery } = useBusinessData();
  const [activeCat, setActiveCat] = useState('All');
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(gallery.map((g) => g.category)));
    return ['All', ...unique];
  }, [gallery]);

  const visible = useMemo(
    () => (activeCat === 'All' ? gallery : gallery.filter((g) => g.category === activeCat)),
    [gallery, activeCat]
  );

  useEffect(() => {
    if (selectedIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIdx(null);
      if (e.key === 'ArrowRight') setSelectedIdx((i) => (i === null ? 0 : (i + 1) % visible.length));
      if (e.key === 'ArrowLeft')
        setSelectedIdx((i) => (i === null ? 0 : (i - 1 + visible.length) % visible.length));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedIdx, visible.length]);

  const currentItem = selectedIdx !== null ? visible[selectedIdx] : null;

  return (
    <div className="min-h-[75vh] bg-slate-50 dark:bg-[#050f1d]">
      <section className="bg-grad-navy-electric py-12 sm:py-16 text-white">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-12">
          <span className="inline-block rounded-full bg-cyanbrand/20 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-cyan-200">
            Work &amp; Showroom Showcase
          </span>
          <h1 className="mt-3 font-display text-3xl sm:text-5xl font-extrabold">
            Field Operations &amp; Product Gallery
          </h1>
          <p className="mt-3 max-w-2xl text-sm sm:text-base text-slate-200">
            Drilling machinery, showroom interior &amp; exterior, UPVC pipes &amp; cables, solar
            pumping systems, and official C.R.I. Pumps product specification sheets.
          </p>
        </div>
      </section>

      <section className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-12 py-10">
        {/* Category Filters */}
        <div className="mb-8 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setActiveCat(cat);
                setSelectedIdx(null);
              }}
              className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                activeCat === cat
                  ? 'bg-grad-royal-cyan text-white shadow'
                  : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid — uses aspect-[16/9] + object-contain for storefront/banners & object-top so signboards never crop */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
          {visible.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className="group overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-sm transition hover:-translate-y-1 hover:shadow-premium dark:border-slate-800 dark:bg-slate-900"
            >
              <div
                className={`relative overflow-hidden ${
                  item.is_spec_sheet
                    ? 'aspect-[4/4.2] bg-white p-3'
                    : item.image_url.includes('storefront-exterior') || item.image_url.includes('banner')
                      ? 'aspect-[16/9] bg-slate-950'
                      : 'aspect-[16/10] bg-slate-100 dark:bg-slate-800'
                }`}
              >
                <img
                  src={item.image_url}
                  alt={item.alt_text}
                  loading="lazy"
                  className={`h-full w-full transition-transform duration-500 group-hover:scale-105 ${
                    item.is_spec_sheet || item.image_url.includes('storefront-exterior') || item.image_url.includes('banner')
                      ? 'object-contain'
                      : 'object-cover object-top'
                  }`}
                />
                <div className="absolute inset-0 flex items-center justify-center bg-navy/40 opacity-0 transition group-hover:opacity-100">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-navy shadow-lg">
                    <ZoomIn className="h-5 w-5" />
                  </span>
                </div>
              </div>
              <div className="p-4">
                <div className="text-[10px] font-bold uppercase tracking-wider text-royal dark:text-cyan-300">
                  {item.category}
                </div>
                <div className="mt-0.5 font-display text-sm font-bold text-navy dark:text-white">{item.title}</div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      {currentItem && selectedIdx !== null && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-navy/95 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={currentItem.title}
          onClick={() => setSelectedIdx(null)}
        >
          <button
            type="button"
            onClick={() => setSelectedIdx(null)}
            aria-label="Close lightbox"
            className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
          >
            <X className="h-6 w-6" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedIdx((selectedIdx - 1 + visible.length) % visible.length);
            }}
            aria-label="Previous image"
            className="absolute left-3 sm:left-6 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          <div
            className="max-h-[90vh] max-w-4xl overflow-hidden rounded-3xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex max-h-[70vh] items-center justify-center bg-slate-950 p-2 sm:p-4">
              <img
                src={currentItem.image_url}
                alt={currentItem.alt_text}
                className="max-h-[66vh] w-auto object-contain"
              />
            </div>
            <div className="flex flex-col justify-between gap-2 p-5 sm:flex-row sm:items-center">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-royal">
                  {currentItem.category}
                </div>
                <h3 className="font-display text-lg font-extrabold text-navy">
                  {currentItem.title}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-slate-600">{currentItem.description}</p>
              </div>
              <div className="shrink-0 text-xs font-bold text-slate-400 tabular-nums">
                {selectedIdx + 1} / {visible.length}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedIdx((selectedIdx + 1) % visible.length);
            }}
            aria-label="Next image"
            className="absolute right-3 sm:right-6 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
      )}
    </div>
  );
};
