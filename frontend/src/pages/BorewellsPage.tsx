import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { useBusinessData } from '../context/BusinessContext';
import { BorewellEstimator } from '../components/BorewellEstimator';
import { ScrollReveal } from '../components/ScrollReveal';
import { BUSINESS_VERIFIED } from '../data/verifiedData';
import { buildWhatsAppUrl, formatPhoneHref } from '../utils/contact';

const FAQS = [
  {
    q: 'When should I choose borewell flushing instead of drilling a new borewell?',
    a: 'If your existing borewell still has structural casing intact but yields muddy water, sand, or noticeably less flow than before, high-pressure air-compressor flushing is the most cost-effective first step. It clears silt buildup and reopens blocked rock fractures.',
  },
  {
    q: 'How much road width or space is needed for the drilling rig?',
    a: 'Standard hydraulic borewell lorries require clear road access and overhead clearance (free of low-hanging power cables). Call us at 81482 89007 for a quick site check before scheduling so we bring the right rig for your plot.',
  },
  {
    q: 'Can you also supply and recommend the submersible motor after drilling?',
    a: 'Yes. While drilling and flushing are billed under K.M Borewells, our sister shop K.M Enterprises is an Authorised C.R.I. Pumps Dealer supplying matching submersible motors, UPVC column pipes, flat cables, and starter panels with GST billing and warranty.',
  },
  {
    q: 'Which locations do you cover?',
    a: 'We are based at Sriperumbudur (602 105) and regularly serve Sriperumbudur, Sunguvarchatram, Oragadam, Kanchipuram, Thirumazhisai, Poonamallee, Nemili, Pennalur, and nearby residential and industrial zones.',
  },
];

export const BorewellsPage: React.FC = () => {
  const { services } = useBusinessData();
  const boreServices = services.filter((s) => s.division === 'K.M Borewells');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div>
      {/* Hero */}
      <section className="bg-grad-navy-electric py-14 sm:py-20 text-white">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-12">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-cyanbrand/20 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-cyan-200">
                Drilling &amp; Flushing Division
              </div>
              <h1 className="font-display text-3xl sm:text-5xl font-extrabold leading-tight">
                K.M Borewells — Precision Drilling, Flushing &amp; Rescue
              </h1>
              <p className="mt-4 text-sm sm:text-base text-slate-200 leading-relaxed">
                Dependable hydraulic borewell drilling (4.5&quot; to 12&quot; DIA), high-pressure
                air-compressor flushing, satellite water detection, camera scanning, and sub motor
                rescue across Sriperumbudur (602 105), Oragadam, and Kanchipuram District.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="#estimator"
                  className="inline-flex items-center gap-2 rounded-full bg-grad-orange-amber px-6 py-3 text-sm font-bold text-white shadow-lg"
                >
                  Open Scope Estimator
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href={formatPhoneHref(BUSINESS_VERIFIED.phones[0].tel)}
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-bold text-white hover:bg-white/20 tabular-nums"
                >
                  <Phone className="h-4 w-4 text-cyanbrand" />
                  {BUSINESS_VERIFIED.phones[0].display}
                </a>
              </div>
            </div>
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-white/20 bg-white/10 p-2 shadow-2xl">
                <img
                  src="/assets/borewells/hero-rig.jpg"
                  alt="K.M Borewells hydraulic drilling rig"
                  className="h-72 sm:h-80 w-full rounded-2xl object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Breakdown */}
      <section className="bg-grad-ice py-16">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-12 space-y-10">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-navy dark:text-white">
              Complete Borewell Field Services
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-300">
              Verified services from the existing website and official K.M Borewells banner.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {boreServices.map((svc, idx) => (
              <ScrollReveal key={svc.id} delay={idx * 0.05}>
                <div className="flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:shadow-premium dark:border-slate-800 dark:bg-slate-900">
                  <div className="h-56 overflow-hidden bg-slate-100 dark:bg-slate-800">
                    <img
                      src={svc.image_url}
                      alt={svc.title}
                      loading="lazy"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="text-xs font-bold uppercase tracking-wider text-royal dark:text-cyan-300">
                      {svc.subtitle}
                    </div>
                    <h3 className="mt-1 font-display text-xl font-extrabold text-navy dark:text-white">
                      {svc.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{svc.description}</p>
                    <ul className="mt-4 space-y-2 text-sm text-slate-700 dark:text-slate-200">
                      {svc.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-turquoise" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto pt-5 flex flex-wrap gap-2.5">
                      <a
                        href={buildWhatsAppUrl(
                          `Hello K.M Borewells, I would like to enquire about: ${svc.title}.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-500"
                      >
                        <MessageCircle className="h-4 w-4" />
                        Book on WhatsApp
                      </a>
                      <Link
                        to={`/contact?division=borewells&item=${encodeURIComponent(svc.title)}`}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-royal/25 px-4 py-2.5 text-xs font-bold text-royal hover:bg-ice"
                      >
                        Request Site Visit
                      </Link>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Scope Estimator */}
      <section id="estimator" className="bg-slate-50 py-16 scroll-mt-24 dark:bg-[#050f1d]">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-12">
          <div className="mb-8 text-center max-w-2xl mx-auto">
            <span className="inline-block rounded-full bg-purplebrand/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-purplebrand dark:bg-violet-500/20 dark:text-violet-300">
              Interactive Planning Tool
            </span>
            <h2 className="mt-2 font-display text-2xl sm:text-4xl font-extrabold text-navy dark:text-white">
              Estimate Your Borewell Scope
            </h2>
          </div>
          <BorewellEstimator />
        </div>
      </section>

      {/* FAQs */}
      <section className="bg-white py-16 dark:bg-[#071426]">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-12">
          <h2 className="text-center font-display text-2xl sm:text-3xl font-extrabold text-navy dark:text-white mb-8">
            Borewell Drilling &amp; Flushing FAQs
          </h2>
          <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-2">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-900"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-sm sm:text-base font-bold text-navy dark:text-white"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-royal dark:text-cyan-300 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Cross-link to Enterprises */}
      <section className="bg-grad-royal-cyan py-12 text-white">
        <div className="flex w-full flex-col items-start justify-between gap-5 px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-12 md:flex-row md:items-center">
          <div>
            <h3 className="font-display text-2xl font-extrabold">
              Need a Matched C.R.I. Motor After Drilling?
            </h3>
            <p className="mt-1 text-sm text-cyan-50">
              Visit our sister showroom K.M Enterprises for genuine pumps, UPVC pipes, cables &amp; starters.
            </p>
          </div>
          <Link
            to="/enterprises"
            className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-royal shadow-lg hover:bg-ice"
          >
            Visit K.M Enterprises
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};
