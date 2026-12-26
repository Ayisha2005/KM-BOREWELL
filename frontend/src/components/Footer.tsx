import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, ShieldCheck, ExternalLink, Lock } from 'lucide-react';
import { BUSINESS_VERIFIED } from '../data/verifiedData';
import { formatPhoneHref } from '../utils/contact';
import { SocialIcons } from './SocialIcons';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-grad-navy-purple dark:bg-none dark:bg-[#030a14] text-slate-200 border-t border-transparent dark:border-cyanbrand/15">
      <div className="h-1.5 w-full bg-gradient-to-r from-cyanbrand via-electric via-50% to-orangebrand" />
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-12 py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="h-14 w-14 overflow-hidden rounded-2xl bg-white p-1 shadow-lg shrink-0">
                <img
                  src="/assets/logo/kmbs-logo.jpg"
                  alt="K.M Borewells Official Logo"
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <div className="font-display text-lg font-extrabold text-white leading-tight">
                  K.M Borewells
                </div>
                <div className="text-xs font-semibold text-cyan-300">
                  &amp; K.M Enterprises
                </div>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-slate-300">
              Complete hydraulic borewell drilling, flushing, camera scanning &amp; rescue under{' '}
              <strong className="text-white">K.M Borewells</strong>, plus Authorised C.R.I. Pumps
              sales, pipes, cables &amp; solar systems under{' '}
              <strong className="text-white">K.M Enterprises</strong>.
            </p>
            <div className="mt-4 space-y-1.5 text-xs text-slate-300">
              <div>
                Proprietor: <strong className="text-white">{BUSINESS_VERIFIED.proprietor}</strong>
              </div>
              <div className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-2.5 py-1 tabular-nums text-cyan-200">
                <ShieldCheck className="h-3.5 w-3.5 text-turquoise" />
                GSTIN: <strong className="text-white">{BUSINESS_VERIFIED.gstin}</strong>
              </div>
            </div>
            <div className="mt-5">
              <SocialIcons variant="dark" size="sm" />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { to: '/', label: 'Home' },
                { to: '/borewells', label: 'K.M Borewells' },
                { to: '/enterprises', label: 'K.M Enterprises' },
                { to: '/products', label: 'Products Catalogue' },
                { to: '/services', label: 'Services' },
                { to: '/gallery', label: 'Gallery' },
                { to: '/about', label: 'About Us' },
                { to: '/contact', label: 'Contact Us' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-slate-300 transition hover:text-cyan-300 hover:pl-1"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services & Products */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white mb-4">
              Services &amp; Products
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li><Link to="/borewells" className="hover:text-cyan-300">Borewell Drilling (4.5&quot; – 12&quot; DIA)</Link></li>
              <li><Link to="/services" className="hover:text-cyan-300">High-Pressure Flushing</Link></li>
              <li><Link to="/services" className="hover:text-cyan-300">Water Detecting &amp; Camera Scanning</Link></li>
              <li><Link to="/services" className="hover:text-cyan-300">Sub Motor &amp; Pipe Rescue</Link></li>
              <li><Link to="/products?category=submersible" className="hover:text-cyan-300">C.R.I. Submersible Pumps</Link></li>
              <li><Link to="/products?category=pipes" className="hover:text-cyan-300">UPVC Column &amp; Casing Pipes</Link></li>
              <li><Link to="/products?category=controllers-cables" className="hover:text-cyan-300">Controllers &amp; Flat Cables</Link></li>
              <li><Link to="/products?category=solar" className="hover:text-cyan-300">Solar Pumping Systems</Link></li>
            </ul>
          </div>

          {/* Visit & Contact */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white mb-4">
              Visit &amp; Contact
            </h3>
            <div className="space-y-3 text-sm text-slate-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cyanbrand" />
                <span>{BUSINESS_VERIFIED.address}</span>
              </div>
              <a
                href={BUSINESS_VERIFIED.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300 hover:text-cyan-200"
              >
                Open in Google Maps
                <ExternalLink className="h-3.5 w-3.5" />
              </a>

              <div className="pt-2 space-y-2 tabular-nums">
                {BUSINESS_VERIFIED.phones.map((p) => (
                  <a
                    key={p.tel}
                    href={formatPhoneHref(p.tel)}
                    className="flex items-center gap-2.5 font-semibold text-white transition hover:text-cyan-300"
                  >
                    <Phone className="h-4 w-4 text-orangebrand" />
                    {p.display}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-300 sm:flex-row">
          <div>
            © {year} K.M Borewells &amp; K.M Enterprises, Sriperumbudur. All rights reserved.
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <span>Authorised Dealer — C.R.I. Pumps</span>
            <Link
              to="/admin"
              className="inline-flex items-center gap-1 text-slate-400 transition hover:text-cyan-300"
            >
              <Lock className="h-3 w-3" />
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
