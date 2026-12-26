import React, { useMemo, useState } from 'react';
import { MessageCircle, Sliders, AlertTriangle, Clock, Gauge, Layers, Ruler } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/contact';

export const BorewellEstimator: React.FC = () => {
  const [service, setService] = useState<'Drilling + Flushing' | 'New Drilling Only' | 'Flushing Only'>(
    'Drilling + Flushing'
  );
  const [property, setProperty] = useState<'Residential' | 'Commercial' | 'Agricultural' | 'Industrial'>(
    'Residential'
  );
  const [diameter, setDiameter] = useState<'6.5' | '4.5' | '12'>('6.5');
  const [depth, setDepth] = useState(450);
  const [casingInput, setCasingInput] = useState(60);

  const result = useMemo(() => {
    const maxCasing = Math.min(300, Math.floor(depth * 0.5));
    const casing = Math.min(casingInput, Math.max(40, maxCasing));

    let pumpRec = '1.0 – 1.5 HP';
    if (depth <= 250) {
      pumpRec = property === 'Residential' ? '1.0 HP' : '1.5 – 2.0 HP';
    } else if (depth <= 450) {
      pumpRec = property === 'Residential' ? '1.5 – 2.0 HP' : '3.0 HP';
    } else if (depth <= 700) {
      pumpRec = property === 'Residential' ? '2.0 – 3.0 HP' : '5.0 HP';
    } else {
      pumpRec = property === 'Residential' ? '3.0 – 5.0 HP' : '5.0 – 7.5 HP';
    }

    let timeline = '1 Day';
    let method = `${casing} ft (${diameter === '4.5' ? '5"' : diameter === '12' ? '12" Heavy' : '7" / 6.5"'} Casing)`;
    let note =
      'Hydraulic rig inspection confirms exact rock formation, water table depth, and casing requirement on site.';

    if (service === 'Flushing Only') {
      timeline = '3 – 6 Hours';
      method = 'High-Pressure Air Compressor';
      note = 'Recommended to remove silt, sand, and debris blockage to restore water yield.';
    } else if (service === 'Drilling + Flushing') {
      timeline = depth > 650 ? '1.5 – 2 Days' : '1 Day';
      note =
        'Includes full air-compressor cleaning after drilling so the borewell is pump-ready immediately.';
    } else {
      timeline = depth > 700 ? '1.5 Days' : '1 Day';
    }

    const message = `Hello K.M Borewells, I would like an indicative quote for:\n- Service: ${service}\n- Property: ${property}\n- Bore Diameter: ${diameter}"\n- Target Depth: ${depth} ft\n${
      service !== 'Flushing Only' ? `- Approx Casing Pipe: ${casing} ft\n` : ''
    }- Suggested Pump Range (indicative): ${pumpRec}\n\nPlease share availability & site visit details.`;

    return { maxCasing, casing, pumpRec, timeline, method, note, waUrl: buildWhatsAppUrl(message) };
  }, [service, property, diameter, depth, casingInput]);

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-premium dark:border-slate-700 dark:bg-slate-900">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Controls Panel */}
        <div className="p-6 sm:p-8 lg:col-span-7">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-grad-royal-cyan text-white shadow">
              <Sliders className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-xl font-extrabold text-navy dark:text-white">
                Borewell Scope &amp; Pump Match Estimator
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                Adjust parameters below to prepare your enquiry for K.M Borewells.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="est-service" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                Service Type
              </label>
              <select
                id="est-service"
                value={service}
                onChange={(e) =>
                  setService(e.target.value as 'Drilling + Flushing' | 'New Drilling Only' | 'Flushing Only')
                }
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-navy focus:border-electric focus:outline-none focus:ring-2 focus:ring-electric/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              >
                <option value="Drilling + Flushing">Drilling + Flushing</option>
                <option value="New Drilling Only">New Drilling Only</option>
                <option value="Flushing Only">Flushing Only (Existing Bore)</option>
              </select>
            </div>

            <div>
              <label htmlFor="est-property" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                Property Usage
              </label>
              <select
                id="est-property"
                value={property}
                onChange={(e) =>
                  setProperty(
                    e.target.value as 'Residential' | 'Commercial' | 'Agricultural' | 'Industrial'
                  )
                }
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-navy focus:border-electric focus:outline-none focus:ring-2 focus:ring-electric/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              >
                <option value="Residential">Residential / Home</option>
                <option value="Commercial">Apartment / Commercial</option>
                <option value="Agricultural">Agricultural / Farm</option>
                <option value="Industrial">Industrial</option>
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                Borewell Diameter
              </label>
              <div className="grid grid-cols-3 gap-2.5">
                {[
                  { val: '4.5' as const, label: '4.5"', sub: 'Compact Home' },
                  { val: '6.5' as const, label: '6.5"', sub: 'Standard / Heavy' },
                  { val: '12' as const, label: 'Up to 12"', sub: 'Commercial / Agri' },
                ].map((opt) => (
                  <button
                    key={opt.val}
                    type="button"
                    onClick={() => setDiameter(opt.val)}
                    className={`rounded-xl border p-3 text-left transition ${
                      diameter === opt.val
                        ? 'border-electric bg-electric/10 text-navy ring-1 ring-electric/30 dark:border-cyanbrand dark:bg-cyanbrand/20 dark:text-white'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                    }`}
                  >
                    <div className="font-display text-sm font-extrabold">{opt.label}</div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">{opt.sub}</div>
                  </button>
                ))}
              </div>
            </div>

            <div className="sm:col-span-2">
              <div className="mb-2 flex items-center justify-between">
                <label htmlFor="est-depth" className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                  Target Borewell Depth
                </label>
                <span className="rounded-full bg-ice px-3 py-0.5 text-sm font-extrabold text-royal tabular-nums dark:bg-electric/25 dark:text-cyan-200">
                  {depth} ft
                </span>
              </div>
              <input
                id="est-depth"
                type="range"
                min={150}
                max={1200}
                step={25}
                value={depth}
                onChange={(e) => setDepth(Number(e.target.value))}
                className="km-slider w-full"
              />
              <div className="mt-1 flex justify-between text-[11px] font-medium text-slate-500 tabular-nums">
                <span>150 ft</span>
                <span>600 ft</span>
                <span>1200 ft</span>
              </div>
            </div>

            {service !== 'Flushing Only' && (
              <div className="sm:col-span-2">
                <div className="mb-2 flex items-center justify-between">
                  <label htmlFor="est-casing" className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                    Estimated Casing Pipe Depth
                  </label>
                  <span className="rounded-full bg-cyanbrand/15 px-3 py-0.5 text-sm font-extrabold text-teal-800 tabular-nums dark:text-cyan-200">
                    {result.casing} ft
                  </span>
                </div>
                <input
                  id="est-casing"
                  type="range"
                  min={20}
                  max={Math.max(40, result.maxCasing)}
                  step={10}
                  value={result.casing}
                  onChange={(e) => setCasingInput(Number(e.target.value))}
                  className="km-slider w-full"
                />
                <p className="mt-1 text-[11px] text-slate-500">
                  Actual casing depth depends on topsoil / loose rock strata measured during drilling.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Summary Output Panel */}
        <div className="flex flex-col justify-between bg-grad-navy-electric p-6 sm:p-8 text-white lg:col-span-5">
          <div>
            <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-cyan-200">
              Indicative Scope Summary
            </div>
            <h4 className="font-display text-2xl font-extrabold text-white">
              {service} ({property})
            </h4>

            <div className="mt-6 space-y-3">
              <div className="flex items-center justify-between rounded-xl bg-white/10 px-4 py-3 backdrop-blur-sm">
                <span className="inline-flex items-center gap-2 text-xs text-slate-200">
                  <Ruler className="h-4 w-4 text-cyanbrand" /> Depth &amp; Size
                </span>
                <strong className="text-sm tabular-nums">{depth} ft • {diameter}&quot; DIA</strong>
              </div>
              <div className="flex items-center justify-between rounded-xl bg-white/10 px-4 py-3 backdrop-blur-sm">
                <span className="inline-flex items-center gap-2 text-xs text-slate-200">
                  <Layers className="h-4 w-4 text-turquoise" /> Casing / Method
                </span>
                <strong className="text-right text-sm">{result.method}</strong>
              </div>
              <div className="flex items-center justify-between rounded-xl bg-white/10 px-4 py-3 backdrop-blur-sm">
                <span className="inline-flex items-center gap-2 text-xs text-slate-200">
                  <Gauge className="h-4 w-4 text-amberbrand" /> Indicative Motor
                </span>
                <strong className="text-right text-sm">{result.pumpRec} C.R.I.</strong>
              </div>
              <div className="flex items-center justify-between rounded-xl bg-white/10 px-4 py-3 backdrop-blur-sm">
                <span className="inline-flex items-center gap-2 text-xs text-slate-200">
                  <Clock className="h-4 w-4 text-purple-300" /> Typical Time
                </span>
                <strong className="text-sm">{result.timeline}</strong>
              </div>
            </div>

            <p className="mt-5 text-xs leading-relaxed text-slate-200/90">{result.note}</p>
          </div>

          <div className="mt-6 space-y-3">
            <a
              href={result.waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 px-5 py-3.5 text-sm font-bold text-white shadow-lg transition hover:from-emerald-400 hover:to-teal-400"
            >
              <MessageCircle className="h-5 w-5" />
              Send This Scope on WhatsApp
            </a>

            <div className="flex items-start gap-2 rounded-xl border border-amber-300/35 bg-amber-500/15 p-3 text-[11px] leading-snug text-amber-100">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amberbrand" />
              <span>
                <strong>Disclaimer:</strong> This estimator is indicative only. It does not generate
                guaranteed prices or technical advice. Actual scope, strata, casing, and pricing
                require professional on-site assessment.
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
