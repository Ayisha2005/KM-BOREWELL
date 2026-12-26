import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Phone,
  MessageCircle,
  ShieldCheck,
  MapPin,
  Droplets,
  Wrench,
  CheckCircle2,
  Sun,
  Gauge,
  ScanEye,
  Satellite,
  Layers,
  HardHat,
  Youtube,
  Maximize2,
  X,
  ClipboardCheck,
  Sparkles,
  Sliders,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { BUSINESS_VERIFIED } from '../data/verifiedData';
import { buildWhatsAppUrl, formatPhoneHref } from '../utils/contact';
import { useBusinessData } from '../context/BusinessContext';
import { ProductCard } from '../components/ProductCard';
import { ScrollReveal } from '../components/ScrollReveal';

export const HomePage: React.FC = () => {
  const { products, services, gallery } = useBusinessData();
  const [bannerOpen, setBannerOpen] = useState(false);

  const featuredProducts = products.filter((p) => p.is_featured).slice(0, 8);
  const previewGallery = gallery.filter((g) => !g.is_spec_sheet).slice(0, 6);

  useEffect(() => {
    if (!bannerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setBannerOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [bannerOpen]);

  return (
    <div className="w-full">
      {/* A. CINEMATIC HERO — Full-width Rig Visual & Multi-colour Gradient */}
      <section className="relative overflow-hidden bg-navy text-white">
        {/* Background drilling rig image subtly blended */}
        <img
          src="/assets/borewells/hero-rig.jpg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-22"
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(125deg, rgba(7, 27, 51, 0.95) 0%, rgba(23, 78, 166, 0.84) 48%, rgba(7, 27, 51, 0.92) 100%)',
          }}
        />
        {/* Animated ambient colour orbs */}
        <div className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-cyanbrand/25 blur-3xl animate-slow-drift" />
        <div
          className="pointer-events-none absolute -bottom-24 right-10 h-96 w-96 rounded-full bg-purplebrand/25 blur-3xl animate-slow-drift"
          style={{ animationDelay: '3s' }}
        />

        <div className="relative w-full px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-12 py-12 sm:py-16 lg:py-18">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Hero Left Copy */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65 }}
              className="lg:col-span-6"
            >
              <div className="mb-4 inline-flex flex-wrap items-center gap-2 rounded-full border border-cyanbrand/40 bg-cyanbrand/15 px-4 py-1.5 text-xs font-semibold text-cyan-200 backdrop-blur-sm">
                <MapPin className="h-3.5 w-3.5 text-cyanbrand" />
                Sriperumbudur • Kanchipuram - 602 105
                <span className="text-white/40">|</span>
                <span className="text-amber-200">Authorised C.R.I. Pumps Dealer</span>
              </div>

              <h1 className="font-display text-3xl sm:text-5xl xl:text-[3.4rem] font-extrabold leading-[1.12] tracking-tight text-white">
                Complete Borewell Drilling &amp;{' '}
                <span className="bg-gradient-to-r from-cyan-300 via-white to-amber-300 bg-clip-text text-transparent">
                  Genuine C.R.I. Pumps
                </span>
              </h1>

              <p className="mt-5 max-w-2xl text-sm sm:text-base lg:text-lg leading-relaxed text-slate-200">
                Hydraulic borewell drilling (4.5&quot; – 12&quot; DIA), high-pressure flushing,
                water detection, camera scanning &amp; stuck motor rescue under{' '}
                <strong className="text-white">K.M Borewells</strong> — paired with factory-sealed
                motors, UPVC pipes, flat cables &amp; solar systems at{' '}
                <strong className="text-white">K.M Enterprises</strong>.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-grad-orange-amber px-6 py-3.5 text-sm font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:shadow-orangebrand/40"
                >
                  Book Site Visit / Enquiry
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/products"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-navy shadow-lg transition hover:-translate-y-0.5 hover:bg-ice"
                >
                  Explore C.R.I. Pumps
                </Link>
                <a
                  href={BUSINESS_VERIFIED.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-red-400/50 bg-red-600/20 px-5 py-3.5 text-sm font-bold text-red-100 backdrop-blur-sm transition hover:bg-red-600 hover:text-white"
                >
                  <Youtube className="h-4 w-4" />
                  Watch Videos
                </a>
              </div>

              {/* Verified Quick Phone Bar */}
              <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-white/15 pt-5 text-xs sm:text-sm tabular-nums">
                {BUSINESS_VERIFIED.phones.map((p) => (
                  <a
                    key={p.tel}
                    href={formatPhoneHref(p.tel)}
                    className="inline-flex items-center gap-1.5 font-semibold text-cyan-200 transition hover:text-white"
                  >
                    <Phone className="h-3.5 w-3.5 text-orangebrand" />
                    {p.display}
                  </a>
                ))}
              </div>
            </motion.div>

            {/* Hero Right Visual — Layered Rig Showcase */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="lg:col-span-6"
            >
              <div className="relative">
                <div className="absolute -inset-2 rounded-[2rem] bg-gradient-to-tr from-cyanbrand/40 via-electric/30 to-orangebrand/35 blur-2xl opacity-75" />
                <div className="relative overflow-hidden rounded-[2rem] border border-white/25 bg-white/10 p-2 backdrop-blur-md shadow-2xl">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-[1.5rem]">
                    <img
                      src="/assets/borewells/hero-rig.jpg"
                      alt="Hydraulic borewell drilling rig operating in Sriperumbudur"
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-end justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="h-12 w-12 overflow-hidden rounded-xl bg-white p-1 shadow-lg">
                          <img
                            src="/assets/logo/kmbs-logo.jpg"
                            alt="KMBS logo"
                            className="h-full w-full object-contain"
                          />
                        </div>
                        <div>
                          <div className="font-display text-base font-extrabold text-white">
                            K.M Borewells &amp; K.M Enterprises
                          </div>
                          <div className="text-[11px] font-semibold text-cyan-200">
                            Proprietor: {BUSINESS_VERIFIED.proprietor}
                          </div>
                        </div>
                      </div>
                      <span className="rounded-full bg-emerald-500/90 px-3 py-1 text-[11px] font-bold text-white shadow">
                        GST: {BUSINESS_VERIFIED.gstin}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* B. DEDICATED OFFICIAL PROMOTIONAL BANNER SHOWCASE (Separate attractive section below Hero) */}
      <section className="relative overflow-hidden bg-grad-ice py-12 sm:py-16">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-12">
          <ScrollReveal className="mb-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-cyanbrand/15 to-purplebrand/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-royal dark:text-cyan-300 border border-electric/20">
                <Sparkles className="h-3.5 w-3.5 text-orangebrand" />
                Official Company Banner
              </span>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-navy dark:text-white">
                Complete Drilling, Detection, Scanning &amp; Rescue Overview
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setBannerOpen(true)}
              className="inline-flex items-center gap-2 rounded-full border border-royal/25 bg-white px-4 py-2 text-xs font-bold text-royal shadow-sm transition hover:bg-royal hover:text-white dark:border-cyanbrand/35 dark:bg-slate-900 dark:text-cyan-200 dark:hover:bg-cyanbrand dark:hover:text-navy"
            >
              <Maximize2 className="h-3.5 w-3.5" />
              View Full Size
            </button>
          </ScrollReveal>

          <ScrollReveal delay={0.08}>
            <div className="relative rounded-[2rem] bg-gradient-to-r from-cyanbrand via-electric via-50% to-orangebrand p-[3px] shadow-2xl">
              <div className="overflow-hidden rounded-[calc(2rem-3px)] bg-white dark:bg-slate-950">
                <button
                  type="button"
                  onClick={() => setBannerOpen(true)}
                  aria-label="Enlarge official K.M Borewells promotional banner"
                  className="group relative block w-full bg-white p-2 sm:p-4 text-left"
                >
                  <img
                    src="/assets/banner/km-borewells-banner.jpg"
                    alt="K.M Borewells Official Promotional Banner — 4.5 to 12 inch DIA Drilling, High Pressure Flushing, Water Detecting by Satellite, Borewell Scanning Camera, Sub Motor & Pipe Lifting and Rescue"
                    className="mx-auto h-auto w-full max-w-[1600px] rounded-2xl object-contain transition-transform duration-500 group-hover:scale-[1.01]"
                  />
                </button>

                {/* Sleek Action Strip Below Banner */}
                <div className="flex flex-col items-start justify-between gap-4 border-t border-slate-200 bg-slate-50 px-5 py-4 sm:flex-row sm:items-center sm:px-7 dark:border-slate-800 dark:bg-slate-900">
                  <div className="text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200">
                    <strong className="text-navy dark:text-white">K.M Borewells:</strong> Tap any
                    action to call, estimate scope, or watch site videos on YouTube.
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    <a
                      href={formatPhoneHref(BUSINESS_VERIFIED.phones[0].tel)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-navy px-4 py-2 text-xs font-bold text-white transition hover:bg-royal tabular-nums dark:bg-electric"
                    >
                      <Phone className="h-3.5 w-3.5 text-cyanbrand dark:text-white" />
                      {BUSINESS_VERIFIED.phones[0].display}
                    </a>
                    <a
                      href={buildWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-4 py-2 text-xs font-bold text-white transition hover:bg-emerald-500"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      WhatsApp
                    </a>
                    <Link
                      to="/borewells#estimator"
                      className="inline-flex items-center gap-1.5 rounded-full bg-grad-purple-electric px-4 py-2 text-xs font-bold text-white transition hover:opacity-95"
                    >
                      <Sliders className="h-3.5 w-3.5" />
                      Estimator
                    </Link>
                    <a
                      href={BUSINESS_VERIFIED.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-red-600 px-4 py-2 text-xs font-bold text-white transition hover:bg-red-500"
                    >
                      <Youtube className="h-3.5 w-3.5" />
                      YouTube
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* C. VERIFIED HIGHLIGHTS STRIP */}
      <section className="bg-white py-10 border-y border-slate-200/80 dark:bg-[#071426] dark:border-slate-800">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-12">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {[
              { value: '2 Divisions', label: 'K.M Borewells & K.M Enterprises', gradient: 'from-royal to-cyanbrand' },
              { value: `${products.length} Products`, label: 'Verified C.R.I. Models & Accessories', gradient: 'from-purplebrand to-electric' },
              { value: `${services.length} Services`, label: 'Drilling, Flushing, Scan & Solar', gradient: 'from-teal-600 to-cyanbrand' },
              { value: `${BUSINESS_VERIFIED.serviceAreas.length} Belts`, label: 'Sriperumbudur & Surroundings', gradient: 'from-orangebrand to-amberbrand' },
            ].map((item) => (
              <div
                key={item.value}
                className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 text-center shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
              >
                <div
                  className={`font-display text-2xl sm:text-3xl font-extrabold bg-gradient-to-r ${item.gradient} bg-clip-text text-transparent tabular-nums`}
                >
                  {item.value}
                </div>
                <div className="mt-1 text-xs font-medium text-slate-600 dark:text-slate-300">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* D. OUR TWO BUSINESS DIVISIONS */}
      <section className="bg-slate-50 py-16 sm:py-20 dark:bg-[#050f1d]">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-12">
          <ScrollReveal className="mx-auto max-w-4xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-royal/10 px-4 py-1 text-xs font-bold uppercase tracking-wider text-royal dark:bg-cyanbrand/15 dark:text-cyan-300">
              Our Two Business Divisions
            </span>
            <h2 className="mt-3 font-display text-2xl sm:text-4xl font-extrabold text-navy dark:text-white">
              One Trusted Group. Two Specialized Divisions.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300">
              From locating and drilling your borewell to installing genuine C.R.I. pumping
              equipment, every stage is led with direct accountability by Proprietor{' '}
              <strong className="text-navy dark:text-white">{BUSINESS_VERIFIED.proprietor}</strong>.
            </p>
          </ScrollReveal>

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
            {/* K.M BOREWELLS */}
            <ScrollReveal delay={0.05}>
              <div className="flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-premium dark:border-slate-800 dark:bg-slate-900">
                <div className="relative h-64 overflow-hidden">
                  <img
                    src="/assets/borewells/flushing.jpg"
                    alt="K.M Borewells high-pressure air compressor flushing"
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/25 to-transparent" />
                  <span className="absolute left-5 top-5 rounded-full bg-cyanbrand px-3 py-1 text-xs font-bold text-navy">
                    Field Services Division
                  </span>
                  <h3 className="absolute bottom-4 left-5 font-display text-2xl sm:text-3xl font-extrabold text-white">
                    K.M Borewells
                  </h3>
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    Specialists in hydraulic borewell drilling, casing pipe installation,
                    high-pressure air-compressor flushing, satellite water detection, camera
                    scanning, and stuck motor/pipe rescue.
                  </p>
                  <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 text-sm text-slate-700 dark:text-slate-200">
                    {[
                      '4.5" to 12" DIA Drilling',
                      'High-Pressure Flushing',
                      'Borewell Camera Scanning',
                      'Sub Motor & Pipe Rescue',
                    ].map((pt) => (
                      <li key={pt} className="flex items-center gap-2 font-medium">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-cyanbrand" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-6 flex flex-wrap gap-3">
                    <Link
                      to="/borewells"
                      className="inline-flex items-center gap-2 rounded-xl bg-grad-navy-electric px-5 py-2.5 text-sm font-bold text-white transition hover:shadow-glow"
                    >
                      Explore K.M Borewells
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link
                      to="/borewells#estimator"
                      className="inline-flex items-center gap-2 rounded-xl border border-royal/25 px-4 py-2.5 text-sm font-bold text-royal transition hover:bg-ice dark:border-cyanbrand/35 dark:text-cyan-200 dark:hover:bg-slate-800"
                    >
                      Scope Estimator
                    </Link>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* K.M ENTERPRISES */}
            <ScrollReveal delay={0.12}>
              <div className="flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-premium dark:border-slate-800 dark:bg-slate-900">
                <div className="relative h-64 overflow-hidden">
                  <img
                    src="/assets/showroom/showroom-interior.jpg"
                    alt="K.M Enterprises Authorised C.R.I. Pumps Showroom"
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/25 to-transparent" />
                  <span className="absolute left-5 top-5 rounded-full bg-amberbrand px-3 py-1 text-xs font-bold text-navy">
                    Authorised C.R.I. Dealer
                  </span>
                  <h3 className="absolute bottom-4 left-5 font-display text-2xl sm:text-3xl font-extrabold text-white">
                    K.M Enterprises
                  </h3>
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    Standalone retail showroom on Bangalore High Road (Opp. Jaya Hospital) supplying
                    genuine C.R.I. pumps, motors, UPVC pipes, waterproof flat cables, control
                    panels, and solar pumping systems.
                  </p>
                  <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 text-sm text-slate-700 dark:text-slate-200">
                    {[
                      'C.R.I. Submersible & Monoblock',
                      'UPVC Column & Casing Pipes',
                      'Flat Cables & Controllers',
                      'Solar Pumping Systems',
                    ].map((pt) => (
                      <li key={pt} className="flex items-center gap-2 font-medium">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-purplebrand dark:text-violet-300" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-6 flex flex-wrap gap-3">
                    <Link
                      to="/enterprises"
                      className="inline-flex items-center gap-2 rounded-xl bg-grad-purple-electric px-5 py-2.5 text-sm font-bold text-white transition hover:shadow-glow"
                    >
                      Explore K.M Enterprises
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link
                      to="/products"
                      className="inline-flex items-center gap-2 rounded-xl border border-purplebrand/30 px-4 py-2.5 text-sm font-bold text-purplebrand transition hover:bg-purple-50 dark:border-violet-400/40 dark:text-violet-200 dark:hover:bg-slate-800"
                    >
                      Browse Catalogue
                    </Link>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* E. END-TO-END 4-STEP EXECUTION TIMELINE (verified from original site) */}
      <section className="bg-white py-16 sm:py-20 dark:bg-[#071426]">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-12">
          <ScrollReveal className="mx-auto max-w-3xl text-center">
            <span className="inline-block rounded-full bg-teal-500/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-300">
              End-to-End Execution
            </span>
            <h2 className="mt-3 font-display text-2xl sm:text-4xl font-extrabold text-navy dark:text-white">
              How We Deliver Reliable Water Supply
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-300">
              Coordinating between separate drillers and motor shops wastes time. With our two
              sister divisions, every stage fits cleanly.
            </p>
          </ScrollReveal>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                step: '01',
                title: 'Site Inspection',
                desc: 'We assess rig access, required diameter (4.5" or 6.5"+), ground conditions, and water requirements at your Sriperumbudur-area site.',
                icon: ClipboardCheck,
                gradient: 'from-royal to-electric',
              },
              {
                step: '02',
                title: 'Hydraulic Drilling',
                desc: 'K.M Borewells deploys heavy-duty drilling rigs and installs proper casing pipes to protect the top loose-soil zone from collapse.',
                icon: HardHat,
                gradient: 'from-cyanbrand to-teal-500',
              },
              {
                step: '03',
                title: 'High-Pressure Flushing',
                desc: 'Powerful air-compressor flushing clears rock dust, mud, and silt pockets — also available standalone to revive older blocked bores.',
                icon: Droplets,
                gradient: 'from-purplebrand to-violetbrand',
              },
              {
                step: '04',
                title: 'C.R.I. Pump & Fitment',
                desc: 'K.M Enterprises supplies the right-sized C.R.I. submersible motor, UPVC column pipe, flat cable, and starter panel for immediate use.',
                icon: Gauge,
                gradient: 'from-orangebrand to-amberbrand',
              },
            ].map((item, idx) => (
              <ScrollReveal key={item.step} delay={idx * 0.08}>
                <div className="relative flex h-full flex-col rounded-3xl border border-slate-200 bg-slate-50/80 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-premium dark:border-slate-800 dark:bg-slate-900">
                  <div className="mb-4 flex items-center justify-between">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${item.gradient} text-white shadow-md`}
                    >
                      <item.icon className="h-6 w-6" />
                    </div>
                    <span className="font-display text-3xl font-extrabold text-slate-300 dark:text-slate-700 tabular-nums">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-extrabold text-navy dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.desc}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* F. AUTHORISED C.R.I. PUMPS HIGHLIGHT */}
      <section className="bg-grad-royal-cyan py-14 text-white">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-12">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="inline-block rounded-full bg-white/20 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
                Authorised Dealer • K.M Enterprises
              </span>
              <h2 className="mt-3 font-display text-2xl sm:text-4xl font-extrabold leading-tight">
                Genuine C.R.I. Pumps, Pipes, Cables &amp; Solar
              </h2>
              <p className="mt-3 text-sm sm:text-base text-cyan-50/95">
                Official dealership supplies factory-sealed motors, correct head-and-HP sizing for
                your borewell depth, proper GST billing ({BUSINESS_VERIFIED.gstin}), and reliable
                warranty support.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {['Submersible Pumps', 'Monoblock', 'Openwell & Sewage', 'Controllers', 'UPVC Pipes', 'Solar'].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/30 bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur-sm"
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>
              <div className="mt-6">
                <Link
                  to="/products"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-royal shadow-lg transition hover:bg-ice"
                >
                  View All {products.length} Products
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl bg-white p-2 shadow-2xl">
                <img
                  src="/assets/banner/cri-range-banner.jpg"
                  alt="C.R.I. Pumps — The Most Energy Efficient Pumps, Pipes, Wires & Cables, Solar"
                  className="h-auto w-full rounded-2xl object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* G. FEATURED PRODUCTS */}
      <section className="bg-slate-50 py-16 sm:py-20 dark:bg-[#050f1d]">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-12">
          <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-block rounded-full bg-electric/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-royal dark:bg-cyanbrand/15 dark:text-cyan-300">
                Verified Spec Sheets
              </span>
              <h2 className="mt-2 font-display text-2xl sm:text-4xl font-extrabold text-navy dark:text-white">
                Featured C.R.I. Products
              </h2>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 rounded-full border border-royal/25 bg-white px-5 py-2.5 text-sm font-bold text-royal shadow-sm transition hover:bg-royal hover:text-white dark:border-cyanbrand/35 dark:bg-slate-900 dark:text-cyan-200 dark:hover:bg-cyanbrand dark:hover:text-navy"
            >
              Browse Full Catalogue ({products.length})
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 2xl:gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* H. OUR SERVICES */}
      <section className="bg-white py-16 sm:py-20 dark:bg-[#071426]">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-12">
          <ScrollReveal className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-block rounded-full bg-purplebrand/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-purplebrand dark:bg-violet-500/20 dark:text-violet-300">
                What We Do
              </span>
              <h2 className="mt-2 font-display text-2xl sm:text-4xl font-extrabold text-navy dark:text-white">
                Our Core Services
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-bold text-royal hover:text-electric dark:text-cyan-300"
            >
              See All Services <ArrowRight className="h-4 w-4" />
            </Link>
          </ScrollReveal>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.slice(0, 8).map((svc, idx) => {
              const IconList = [HardHat, Droplets, Layers, Satellite, ScanEye, Wrench, Gauge, Sun];
              const Icon = IconList[idx % IconList.length];
              return (
                <ScrollReveal key={svc.id} delay={idx * 0.04}>
                  <Link
                    to="/services"
                    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-premium dark:border-slate-800 dark:bg-slate-900"
                  >
                    <div className="relative h-40 overflow-hidden bg-slate-100 dark:bg-slate-800">
                      <img
                        src={svc.image_url}
                        alt={svc.title}
                        loading="lazy"
                        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                      <span
                        className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-white ${
                          svc.division === 'K.M Borewells' ? 'bg-navy/90' : 'bg-purplebrand/90'
                        }`}
                      >
                        {svc.division}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-xl bg-ice text-royal dark:bg-electric/20 dark:text-cyan-200">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="font-display text-base font-bold text-navy dark:text-white group-hover:text-electric dark:group-hover:text-cyan-300 transition-colors">
                        {svc.title}
                      </h3>
                      <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                        {svc.description}
                      </p>
                    </div>
                  </Link>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* I. WHY CHOOSE US — Purple to Electric Blue */}
      <section className="bg-grad-purple-electric py-16 text-white">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-12">
          <ScrollReveal className="mx-auto max-w-3xl text-center">
            <span className="inline-block rounded-full bg-white/15 px-4 py-1 text-xs font-bold uppercase tracking-wider text-cyan-200">
              Verified Strengths
            </span>
            <h2 className="mt-3 font-display text-2xl sm:text-4xl font-extrabold">
              Why Customers Trust K.M Group
            </h2>
          </ScrollReveal>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                title: 'Registered & Authorised Business',
                desc: `Proper GST billing (${BUSINESS_VERIFIED.gstin}) and official Authorised C.R.I. Pumps dealership warranty support.`,
                icon: ShieldCheck,
              },
              {
                title: 'Accurate Depth-Matched Sizing',
                desc: 'Because K.M Borewells drills the borewell ourselves, we recommend the right motor HP, pipe gauge, and cable without overselling.',
                icon: Gauge,
              },
              {
                title: 'Permanent Local Showroom',
                desc: 'Visit us directly on Bangalore High Road (Opp. Jaya Hospital), Sriperumbudur — direct accountability from Mohammed Asim.T & team.',
                icon: MapPin,
              },
            ].map((item, idx) => (
              <ScrollReveal key={item.title} delay={idx * 0.08}>
                <div className="h-full rounded-3xl border border-white/20 bg-white/10 p-7 backdrop-blur-md">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20 text-cyan-200">
                    <item.icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-100/90">{item.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* J. YOUTUBE & WHATSAPP DIRECT CONNECT */}
      <section className="bg-gradient-to-r from-[#1a0b12] via-[#2b0f1c] to-navy py-12 text-white">
        <div className="flex w-full flex-col items-start justify-between gap-6 px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-12 md:flex-row md:items-center">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-red-600 text-white shadow-lg">
              <Youtube className="h-8 w-8" />
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-red-300">
                Official YouTube Channel
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-extrabold">
                @K.MBOREWELLSERVICE
              </h3>
              <p className="text-xs sm:text-sm text-slate-300">
                Watch real borewell drilling, flushing, and field service videos directly on our YouTube channel.
              </p>
            </div>
          </div>
          <a
            href={BUSINESS_VERIFIED.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-red-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg transition hover:bg-red-500"
          >
            <Youtube className="h-5 w-5" />
            Open YouTube Channel
          </a>
        </div>
      </section>

      {/* K. SERVICE LOCATIONS + UNCROPPED STOREFRONT EXTERIOR */}
      <section className="bg-grad-ice py-16">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-12">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="inline-block rounded-full bg-turquoise/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300">
                Service Coverage
              </span>
              <h2 className="mt-3 font-display text-2xl sm:text-3xl font-extrabold text-navy dark:text-white">
                Serving Sriperumbudur &amp; Surrounding Belts
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                Conveniently positioned on Bangalore High Road (NH-48), opposite Jaya Hospital, our
                drilling rigs and C.R.I. Pumps showroom cover residential, agricultural, and
                industrial customers across Kanchipuram District.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {BUSINESS_VERIFIED.serviceAreas.map((area) => (
                  <span
                    key={area}
                    className="inline-flex items-center gap-1.5 rounded-full border border-teal-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-teal-900 shadow-sm dark:border-teal-500/30 dark:bg-slate-900 dark:text-teal-200"
                  >
                    <MapPin className="h-3.5 w-3.5 text-turquoise" />
                    {area}
                  </span>
                ))}
              </div>
            </div>
            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-2 shadow-premium dark:border-slate-700 dark:bg-slate-900">
                <img
                  src="/assets/showroom/storefront-exterior.jpg"
                  alt="K.M Borewells real storefront exterior with full signboard on Bangalore High Road, Sriperumbudur"
                  loading="lazy"
                  className="aspect-[16/9] h-auto w-full rounded-2xl object-contain bg-slate-950"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* L. GALLERY PREVIEW */}
      <section className="bg-navy py-16 text-white dark:bg-[#030a14]">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-12">
          <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-block rounded-full bg-cyanbrand/20 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-cyan-300">
                Showcase
              </span>
              <h2 className="mt-2 font-display text-2xl sm:text-4xl font-extrabold">
                Work &amp; Showroom Gallery
              </h2>
            </div>
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-white hover:text-navy"
            >
              Open Full Gallery
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {previewGallery.map((g) => (
              <Link
                key={g.id}
                to="/gallery"
                className="group relative overflow-hidden rounded-2xl bg-slate-800 aspect-[16/9]"
              >
                <img
                  src={g.image_url}
                  alt={g.alt_text}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/20 to-transparent opacity-90 transition group-hover:opacity-100" />
                <div className="absolute bottom-3 left-4 right-4">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-cyan-300">
                    {g.category}
                  </div>
                  <div className="font-display text-sm font-bold text-white">{g.title}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* M. CONTACT CTA — Orange to Amber */}
      <section className="bg-grad-orange-amber py-14 text-white">
        <div className="flex w-full flex-col items-start justify-between gap-6 px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-12 md:flex-row md:items-center">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold">
              Need Borewell Drilling, Flushing, or a Genuine C.R.I. Motor?
            </h2>
            <p className="mt-2 text-sm sm:text-base text-amber-50">
              Speak directly with {BUSINESS_VERIFIED.proprietor} &amp; team in Sriperumbudur.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={formatPhoneHref(BUSINESS_VERIFIED.phones[0].tel)}
              className="inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3.5 text-sm font-bold text-white shadow-lg transition hover:bg-slate-900 tabular-nums"
            >
              <Phone className="h-4 w-4 text-cyanbrand" />
              {BUSINESS_VERIFIED.phones[0].display}
            </a>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-emerald-700 shadow-lg transition hover:bg-emerald-50"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Enquiry
            </a>
          </div>
        </div>
      </section>

      {/* Fullscreen Official Banner Modal */}
      {bannerOpen && (
        <div
          className="fixed inset-0 z-[95] flex items-center justify-center bg-navy/95 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="K.M Borewells Official Banner Full Size"
          onClick={() => setBannerOpen(false)}
        >
          <button
            type="button"
            onClick={() => setBannerOpen(false)}
            aria-label="Close banner view"
            className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
          >
            <X className="h-6 w-6" />
          </button>
          <img
            src="/assets/banner/km-borewells-banner.jpg"
            alt="K.M Borewells Official Promotional Banner — Full View"
            className="max-h-[92vh] w-auto max-w-[96vw] rounded-2xl bg-white p-2 object-contain shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
};
