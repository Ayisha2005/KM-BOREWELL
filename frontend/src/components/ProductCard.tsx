import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle, Zap } from 'lucide-react';
import { Product } from '../types';
import { buildWhatsAppUrl } from '../utils/contact';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const waHref = buildWhatsAppUrl(
    `Hello K.M Enterprises, please share the price and availability for: ${product.name} (${product.power_rating}).`
  );

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-electric/40 hover:shadow-premium dark:border-slate-700/70 dark:bg-slate-900 dark:hover:border-cyanbrand/50">
      <Link
        to={`/products/${product.slug}`}
        className={`relative block overflow-hidden ${
          product.is_spec_sheet ? 'bg-white aspect-[4/4.3] p-3' : 'bg-slate-100 dark:bg-slate-800 aspect-[4/3]'
        }`}
      >
        <img
          src={product.image_url}
          alt={product.name}
          loading="lazy"
          className={`h-full w-full transition-transform duration-500 group-hover:scale-[1.04] ${
            product.is_spec_sheet ? 'object-contain' : 'object-cover'
          }`}
        />
        <span className="absolute left-3 top-3 rounded-full bg-navy/90 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
          {product.category_name}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-royal dark:text-cyan-300">
          {product.series}
        </div>
        <h3 className="font-display text-base font-bold text-navy dark:text-white group-hover:text-electric dark:group-hover:text-cyan-300 transition-colors">
          <Link to={`/products/${product.slug}`}>{product.name}</Link>
        </h3>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {product.power_rating && (
            <span className="inline-flex items-center gap-1 rounded-lg bg-ice px-2.5 py-1 text-[11px] font-semibold text-royal dark:bg-electric/20 dark:text-cyan-200">
              <Zap className="h-3 w-3 text-orangebrand" />
              {product.power_rating}
            </span>
          )}
          {product.application_summary && (
            <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300">
              {product.application_summary}
            </span>
          )}
        </div>

        <div className="mt-auto pt-4 flex items-center gap-2">
          <Link
            to={`/products/${product.slug}`}
            className="inline-flex flex-1 items-center justify-center gap-1 rounded-xl border border-royal/25 bg-ice/60 px-3 py-2 text-xs font-bold text-royal transition hover:bg-royal hover:text-white dark:border-cyanbrand/35 dark:bg-slate-800 dark:text-cyan-200 dark:hover:bg-cyanbrand dark:hover:text-navy"
          >
            Details
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 px-3 py-2 text-xs font-bold text-white transition hover:from-emerald-500 hover:to-teal-500"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            Enquire
          </a>
        </div>
      </div>
    </article>
  );
};
