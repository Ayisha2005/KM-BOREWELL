import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, ShieldCheck, Building2, Wrench, Droplets } from 'lucide-react';
import { BUSINESS_VERIFIED } from '../data/verifiedData';
import { ScrollReveal } from '../components/ScrollReveal';

export const AboutPage: React.FC = () => {
  return (
    <div>
      {/* Hero */}
      <section className="bg-grad-navy-purple py-14 sm:py-20 text-white">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-12">
          <div className="max-w-4xl">
            <span className="inline-block rounded-full bg-cyanbrand/20 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-cyan-200">
              Who We Are
            </span>
            <h1 className="mt-3 font-display text-3xl sm:text-5xl font-extrabold leading-tight">
              About K.M Borewells &amp; K.M Enterprises
            </h1>
            <p className="mt-4 text-sm sm:text-base text-slate-200 leading-relaxed">
              Two specialized business divisions led by Proprietor{' '}
              <strong className="text-white">{BUSINESS_VERIFIED.proprietor}</strong> — built to
              provide Sriperumbudur and surrounding areas with reliable groundwater access and
              genuine C.R.I. pumping equipment.
            </p>
          </div>
        </div>
      </section>

      {/* Two Divisions */}
      <section className="bg-grad-ice py-16">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-12">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-6">
              <span className="inline-block rounded-full bg-royal/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-royal dark:bg-cyanbrand/15 dark:text-cyan-300">
                Our Structure
              </span>
              <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-navy dark:text-white">
                Why We Operate Two Specialized Divisions
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
                In the borewell industry, drilling a borewell and supplying the right electric motor
                are two distinct crafts. Operating cleanly under two dedicated names ensures
                specialist execution and clear billing documentation for every customer:
              </p>

              <div className="space-y-4">
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy text-cyanbrand">
                      <Wrench className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-extrabold text-navy dark:text-white">
                        1. K.M Borewells (Field Services)
                      </h3>
                      <span className="text-xs font-semibold text-royal dark:text-cyan-300">Sriperumbudur - 602 105</span>
                    </div>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-300">
                    Handles hydraulic borewell drilling (4.5&quot; – 12&quot; DIA), casing pipe
                    installation, high-pressure air-compressor flushing, satellite water detection,
                    camera scanning, and sub motor/pipe rescue.
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purplebrand text-white">
                      <Building2 className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-extrabold text-navy dark:text-white">
                        2. K.M Enterprises (Authorised Dealer Shop)
                      </h3>
                      <span className="text-xs font-semibold text-purplebrand dark:text-violet-300">
                        Authorised C.R.I. Pumps Dealer
                      </span>
                    </div>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-300">
                    Our retail showroom on Bangalore High Road supplying genuine C.R.I. submersible
                    pumps, monoblocks, openwell &amp; sewage pumps, automatic controllers, UPVC
                    pipes, flat cables, and solar pumping systems.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5">
              {/* Uncropped 16:9 full storefront exterior so shop signboard at top is NEVER cut off */}
              <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-2 shadow-premium dark:border-slate-700 dark:bg-slate-900">
                <img
                  src="/assets/showroom/storefront-exterior.jpg"
                  alt="K.M Borewells full storefront signboard exterior on Bangalore High Road, Sriperumbudur"
                  className="aspect-[16/9] h-auto w-full rounded-2xl bg-slate-950 object-contain"
                />
                <div className="px-3 pt-2.5 pb-1 text-center text-xs font-medium text-slate-500 dark:text-slate-400">
                  K.M Borewells &amp; K.M Enterprises Showroom — Opp. Jaya Hospital, Sriperumbudur
                </div>
              </div>
              <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <div className="h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-slate-200 bg-white p-1">
                  <img
                    src="/assets/logo/kmbs-logo.jpg"
                    alt="K.M Borewells official logo"
                    className="h-full w-full object-contain"
                  />
                </div>
                <div>
                  <div className="font-display text-lg font-extrabold text-navy dark:text-white">
                    {BUSINESS_VERIFIED.proprietor}
                  </div>
                  <div className="text-xs font-semibold text-royal dark:text-cyan-300">
                    Proprietor — K.M Borewells &amp; K.M Enterprises
                  </div>
                  <div className="mt-1 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 tabular-nums">
                    <ShieldCheck className="h-4 w-4 text-turquoise" />
                    GSTIN: {BUSINESS_VERIFIED.gstin}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Official Credentials */}
      <section className="bg-white py-16 dark:bg-[#050f1d]">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-12">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-navy dark:text-white">
              Verified Business Credentials
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Only verified facts from the official website and assets are published. Company
              founding history and additional milestones can be added by the owner anytime.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                icon: Droplets,
                title: 'K.M Borewells',
                detail: 'Borewell Drilling, Flushing, Detection, Scanning & Rescue Services',
                sub: 'Sriperumbudur - 602 105',
              },
              {
                icon: Building2,
                title: 'Authorised C.R.I. Dealer',
                detail: 'Official retail dealership under K.M Enterprises',
                sub: 'Pumps • Pipes • Wires & Cables • Solar',
              },
              {
                icon: ShieldCheck,
                title: 'GST Registered Business',
                detail: `GSTIN: ${BUSINESS_VERIFIED.gstin}`,
                sub: 'Proper tax invoices for residential & industrial buyers',
              },
            ].map((card, i) => (
              <ScrollReveal key={card.title} delay={i * 0.08}>
                <div className="h-full rounded-3xl border border-slate-200 bg-slate-50 p-7 dark:border-slate-800 dark:bg-slate-900">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-grad-royal-cyan text-white shadow">
                    <card.icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-display text-lg font-extrabold text-navy dark:text-white">{card.title}</h3>
                  <p className="mt-2 text-sm font-medium text-slate-700 dark:text-slate-200">{card.detail}</p>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{card.sub}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Service Coverage */}
      <section className="bg-grad-navy-electric py-14 text-white">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-12 text-center">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold">
            Serving Sriperumbudur &amp; Surrounding Belts
          </h2>
          <div className="mt-6 flex flex-wrap justify-center gap-2.5">
            {BUSINESS_VERIFIED.serviceAreas.map((area) => (
              <span
                key={area}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold backdrop-blur-sm"
              >
                <MapPin className="h-3.5 w-3.5 text-cyanbrand" />
                {area}
              </span>
            ))}
          </div>
          <div className="mt-8">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-grad-orange-amber px-7 py-3.5 text-sm font-bold text-white shadow-lg"
            >
              Get in Touch With Us
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
