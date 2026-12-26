import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { BUSINESS_VERIFIED } from '../data/verifiedData';
import { useBusinessData } from '../context/BusinessContext';
import { api } from '../services/api';
import { buildWhatsAppUrl, formatPhoneHref } from '../utils/contact';
import { SocialIcons } from '../components/SocialIcons';
import { useTheme } from '../context/ThemeContext';

const TOPICS = {
  'K.M Borewells': [
    'Hydraulic Borewell Drilling (4.5" / 6.5" / 12" DIA)',
    'High-Pressure Air-Compressor Flushing & Revival',
    'Casing Pipe Installation',
    'Water Detecting by Satellite & Reporting',
    'Borewell Scanning (Camera) & Reports',
    'Sub Motor & Pipe Lifting / Rescue',
    'Site Inspection / Depth Consultation',
  ],
  'K.M Enterprises': [
    'C.R.I. Borewell Submersible Pump',
    'C.R.I. Openwell / Sewage Pump',
    'C.R.I. Monoblock / Regenerative Pump',
    'Automatic Pump Controller (CPH-15)',
    'UPVC Column & Casing Pipes',
    'Submersible Flat Cables & Starter Kits',
    'C.R.I. Solar Pumping System',
  ],
};

export const ContactPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const { businessInfo } = useBusinessData();
  const { isDark } = useTheme();
  const emailInfo = businessInfo.find((b) => b.info_key === 'business_email');

  const initialDiv: 'K.M Borewells' | 'K.M Enterprises' =
    searchParams.get('division') === 'enterprises' ? 'K.M Enterprises' : 'K.M Borewells';

  const [division, setDivision] = useState<'K.M Borewells' | 'K.M Enterprises'>(initialDiv);
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [location, setLocation] = useState('');
  const [topic, setTopic] = useState(TOPICS[initialDiv][0]);
  const [message, setMessage] = useState(() => {
    const item = searchParams.get('item');
    return item ? `Interested in quotation and availability for: ${item}.` : '';
  });

  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [fallbackWaUrl, setFallbackWaUrl] = useState<string | null>(null);

  useEffect(() => {
    setTopic(TOPICS[division][0]);
  }, [division]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessMsg(null);
    setErrorMsg(null);
    setFallbackWaUrl(null);

    if (customerName.trim().length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!/^[+\d\s\-()]{10,20}$/.test(phone.trim())) {
      setErrorMsg('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg('Please enter a valid email address or leave it empty.');
      return;
    }
    if (message.trim().length < 5) {
      setErrorMsg('Please include a brief message describing your requirement.');
      return;
    }

    const waSummary = buildWhatsAppUrl(
      `Hello ${division},\nName: ${customerName.trim()}\nPhone: ${phone.trim()}${
        email.trim() ? `\nEmail: ${email.trim()}` : ''
      }\nLocation: ${location.trim() || 'Sriperumbudur Area'}\nRequirement: ${topic}\nMessage: ${message.trim()}`
    );

    setSubmitting(true);
    try {
      await api.submitEnquiry({
        division,
        customerName: customerName.trim(),
        phone: phone.trim(),
        email: email.trim(),
        location: location.trim(),
        topic,
        message: message.trim(),
        sourcePage: 'contact',
      });
      setSuccessMsg(
        `Thank you, ${customerName.trim()}! Your enquiry has been saved securely in our system. For the fastest reply, you can also send it directly on WhatsApp.`
      );
      setFallbackWaUrl(waSummary);
      setCustomerName('');
      setPhone('');
      setEmail('');
      setLocation('');
      setMessage('');
    } catch (err) {
      // Strictly never show fake success when backend/database isn't reachable or rejects request
      const msg =
        err instanceof Error
          ? err.message
          : 'Unable to reach the backend server right now.';
      setErrorMsg(
        `Your enquiry was NOT saved to the server (${msg}). Please call us directly or send this enquiry immediately via WhatsApp below.`
      );
      setFallbackWaUrl(waSummary);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-slate-50 dark:bg-[#050f1d]">
      {/* Header */}
      <section className="bg-grad-navy-electric py-14 text-white">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-12">
          <span className="inline-block rounded-full bg-cyanbrand/20 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-cyan-200">
            Reach Us Directly
          </span>
          <h1 className="mt-3 font-display text-3xl sm:text-5xl font-extrabold">
            Contact &amp; Service Enquiry
          </h1>
          <p className="mt-3 max-w-2xl text-sm sm:text-base text-slate-200">
            Book borewell drilling, flushing, camera scanning, or rescue with K.M Borewells, or
            request a genuine C.R.I. Pumps quotation from K.M Enterprises.
          </p>
        </div>
      </section>

      <section className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-12 py-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Contact Details Column */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-7 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <h2 className="font-display text-xl font-extrabold text-navy dark:text-white mb-5">
                Official Contact Details
              </h2>

              <div className="space-y-5 text-sm">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-ice text-royal dark:bg-electric/20 dark:text-cyan-200">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-bold text-navy dark:text-white">Shop &amp; Office Address</div>
                    <p className="mt-1 text-slate-600 dark:text-slate-300 leading-relaxed">
                      {BUSINESS_VERIFIED.address}
                    </p>
                    <a
                      href={BUSINESS_VERIFIED.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1.5 inline-flex items-center gap-1 text-xs font-bold text-royal hover:text-electric dark:text-cyan-300"
                    >
                      Open in Google Maps
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-300">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-bold text-navy dark:text-white">Phone &amp; WhatsApp</div>
                    <div className="mt-1.5 space-y-1.5 tabular-nums">
                      {BUSINESS_VERIFIED.phones.map((p, idx) => (
                        <div key={p.tel} className="flex items-center gap-2">
                          <a
                            href={formatPhoneHref(p.tel)}
                            className="font-bold text-slate-800 hover:text-electric dark:text-slate-100 dark:hover:text-cyan-300"
                          >
                            {p.display}
                          </a>
                          {idx === 0 && (
                            <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                              WhatsApp
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600 dark:bg-amber-500/20 dark:text-amber-300">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-bold text-navy dark:text-white">Business Email</div>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      {emailInfo && !emailInfo.is_placeholder ? (
                        <a
                          href={`mailto:${emailInfo.info_value}`}
                          className="text-sm font-semibold text-royal hover:underline dark:text-cyan-300"
                        >
                          {emailInfo.info_value}
                        </a>
                      ) : (
                        <span className="italic">
                          Placeholder — Official email not yet provided (update via Admin Dashboard).
                        </span>
                      )}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-purplebrand dark:bg-purple-500/20 dark:text-violet-300">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-bold text-navy dark:text-white">Proprietor &amp; Tax Credentials</div>
                    <p className="mt-1 text-slate-600 dark:text-slate-300">
                      Proprietor: <strong className="text-navy dark:text-white">{BUSINESS_VERIFIED.proprietor}</strong>
                      <br />
                      GSTIN:{' '}
                      <strong className="text-navy dark:text-white tabular-nums">{BUSINESS_VERIFIED.gstin}</strong>
                      <br />
                      Dealership: <strong className="text-navy dark:text-white">{BUSINESS_VERIFIED.dealership}</strong>
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 border-t border-slate-100 pt-5 dark:border-slate-800">
                <div className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Social Channels
                </div>
                <SocialIcons variant={isDark ? 'dark' : 'light'} size="md" showLabels />
              </div>
            </div>
          </div>

          {/* Enquiry Form Column */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-premium dark:border-slate-800 dark:bg-slate-900">
              <h2 className="font-display text-2xl font-extrabold text-navy dark:text-white">
                Send a Service or Product Enquiry
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                Choose the division below and submit your requirement. Connected directly to our
                backend API.
              </p>

              {/* Division Selector */}
              <div className="mt-5 grid grid-cols-2 gap-2.5">
                {(['K.M Borewells', 'K.M Enterprises'] as const).map((div) => (
                  <button
                    key={div}
                    type="button"
                    onClick={() => setDivision(div)}
                    className={`rounded-xl border px-4 py-3 text-xs sm:text-sm font-bold transition ${
                      division === div
                        ? div === 'K.M Borewells'
                          ? 'border-navy bg-navy text-white shadow dark:border-cyanbrand dark:bg-electric'
                          : 'border-purplebrand bg-purplebrand text-white shadow'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                    }`}
                  >
                    {div === 'K.M Borewells' ? 'K.M Borewells (Service)' : 'K.M Enterprises (Shop)'}
                  </button>
                ))}
              </div>

              {/* Alerts */}
              {successMsg && (
                <div
                  role="status"
                  className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                    <div>
                      <div className="font-bold">Enquiry Submitted Successfully</div>
                      <p className="mt-1 text-xs sm:text-sm">{successMsg}</p>
                      {fallbackWaUrl && (
                        <a
                          href={fallbackWaUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-3 inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-500"
                        >
                          <MessageCircle className="h-4 w-4" />
                          Send Copy on WhatsApp
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {errorMsg && (
                <div
                  role="alert"
                  className="mt-5 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-900"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                    <div>
                      <div className="font-bold">Unable to Save Enquiry</div>
                      <p className="mt-1 text-xs sm:text-sm">{errorMsg}</p>
                      {fallbackWaUrl && (
                        <a
                          href={fallbackWaUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-3 inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-500"
                        >
                          <MessageCircle className="h-4 w-4" />
                          Send Directly on WhatsApp Instead
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="c-name" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                      Customer Name *
                    </label>
                    <input
                      id="c-name"
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-navy focus:border-electric focus:bg-white focus:outline-none focus:ring-2 focus:ring-electric/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:bg-slate-800"
                    />
                  </div>
                  <div>
                    <label htmlFor="c-phone" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                      Phone Number *
                    </label>
                    <input
                      id="c-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="10-digit mobile number"
                      className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-navy focus:border-electric focus:bg-white focus:outline-none focus:ring-2 focus:ring-electric/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:bg-slate-800"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="c-email" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                      Email (Optional)
                    </label>
                    <input
                      id="c-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-navy focus:border-electric focus:bg-white focus:outline-none focus:ring-2 focus:ring-electric/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:bg-slate-800"
                    />
                  </div>
                  <div>
                    <label htmlFor="c-loc" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                      Site / Delivery Area
                    </label>
                    <input
                      id="c-loc"
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="e.g. Sriperumbudur, Oragadam"
                      className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-navy focus:border-electric focus:bg-white focus:outline-none focus:ring-2 focus:ring-electric/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:bg-slate-800"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="c-topic" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                    {division === 'K.M Borewells' ? 'Service Required *' : 'Product Category *'}
                  </label>
                  <select
                    id="c-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-navy focus:border-electric focus:bg-white focus:outline-none focus:ring-2 focus:ring-electric/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:bg-slate-800"
                  >
                    {TOPICS[division].map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="c-msg" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                    Message / Details *
                  </label>
                  <textarea
                    id="c-msg"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your plot location, expected borewell depth, or pump requirement..."
                    className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-navy focus:border-electric focus:bg-white focus:outline-none focus:ring-2 focus:ring-electric/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:bg-slate-800"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-grad-royal-cyan px-6 py-3.5 text-sm font-bold text-white shadow-lg transition hover:shadow-glow disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  {submitting ? 'Submitting Enquiry...' : 'Submit Enquiry'}
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Location Map */}
        <div className="mt-10 overflow-hidden rounded-3xl border border-slate-200 bg-white p-2 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3">
            <div>
              <h3 className="font-display text-lg font-extrabold text-navy dark:text-white">
                Find Us — Opp. Jaya Hospital, Sriperumbudur
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300">Bangalore High Road (NH-48), Kanchipuram - 602 105</p>
            </div>
            <a
              href={BUSINESS_VERIFIED.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-navy px-4 py-2 text-xs font-bold text-white hover:bg-royal"
            >
              Directions on Google Maps
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
          <iframe
            title="K.M Borewells & K.M Enterprises Location Map — Sriperumbudur"
            src={BUSINESS_VERIFIED.mapEmbedUrl}
            className="h-80 w-full rounded-2xl border-0"
            loading="lazy"
          />
        </div>
      </section>
    </div>
  );
};
