import React from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  MessageCircle,
  Phone,
  Send,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { useBusinessData } from '../context/BusinessContext';
import { ProductCard } from '../components/ProductCard';
import { BUSINESS_VERIFIED } from '../data/verifiedData';
import { buildWhatsAppUrl, formatPhoneHref } from '../utils/contact';

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { products } = useBusinessData();

  const product = products.find((p) => p.slug === slug);

  if (!product) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center">
        <h1 className="font-display text-3xl font-extrabold text-navy">Product Not Found</h1>
        <p className="mt-3 text-sm text-slate-600">
          The product you are looking for may have moved or is no longer active.
        </p>
        <Link
          to="/products"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-grad-royal-cyan px-6 py-3 text-sm font-bold text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Products
        </Link>
      </div>
    );
  }

  const related = products
    .filter((p) => p.category_slug === product.category_slug && p.id !== product.id)
    .slice(0, 4);

  const waHref = buildWhatsAppUrl(
    `Hello K.M Enterprises, I would like a quotation and availability details for:\nProduct: ${product.name}\nModel: ${product.model_number}\nRating: ${product.power_rating} (${product.application_summary})`
  );

  return (
    <div className="bg-slate-50 pb-16 dark:bg-[#050f1d]">
      <div className="bg-navy py-5 text-slate-300 dark:bg-[#030a14]">
        <div className="flex w-full items-center gap-2 px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-12 text-xs">
          <Link to="/" className="hover:text-white">Home</Link>
          <span>/</span>
          <Link to="/products" className="hover:text-white">Products</Link>
          <span>/</span>
          <span className="text-cyan-300 truncate">{product.name}</span>
        </div>
      </div>

      <section className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-12 py-10">
        <Link
          to="/products"
          className="mb-6 inline-flex items-center gap-1.5 text-sm font-bold text-royal hover:text-electric dark:text-cyan-300"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Catalogue
        </Link>

        <div className="grid grid-cols-1 gap-8 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-premium dark:border-slate-800 dark:bg-slate-900 lg:grid-cols-12">
          {/* Product Image */}
          <div className="lg:col-span-6">
            <div
              className={`overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-700 ${
                product.is_spec_sheet ? 'bg-white p-4' : 'bg-slate-100 dark:bg-slate-800'
              }`}
            >
              <img
                src={product.image_url}
                alt={product.name}
                className={`mx-auto max-h-[560px] w-full ${
                  product.is_spec_sheet ? 'object-contain' : 'object-cover rounded-xl'
                }`}
              />
            </div>
          </div>

          {/* Product Details */}
          <div className="flex flex-col lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-royal/10 px-3 py-1 text-xs font-bold uppercase tracking-wide text-royal dark:bg-cyanbrand/20 dark:text-cyan-200">
                {product.category_name}
              </span>
              {product.model_number && (
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                  Model: {product.model_number}
                </span>
              )}
            </div>

            <h1 className="mt-3 font-display text-2xl sm:text-4xl font-extrabold text-navy dark:text-white">
              {product.name}
            </h1>
            <p className="mt-1 text-sm font-semibold text-electric dark:text-cyan-300">{product.series}</p>

            <div className="mt-5 flex flex-wrap gap-3">
              <div className="inline-flex items-center gap-2 rounded-xl bg-ice px-4 py-2.5 text-sm font-bold text-navy dark:bg-electric/20 dark:text-cyan-200">
                <Zap className="h-4 w-4 text-orangebrand" />
                {product.power_rating}
              </div>
              <div className="inline-flex items-center gap-2 rounded-xl bg-slate-100 px-4 py-2.5 text-sm font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                {product.application_summary}
              </div>
            </div>

            <p className="mt-5 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {product.summary}
            </p>

            {/* Specifications Table */}
            <div className="mt-6">
              <h2 className="font-display text-sm font-bold uppercase tracking-wider text-navy dark:text-white mb-3">
                Verified Technical Specifications
              </h2>
              <div className="overflow-hidden rounded-2xl border border-slate-200 divide-y divide-slate-200 dark:border-slate-700 dark:divide-slate-700">
                {product.specs.map((spec, idx) => (
                  <div
                    key={idx}
                    className="grid grid-cols-1 gap-1 bg-slate-50/50 px-4 py-3 dark:bg-slate-800/60 sm:grid-cols-3"
                  >
                    <div className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                      {spec.specLabel}
                    </div>
                    <div className="flex items-start gap-2 text-sm font-semibold text-navy dark:text-white sm:col-span-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-turquoise" />
                      <span>{spec.specValue}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 rounded-2xl border border-cyan-200 bg-ice/70 p-4 text-xs text-slate-700 dark:border-cyanbrand/30 dark:bg-slate-800 dark:text-slate-200">
              <div className="flex items-center gap-2 font-bold text-navy dark:text-white mb-1">
                <ShieldCheck className="h-4 w-4 text-royal dark:text-cyan-300" />
                Price &amp; Availability on Request
              </div>
              No unverified prices are listed online. Contact K.M Enterprises directly for genuine
              dealer quotation, GST billing ({BUSINESS_VERIFIED.gstin}), and warranty details.
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 min-w-[200px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg hover:from-emerald-500 hover:to-teal-500"
              >
                <MessageCircle className="h-5 w-5" />
                WhatsApp for Price
              </a>
              <Link
                to={`/contact?division=enterprises&item=${encodeURIComponent(product.name)}`}
                className="inline-flex flex-1 min-w-[200px] items-center justify-center gap-2 rounded-xl bg-grad-navy-electric px-6 py-3.5 text-sm font-bold text-white shadow-lg"
              >
                <Send className="h-4 w-4" />
                Send Enquiry
              </Link>
              <a
                href={formatPhoneHref(BUSINESS_VERIFIED.phones[0].tel)}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3.5 text-sm font-bold text-navy hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-700 tabular-nums"
              >
                <Phone className="h-4 w-4 text-royal dark:text-cyan-300" />
                {BUSINESS_VERIFIED.phones[0].display}
              </a>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div className="mt-14">
            <h2 className="font-display text-2xl font-extrabold text-navy dark:text-white mb-6">
              Related Products
            </h2>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
