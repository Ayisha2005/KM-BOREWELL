import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Phone, ShieldCheck, MessageCircle } from 'lucide-react';
import { useBusinessData } from '../context/BusinessContext';
import { ProductCard } from '../components/ProductCard';
import { BUSINESS_VERIFIED } from '../data/verifiedData';
import { buildWhatsAppUrl, formatPhoneHref } from '../utils/contact';

export const EnterprisesPage: React.FC = () => {
  const { categories, products } = useBusinessData();
  const featured = products.slice(0, 8);

  return (
    <div>
      {/* Hero */}
      <section className="bg-grad-purple-electric py-14 sm:py-20 text-white">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-12">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-amber-200">
                Authorised Dealer • C.R.I. Pumps
              </div>
              <h1 className="font-display text-3xl sm:text-5xl font-extrabold leading-tight">
                K.M Enterprises — Motors, Pipes, Cables &amp; Solar
              </h1>
              <p className="mt-4 text-sm sm:text-base text-slate-100 leading-relaxed">
                Our standalone retail showroom opposite Jaya Hospital on Bangalore High Road,
                Sriperumbudur — supplying genuine C.R.I. pumping equipment with GST billing (
                {BUSINESS_VERIFIED.gstin}) and official dealer warranty support.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/products"
                  className="inline-flex items-center gap-2 rounded-full bg-grad-orange-amber px-6 py-3 text-sm font-bold text-white shadow-lg"
                >
                  Browse Full Catalogue ({products.length})
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={buildWhatsAppUrl(
                    'Hello K.M Enterprises, I would like a quotation for C.R.I. pumps / pipes / cables.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-bold text-white hover:bg-white/20"
                >
                  <MessageCircle className="h-4 w-4" />
                  Request Quote
                </a>
              </div>
            </div>
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-white/20 bg-white p-2 shadow-2xl">
                <img
                  src="/assets/showroom/showroom-interior.jpg"
                  alt="K.M Enterprises showroom interior with C.R.I. pumps, pipes and cables"
                  className="h-72 sm:h-80 w-full rounded-2xl object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* C.R.I. Banner */}
      <section className="bg-white py-10 border-b border-slate-200 dark:bg-[#071426] dark:border-slate-800">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-12">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 sm:p-3 shadow-sm">
            <img
              src="/assets/banner/cri-range-banner.jpg"
              alt="C.R.I. Pumps — Pipes, Wires & Cables, Solar"
              className="mx-auto h-auto max-h-[520px] w-full object-contain"
            />
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="bg-grad-ice py-14">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-12">
          <div className="mb-8 text-center">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-navy dark:text-white">
              Shop by Product Category
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                to={`/products?category=${encodeURIComponent(cat.slug)}`}
                className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-electric/40 hover:shadow-premium dark:border-slate-800 dark:bg-slate-900"
              >
                <div>
                  <div className="font-display text-lg font-bold text-navy dark:text-white group-hover:text-electric dark:group-hover:text-cyan-300">
                    {cat.name}
                  </div>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">{cat.description}</p>
                </div>
                <ArrowRight className="h-5 w-5 shrink-0 text-royal dark:text-cyan-300 transition-transform group-hover:translate-x-1" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Product Preview */}
      <section className="bg-slate-50 py-16 dark:bg-[#050f1d]">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-12">
          <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-navy dark:text-white">
                In-Stock Spec Sheet Highlights
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                Contact us for current pricing — no unverified prices are displayed online.
              </p>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 rounded-full bg-grad-royal-cyan px-5 py-2.5 text-sm font-bold text-white shadow"
            >
              View All {products.length} Products
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Showroom Visit Card */}
      <section className="bg-white py-16 dark:bg-[#071426]">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-12">
          <div className="grid grid-cols-1 items-center overflow-hidden rounded-3xl border border-slate-200 bg-navy text-white shadow-2xl dark:border-slate-700 lg:grid-cols-12">
            <div className="p-8 sm:p-10 lg:col-span-6">
              <span className="inline-block rounded-full bg-cyanbrand/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-cyan-300">
                Visit Our Showroom
              </span>
              <h3 className="mt-3 font-display text-2xl sm:text-3xl font-extrabold">
                K.M Enterprises — Sriperumbudur
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Not sure which HP submersible pump or cable gauge suits your borewell depth? Bring
                your borewell depth &amp; water level details for honest depth-matched sizing.
              </p>
              <div className="mt-6 space-y-3 text-sm">
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-cyanbrand" />
                  <span>{BUSINESS_VERIFIED.address}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="h-5 w-5 shrink-0 text-turquoise" />
                  <span>
                    Proprietor: <strong>{BUSINESS_VERIFIED.proprietor}</strong> • GSTIN:{' '}
                    <strong className="tabular-nums">{BUSINESS_VERIFIED.gstin}</strong>
                  </span>
                </div>
                <div className="flex flex-wrap gap-3 pt-3">
                  {BUSINESS_VERIFIED.phones.map((ph) => (
                    <a
                      key={ph.tel}
                      href={formatPhoneHref(ph.tel)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-4 py-2 text-xs font-bold text-white hover:bg-electric tabular-nums"
                    >
                      <Phone className="h-3.5 w-3.5 text-cyanbrand" />
                      {ph.display}
                    </a>
                  ))}
                </div>
              </div>
            </div>
            <div className="bg-slate-950 p-2 lg:col-span-6">
              <img
                src="/assets/showroom/storefront-exterior.jpg"
                alt="K.M Borewells and K.M Enterprises full storefront signboard in Sriperumbudur"
                className="aspect-[16/9] h-auto w-full rounded-2xl object-contain"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
