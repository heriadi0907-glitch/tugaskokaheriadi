import { useState } from 'react';
import { AlertTriangle, CheckCircle2, Wrench } from 'lucide-react';
import {
  ComponentCategory,
  FTTH_COMPONENTS,
  FtthComponentItem,
  PON_COMPARISON_ROWS,
  TROUBLESHOOTING_CASES,
} from '../data/ftthData';
import { LinkBudgetInput, LinkBudgetResult, PON_STANDARDS } from '../utils/ftthPhysics';
export type MaterSubTabId = 'components' | 'troubleshooting';

interface InteractiveReferenceDeckProps {
  viewMode: 'grafik' | 'materi';
  materiTab: MaterSubTabId;
  onChangeMateriTab: (tab: MaterSubTabId) => void;
  linkInput: LinkBudgetInput;
  linkResult: LinkBudgetResult;
}

const COMPONENT_FILTERS: Array<{ id: ComponentCategory; label: string }> = [
  { id: 'all', label: 'Semua' },
  { id: 'active', label: 'Butuh Listrik' },
  { id: 'passive', label: 'Tanpa Listrik' },
  { id: 'cable', label: 'Kabel & Konektor' },
];

function TechnicalCardDiagram({ id }: { id: string }) {
  switch (id) {
    case 'comp-olt':
      return (
        <svg viewBox="0 0 320 240" className="w-full h-full" role="img" aria-label="Diagram mesin OLT di kantor ISP">
          <rect width="320" height="240" fill="#f8fafc" />
          <rect x="34" y="42" width="252" height="156" rx="6" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
          <rect x="44" y="54" width="232" height="28" rx="3" fill="#0f172a" />
          <text x="56" y="72" fontSize="10" fill="#e2e8f0" fontFamily="IBM Plex Mono, monospace">
            MESIN OLT · KANTOR ISP
          </text>
          <rect x="44" y="92" width="232" height="44" rx="3" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1" />
          <text x="54" y="109" fontSize="9" fill="#475569" fontFamily="IBM Plex Mono, monospace">
            SLOT MODUL LASER OPTIK (SFP)
          </text>
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <rect key={i} x={54 + i * 26} y="117" width="18" height="12" rx="2" fill={i < 4 ? '#0284c7' : '#cbd5e1'} />
          ))}
          <path d="M 63 129 C 63 164, 150 164, 248 164" fill="none" stroke="#0284c7" strokeWidth="2.2" />
          <path d="M 89 129 C 89 174, 165 174, 248 174" fill="none" stroke="#d97706" strokeWidth="1.8" strokeDasharray="4 3" />
          <text x="54" y="185" fontSize="9.5" fill="#0369a1" fontFamily="Plus Jakarta Sans, sans-serif">
            Kirim cahaya ke pelanggan ↓ · Terima balasan ↑
          </text>
        </svg>
      );
    case 'comp-ont':
      return (
        <svg viewBox="0 0 320 240" className="w-full h-full" role="img" aria-label="Diagram modem Wi-Fi ONT di rumah">
          <rect width="320" height="240" fill="#f8fafc" />
          <rect x="52" y="54" width="216" height="114" rx="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
          <line x1="90" y1="54" x2="82" y2="26" stroke="#64748b" strokeWidth="4" strokeLinecap="round" />
          <line x1="230" y1="54" x2="238" y2="26" stroke="#64748b" strokeWidth="4" strokeLinecap="round" />
          <text x="68" y="80" fontSize="11" fontWeight="600" fill="#0f172a" fontFamily="IBM Plex Mono, monospace">
            MODEM WI-FI (ONT)
          </text>
          {[
            { label: 'PWR', color: '#059669' },
            { label: 'PON', color: '#059669' },
            { label: 'LOS', color: '#cbd5e1' },
            { label: 'LAN', color: '#0284c7' },
            { label: 'WIFI', color: '#0284c7' },
          ].map((led, idx) => (
            <g key={led.label} transform={`translate(${74 + idx * 40}, 106)`}>
              <rect x="-12" y="-8" width="24" height="16" rx="3" fill="#f8fafc" stroke="#e2e8f0" />
              <circle cx="0" cy="-2" r="2.5" fill={led.color} />
              <text y="6" textAnchor="middle" fontSize="6.5" fill="#475569" fontFamily="IBM Plex Mono, monospace">
                {led.label}
              </text>
            </g>
          ))}
          <rect x="68" y="136" width="38" height="20" rx="3" fill="#dcfce7" stroke="#16a34a" strokeWidth="1.2" />
          <text x="87" y="149" textAnchor="middle" fontSize="8" fill="#166534" fontFamily="IBM Plex Mono, monospace">
            PON
          </text>
          {[0, 1, 2, 3].map((p) => (
            <rect key={p} x={122 + p * 32} y="136" width="24" height="20" rx="2" fill="#f1f5f9" stroke="#94a3b8" />
          ))}
          <path d="M 87 156 L 87 205 L 36 205" fill="none" stroke="#eab308" strokeWidth="2.5" />
          <text x="102" y="200" fontSize="9" fill="#475569" fontFamily="Plus Jakarta Sans, sans-serif">
            Kabel kuning masuk ke port hijau PON
          </text>
        </svg>
      );
    case 'comp-odf-otp':
      return (
        <svg viewBox="0 0 320 240" className="w-full h-full" role="img" aria-label="Diagram ODF Sentral dan Roset Dinding Rumah">
          <rect width="320" height="240" fill="#f8fafc" />
          <rect x="28" y="44" width="124" height="152" rx="6" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
          <text x="40" y="64" fontSize="10" fontWeight="600" fill="#0f172a" fontFamily="IBM Plex Mono, monospace">
            ODF SENTRAL
          </text>
          {[0, 1, 2, 3].map((r) => (
            <g key={r} transform={`translate(40, ${80 + r * 24})`}>
              <rect width="100" height="16" rx="2" fill="#f1f5f9" stroke="#cbd5e1" />
              <rect x="82" y="3" width="12" height="10" rx="1" fill="#0284c7" />
              <line x1="8" y1="8" x2="78" y2="8" stroke="#0284c7" strokeWidth="1.5" />
            </g>
          ))}
          <rect x="184" y="66" width="108" height="108" rx="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
          <text x="195" y="88" fontSize="10" fontWeight="600" fill="#0f172a" fontFamily="IBM Plex Mono, monospace">
            ROSET RUMAH
          </text>
          <circle cx="238" cy="120" r="24" fill="none" stroke="#eab308" strokeWidth="2.5" />
          <rect x="226" y="150" width="24" height="14" rx="2" fill="#dcfce7" stroke="#16a34a" strokeWidth="1.2" />
          <text x="238" y="160" textAnchor="middle" fontSize="7" fill="#166534" fontFamily="IBM Plex Mono, monospace">
            SC/APC
          </text>
          <text x="188" y="194" fontSize="8.5" fill="#475569" fontFamily="Plus Jakarta Sans, sans-serif">
            Gulungan aman tidak patah
          </text>
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 320 240" className="w-full h-full" role="img" aria-label="Perbandingan kabel G.652D dan G.657A">
          <rect width="320" height="240" fill="#f8fafc" />
          <text x="28" y="44" fontSize="10" fontWeight="600" fill="#0f172a" fontFamily="IBM Plex Mono, monospace">
            G.652D · Kabel Jalan Raya (Kaku)
          </text>
          <rect x="28" y="56" width="264" height="32" rx="16" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1.2" />
          <rect x="28" y="66" width="264" height="12" fill="#bae6fd" />
          <line x1="28" y1="72" x2="292" y2="72" stroke="#0284c7" strokeWidth="2.5" />
          <text x="28" y="106" fontSize="9" fill="#475569" fontFamily="Plus Jakarta Sans, sans-serif">
            Inti kaca 9 µm · Untuk jarak jauh antar gedung
          </text>
          <text x="28" y="140" fontSize="10" fontWeight="600" fill="#0f172a" fontFamily="IBM Plex Mono, monospace">
            G.657A · Kabel Masuk Rumah (Lentur)
          </text>
          <path d="M 32 162 L 175 162 C 215 162, 215 204, 175 204 L 90 204" fill="none" stroke="#cbd5e1" strokeWidth="16" strokeLinecap="round" />
          <path d="M 32 162 L 175 162 C 215 162, 215 204, 175 204 L 90 204" fill="none" stroke="#0284c7" strokeWidth="2.5" strokeLinecap="round" />
          <text x="220" y="187" fontSize="9" fontWeight="600" fill="#0369a1" fontFamily="Plus Jakarta Sans, sans-serif">
            Aman ditekuk
          </text>
        </svg>
      );
  }
}

function ComponentVisualSlot({ item }: { item: FtthComponentItem }) {
  const [failed, setFailed] = useState(false);

  if (!item.image) {
    return (
      <div className="mb-4 rounded-lg border border-slate-200 bg-slate-50 overflow-hidden aspect-[4/3]">
        <TechnicalCardDiagram id={item.id} />
      </div>
    );
  }

  return (
    <div className="mb-4 rounded-lg border border-slate-200 bg-slate-100 overflow-hidden aspect-[4/3] flex items-center justify-center">
      {!failed ? (
        <img
          src={item.image}
          alt={item.name}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="w-full h-full object-cover"
        />
      ) : (
        <TechnicalCardDiagram id={item.id} />
      )}
    </div>
  );
}

export default function InteractiveReferenceDeck({
  viewMode,
  materiTab,
  onChangeMateriTab,
  linkInput,
  linkResult,
}: InteractiveReferenceDeckProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [compFilter, setCompFilter] = useState<ComponentCategory>('all');
  const [selectedCaseId, setSelectedCaseId] = useState<string>(TROUBLESHOOTING_CASES[0].id);

  const ponCfg = PON_STANDARDS[linkInput.ponStandard];
  const activeCase =
    TROUBLESHOOTING_CASES.find((c) => c.id === selectedCaseId) ?? TROUBLESHOOTING_CASES[0];

  const filteredComponents =
    compFilter === 'all'
      ? FTTH_COMPONENTS
      : FTTH_COMPONENTS.filter((c) => c.category === compFilter);

  const chartW = 640;
  const chartH = 225;
  const padL = 48;
  const padR = 48;
  const padT = 18;
  const padB = 32;
  const plotW = chartW - padL - padR;
  const plotH = chartH - padT - padB;

  const minDbm = -36;
  const maxDbm = 8;
  const clampDbm = (v: number) => Math.max(minDbm, Math.min(maxDbm, v));
  const yForDbm = (dbm: number) => padT + ((maxDbm - clampDbm(dbm)) / (maxDbm - minDbm)) * plotH;
  const xForIndex = (idx: number) =>
    padL + (idx / Math.max(1, linkResult.cascade.length - 1)) * plotW;

  const polylinePoints = linkResult.cascade
    .map((pt, idx) => `${xForIndex(idx).toFixed(1)},${yForDbm(pt.powerDbm).toFixed(1)}`)
    .join(' ');

  const sensitivityY = yForDbm(ponCfg.ontSensitivityDbm);

  const inspectedPoint =
    hoveredIdx !== null
      ? linkResult.cascade[hoveredIdx]
      : linkResult.cascade[linkResult.cascade.length - 1];

  const statusTone =
    linkResult.status === 'nominal'
      ? {
          bg: 'bg-emerald-50 border-emerald-200',
          text: 'text-emerald-800',
          label: 'Sinyal Bagus — Internet Stabil',
          icon: <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" aria-hidden="true" />,
        }
      : linkResult.status === 'warning'
      ? {
          bg: 'bg-amber-50 border-amber-200',
          text: 'text-amber-900',
          label: 'Sinyal Lemah — Berisiko Putus-Nyambung',
          icon: <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0" aria-hidden="true" />,
        }
      : {
          bg: 'bg-rose-50 border-rose-200',
          text: 'text-rose-900',
          label: 'Sinyal Hilang (LOS) — Internet Mati',
          icon: <AlertTriangle className="w-5 h-5 text-rose-700 shrink-0" aria-hidden="true" />,
        };

  return (
    <section
      id={viewMode === 'grafik' ? 'grafik-sinyal' : 'perangkat'}
      className={`py-10 lg:py-12 scroll-mt-20 ${
        viewMode === 'grafik' ? 'bg-slate-50 border-b border-slate-200' : 'bg-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 mb-6 border-b border-slate-200">
          <div>
            <p className="text-xs font-medium text-sky-700 mb-1">
              {viewMode === 'grafik' ? 'Analisis Kekuatan Cahaya' : 'Referensi Perangkat & Uji Masalah'}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              {viewMode === 'grafik'
                ? '03. Grafik Penurunan Sinyal & Redaman'
                : '04. Mengenal Perangkat FTTH & Diagnosa'}
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              {viewMode === 'grafik'
                ? 'Menampilkan grafik penurunan daya cahaya dari hasil topologi dan simulasi di atas.'
                : 'Pelajari fungsi fisik tiap perangkat dan latih cara membaca gejala lampu modem.'}
            </p>
          </div>

          {viewMode === 'materi' && (
            <div
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg self-start sm:self-auto"
              role="tablist"
              aria-label="Pilih sub-materi belajar"
            >
              {(
                [
                  { id: 'components', label: 'Kenali Alat & Kabel' },
                  { id: 'troubleshooting', label: 'Latihan Diagnosa' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={materiTab === tab.id}
                  onClick={() => onChangeMateriTab(tab.id)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    materiTab === tab.id
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* VIEW: Signal Strength Graph */}
        {viewMode === 'grafik' && (
          <div className="space-y-6">
            <div className={`border rounded-xl p-5 ${statusTone.bg}`} data-testid="link-budget-status">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-black/10">
                <div className="flex items-center gap-2.5">
                  {statusTone.icon}
                  <div>
                    <div className="text-xs text-slate-600">Kesimpulan Hasil Ukur di Modem</div>
                    <div className={`font-display text-lg font-bold ${statusTone.text}`}>
                      {statusTone.label}
                    </div>
                  </div>
                </div>
                <div className="text-xs font-mono tabular-nums text-slate-700">
                  Syarat minimal modem nyala: {ponCfg.ontSensitivityDbm} dBm
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div>
                  <div className="text-xs text-slate-600">Sinyal Diterima Modem</div>
                  <div className="font-mono text-2xl font-bold text-slate-900 tabular-nums mt-0.5">
                    {linkResult.ontRxDbm > 0 ? `+${linkResult.ontRxDbm.toFixed(2)}` : linkResult.ontRxDbm.toFixed(2)}{' '}
                    <span className="text-xs font-normal text-slate-500">dBm</span>
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-600">Total Kehilangan Daya</div>
                  <div className="font-mono text-2xl font-bold text-slate-900 tabular-nums mt-0.5">
                    {linkResult.totalAttenuationDb.toFixed(2)}{' '}
                    <span className="text-xs font-normal text-slate-500">dB</span>
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-600">Sisa Cadangan Sinyal</div>
                  <div className="font-mono text-2xl font-bold text-slate-900 tabular-nums mt-0.5">
                    {linkResult.marginRemainingDb >= 0
                      ? `+${linkResult.marginRemainingDb.toFixed(2)}`
                      : linkResult.marginRemainingDb.toFixed(2)}{' '}
                    <span className="text-xs font-normal text-slate-500">dB</span>
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-600">Jumlah Rumah Terbagi</div>
                  <div className="font-mono text-2xl font-bold text-slate-900 tabular-nums mt-0.5">
                    {linkResult.totalSplitRatio} <span className="text-xs font-normal text-slate-500">rumah</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div>
                    <h3 className="font-display text-base font-semibold text-slate-900">
                      Grafik Penurunan Kekuatan Cahaya
                    </h3>
                    <p className="text-xs text-slate-500">
                      Perhatikan bahwa sinyal turun paling tajam di Splitter (ODC &amp; ODP), bukan di kabelnya.
                    </p>
                  </div>
                  <div className="text-xs font-mono tabular-nums bg-white border border-slate-200 rounded-md px-2.5 py-1 text-slate-800">
                    {inspectedPoint.label}: <strong>{inspectedPoint.powerDbm.toFixed(2)} dBm</strong>
                  </div>
                </div>

                <svg
                  viewBox={`0 0 ${chartW} ${chartH}`}
                  className="w-full h-auto block"
                  role="img"
                  aria-label="Grafik penurunan sinyal cahaya dari OLT ke modem rumah"
                >
                  {[5, 0, -10, -20, -28, -35].map((tick) => {
                    const y = yForDbm(tick);
                    return (
                      <g key={tick}>
                        <line x1={padL} y1={y} x2={chartW - padR} y2={y} stroke="#e2e8f0" strokeWidth="1" />
                        <text x={padL - 8} y={y + 3.5} textAnchor="end" fontSize="10" fill="#64748b" fontFamily="IBM Plex Mono, monospace">
                          {tick}
                        </text>
                      </g>
                    );
                  })}

                  <line x1={padL} y1={sensitivityY} x2={chartW - padR} y2={sensitivityY} stroke="#dc2626" strokeWidth="1.5" strokeDasharray="5 4" />
                  <text x={padL + 6} y={sensitivityY - 5} textAnchor="start" fontSize="9.5" fill="#b91c1c" fontFamily="Plus Jakarta Sans, sans-serif">
                    Batas Minimal Modem (-28 dBm) — di bawah garis ini internet putus
                  </text>

                  <polyline fill="none" stroke="#0284c7" strokeWidth="2.5" strokeLinejoin="round" points={polylinePoints} />

                  {linkResult.cascade.map((pt, idx) => {
                    const cx = xForIndex(idx);
                    const cy = yForDbm(pt.powerDbm);
                    const isActive = hoveredIdx === idx;
                    return (
                      <g key={pt.nodeId}>
                        <circle
                          cx={cx}
                          cy={cy}
                          r={isActive ? 6 : 4.5}
                          fill={pt.isFaultAffected ? '#dc2626' : isActive ? '#0369a1' : '#ffffff'}
                          stroke={pt.isFaultAffected ? '#dc2626' : '#0284c7'}
                          strokeWidth="2.2"
                          tabIndex={0}
                          aria-label={`${pt.label}: ${pt.powerDbm.toFixed(2)} dBm`}
                          className="cursor-pointer focus:outline-none"
                          onMouseEnter={() => setHoveredIdx(idx)}
                          onMouseLeave={() => setHoveredIdx(null)}
                          onFocus={() => setHoveredIdx(idx)}
                          onBlur={() => setHoveredIdx(null)}
                        />
                        <text x={cx} y={chartH - 10} textAnchor="middle" fontSize="10" fill="#475569" fontFamily="Plus Jakarta Sans, sans-serif">
                          {pt.label}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl overflow-hidden">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
                      <th className="py-2.5 px-4 font-semibold">Penyebab Sinyal Berkurang</th>
                      <th className="py-2.5 px-4 font-semibold text-right">Besar Redaman</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700">
                    <tr>
                      <td className="py-2.5 px-4">Panjang Kabel ({linkResult.totalFiberKm.toFixed(2)} km)</td>
                      <td className="py-2.5 px-4 font-mono tabular-nums text-right">{linkResult.fiberLossDb.toFixed(2)} dB</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-4">Pembagi ODC ({linkInput.splitterStage1})</td>
                      <td className="py-2.5 px-4 font-mono tabular-nums text-right">{linkResult.splitter1LossDb.toFixed(2)} dB</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-4">Pembagi ODP ({linkInput.splitterStage2 === 'none' ? 'Tidak ada' : linkInput.splitterStage2})</td>
                      <td className="py-2.5 px-4 font-mono tabular-nums text-right">{linkResult.splitter2LossDb.toFixed(2)} dB</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-4">Sambungan &amp; Colokan Konektor</td>
                      <td className="py-2.5 px-4 font-mono tabular-nums text-right">{(linkResult.spliceLossDb + linkResult.connectorLossDb).toFixed(2)} dB</td>
                    </tr>
                    {linkResult.faultPenaltyDb > 0 && (
                      <tr className="bg-rose-50/70 text-rose-900">
                        <td className="py-2.5 px-4 font-medium">Gangguan Aktif</td>
                        <td className="py-2.5 px-4 font-mono tabular-nums text-right font-semibold">+{linkResult.faultPenaltyDb.toFixed(2)} dB</td>
                      </tr>
                    )}
                    <tr>
                      <td className="py-2.5 px-4">Cadangan Keamanan</td>
                      <td className="py-2.5 px-4 font-mono tabular-nums text-right">{linkResult.safetyMarginDb.toFixed(2)} dB</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* VIEW: Tools, Hardware & PON Comparison */}
        {viewMode === 'materi' && materiTab === 'components' && (
          <div className="space-y-10">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <h3 className="font-display text-lg font-semibold text-slate-900">
                  Mengenal Perangkat &amp; Kabel FTTH
                </h3>
                <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg" role="tablist" aria-label="Filter kategori alat FTTH">
                  {COMPONENT_FILTERS.map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      role="tab"
                      aria-selected={compFilter === f.id}
                      onClick={() => setCompFilter(f.id)}
                      className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                        compFilter === f.id ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredComponents.map((item) => (
                  <article key={item.id} className="bg-slate-50 border border-slate-200 rounded-xl p-5 flex flex-col justify-between">
                    <div>
                      <ComponentVisualSlot item={item} />
                      <div className="text-xs text-slate-500 mb-1">
                        <span>{item.categoryLabel}</span>
                        <span aria-hidden="true" className="mx-1.5">·</span>
                        <span className="font-medium text-sky-700">{item.simpleTag}</span>
                      </div>
                      <h4 className="font-display text-base font-semibold text-slate-900 mb-1.5">{item.name}</h4>
                      <p className="text-xs text-slate-600 leading-relaxed mb-3">{item.summary}</p>
                    </div>
                    <ul className="pt-3 border-t border-slate-200 space-y-1 text-[11px] font-mono text-slate-700">
                      {item.specs.map((spec) => (
                        <li key={spec} className="flex items-start gap-1.5">
                          <span className="text-sky-700" aria-hidden="true">–</span>
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-display text-lg font-semibold text-slate-900 mb-4">
                Ringkasan Kecepatan Teknologi PON
              </h3>
              <div className="border border-slate-200 rounded-xl overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[680px] text-xs">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 font-semibold text-slate-600">
                      <th className="py-3 px-4">Teknologi</th>
                      <th className="py-3 px-4">Standar</th>
                      <th className="py-3 px-4">Kecepatan Download</th>
                      <th className="py-3 px-4">Kecepatan Upload</th>
                      <th className="py-3 px-4">Maks Cabang</th>
                      <th className="py-3 px-4">Keterangan</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700">
                    {PON_COMPARISON_ROWS.map((row) => (
                      <tr key={row.technology} className="hover:bg-slate-50">
                        <td className="py-3 px-4 font-display font-semibold text-slate-900">{row.technology}</td>
                        <td className="py-3 px-4 font-mono text-slate-600 whitespace-nowrap">{row.standard}</td>
                        <td className="py-3 px-4 font-mono font-semibold text-sky-700 tabular-nums whitespace-nowrap">{row.downstream}</td>
                        <td className="py-3 px-4 font-mono font-semibold text-amber-700 tabular-nums whitespace-nowrap">{row.upstream}</td>
                        <td className="py-3 px-4 font-mono tabular-nums whitespace-nowrap">{row.maxSplit}</td>
                        <td className="py-3 px-4 text-slate-600">{row.studentNote}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* VIEW: Student Diagnostic Practice */}
        {viewMode === 'materi' && materiTab === 'troubleshooting' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 space-y-2.5" role="tablist" aria-label="Pilih kasus gangguan modem">
              {TROUBLESHOOTING_CASES.map((item) => {
                const isSelected = item.id === activeCase.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedCaseId(item.id)}
                    className={`w-full text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                      isSelected ? 'bg-sky-50 border-sky-600' : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="font-display font-semibold text-sm text-slate-900">{item.symptom}</span>
                      <span
                        className={`inline-flex items-center gap-1 text-xs font-medium whitespace-nowrap shrink-0 ${
                          item.severity === 'critical' ? 'text-rose-700' : 'text-amber-700'
                        }`}
                      >
                        <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                        {item.severity === 'critical' ? 'Putus Total' : 'Sinyal Terganggu'}
                      </span>
                    </div>
                    <div className="font-mono text-xs text-slate-500">{item.ledIndicator}</div>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4">
              <div className="pb-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="text-xs font-mono text-slate-500 mb-0.5">{activeCase.ledIndicator}</div>
                  <h3 className="font-display text-lg font-bold text-slate-900">{activeCase.symptom}</h3>
                </div>
                <div className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700">
                  <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Target: {activeCase.targetMetric}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <h4 className="text-xs font-semibold text-slate-900 mb-2">Kenapa Bisa Terjadi?</h4>
                  <ul className="space-y-1.5 text-xs text-slate-600 leading-relaxed list-disc pl-4">
                    {activeCase.probableCauses.map((cause) => (
                      <li key={cause}>{cause}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-slate-900 mb-2 flex items-center gap-1.5">
                    <Wrench className="w-3.5 h-3.5 text-sky-700" aria-hidden="true" />
                    Cara Pengecekan Teknisi
                  </h4>
                  <ol className="space-y-1.5 text-xs text-slate-700 leading-relaxed list-decimal pl-4">
                    {activeCase.fieldActions.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
