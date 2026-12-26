import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, MessageCircle, Phone, Send } from 'lucide-react';
import { useBusinessData } from '../context/BusinessContext';
import { BUSINESS_VERIFIED } from '../data/verifiedData';
import { buildWhatsAppUrl, formatPhoneHref } from '../utils/contact';
import { ScrollReveal } from '../components/ScrollReveal';

export const ServicesPage: React.FC = () => {
  const { services } = useBusinessData();
  const bore = services.filter((s) => s.division === 'K.M Borewells');
  const ent = services.filter((s) => s.division === 'K.M Enterprises');

  const renderGroup = (title: string, badge: string, list: typeof services, badgeClass: string) => (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-3">
        <span className={`rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white ${badgeClass}`}>
          {badge}
        </span>
        <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-navy dark:text-white">{title}</h2>
      </div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {list.map((svc, idx) => (
          <ScrollReveal key={svc.id} delay={idx * 0.05}>
            <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:shadow-premium dark:border-slate-800 dark:bg-slate-900">
              <div className="h-52 overflow-hidden bg-slate-100 dark:bg-slate-800">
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
                <h3 className="mt-1 font-display text-xl font-extrabold text-navy dark:text-white">{svc.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{svc.description}</p>
                <ul className="mt-4 space-y-2 text-sm text-slate-700 dark:text-slate-200">
                  {svc.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-turquoise" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-5 flex flex-wrap gap-2">
                  <a
                    href={buildWhatsAppUrl(
                      `Hello ${svc.division}, I would like to enquire about: ${svc.title}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-500"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp Enquiry
                  </a>
                  <Link
                    to={`/contact?division=${
                      svc.division === 'K.M Borewells' ? 'borewells' : 'enterprises'
                    }&item=${encodeURIComponent(svc.title)}`}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-royal/25 px-4 py-2.5 text-xs font-bold text-royal hover:bg-ice dark:border-cyanbrand/35 dark:text-cyan-200 dark:hover:bg-slate-800"
                  >
                    <Send className="h-3.5 w-3.5" />
                    Contact Form
                  </Link>
                </div>
              </div>
            </article>
          </ScrollReveal>
        ))}
      </div>
    </div>
  );

  return (
    <div>
      <section className="bg-grad-navy-purple py-14 sm:py-20 text-white">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-12">
          <div className="max-w-4xl">
            <span className="inline-block rounded-full bg-cyanbrand/20 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-cyan-200">
              End-to-End Water Solutions
            </span>
            <h1 className="mt-3 font-display text-3xl sm:text-5xl font-extrabold">
              Our Borewell &amp; Pumping Services
            </h1>
            <p className="mt-4 text-sm sm:text-base text-slate-200">
              Every service listed below is verified from the original website and official K.M
              Borewells banner. Call or send a WhatsApp enquiry for site assessment and quotes.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={formatPhoneHref(BUSINESS_VERIFIED.phones[0].tel)}
                className="inline-flex items-center gap-2 rounded-full bg-grad-orange-amber px-6 py-3 text-sm font-bold text-white shadow-lg tabular-nums"
              >
                <Phone className="h-4 w-4" />
                Call {BUSINESS_VERIFIED.phones[0].display}
              </a>
              <Link
                to="/borewells#estimator"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-bold text-white hover:bg-white/20"
              >
                Open Borewell Estimator
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-grad-ice py-16">
        <div className="w-full space-y-16 px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-12">
          {renderGroup('Borewell Field Services', 'K.M Borewells', bore, 'bg-navy')}
          {renderGroup('Pump Supply & Solar Services', 'K.M Enterprises', ent, 'bg-purplebrand')}
        </div>
      </section>
    </div>
  );
};
