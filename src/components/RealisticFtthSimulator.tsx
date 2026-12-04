import {
  AlertTriangle,
  CheckCircle2,
  DoorOpen,
  Gauge,
  PlugZap,
  RotateCcw,
  Sparkles,
  Wrench,
} from 'lucide-react';
import {
  evaluateRealisticSim,
  OPM_TEST_POINTS,
  OpmTestPointId,
  RealisticSimState,
} from '../utils/ftthSimulation';

interface RealisticFtthSimulatorProps {
  simState: RealisticSimState;
  onUpdateSim: (patch: Partial<RealisticSimState>) => void;
  onResetSim: () => void;
}

const PROBE_COORDS: Record<OpmTestPointId, { x: number; y: number; labelX: number; labelY: number }> = {
  'olt-port': { x: 118, y: 164, labelX: 98, labelY: 50 },
  'odc-out': { x: 308, y: 260, labelX: 306, labelY: 148 },
  'odp-port': { x: 529, y: 180, labelX: 529, labelY: 38 },
  'roset-out': { x: 734, y: 268, labelX: 754, labelY: 174 },
  'ont-in': { x: 807, y: 298, labelX: 828, labelY: 220 },
};

export default function RealisticFtthSimulator({
  simState,
  onUpdateSim,
  onResetSim,
}: RealisticFtthSimulatorProps) {
  const evalResult = evaluateRealisticSim(simState);
  const probeCoord = PROBE_COORDS[simState.testPoint];

  const formatDbm = (val: number) => `${val > 0 ? `+${val.toFixed(2)}` : val.toFixed(2)} dBm`;

  const hasLightToOdc = true;
  const hasLightToOdp = !simState.distCableCut;
  const hasLightToRoset = !simState.distCableCut;
  const hasLightToOnt = !simState.distCableCut && simState.patchcordPlugged;

  return (
    <section
      id="simulasi-nyata"
      aria-label="Simulasi praktik lapangan FTTH tampilan nyata"
      className="bg-white border-b border-slate-200 py-10 lg:py-12 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header Row */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-5">
        <div>
          <p className="text-xs font-medium text-sky-700 mb-1">
            Praktik Lapangan Virtual · Alat Ukur OPM &amp; Kondisi Fisik Perangkat
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            02. Simulasi Fisik Lapangan &amp; Pengukuran OPM
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Klik titik ukur di gedung ISP, lemari ODC, tiang ODP, roset, atau modem untuk mengecek sinyal pakai OPM.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onResetSim}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            Normalkan Semua
          </button>
        </div>
      </div>

      {/* Main 2-Zone Field Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left Zone: Realistic Cutaway Field Scene */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-4 sm:p-5 space-y-4">
          {/* Environment & Cabinet Door Toggles */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Pilih kondisi jarak area">
              <span className="text-xs font-medium text-slate-500 mr-0.5">Lokasi:</span>
              {(
                [
                  { id: 'dekat', shortLabel: 'Dekat (1 km · 16 Rmh)' },
                  { id: 'umum', shortLabel: 'Umum (4 km · 32 Rmh)' },
                  { id: 'padat', shortLabel: 'Padat (7 km · 64 Rmh)' },
                ] as const
              ).map((item) => {
                const isSelected = simState.areaPreset === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onUpdateSim({ areaPreset: item.id })}
                    className={`px-2.5 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isSelected
                        ? 'bg-sky-700 text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {item.shortLabel}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => onUpdateSim({ odcDoorOpen: !simState.odcDoorOpen })}
                aria-pressed={simState.odcDoorOpen}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-lg border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 transition-colors whitespace-nowrap cursor-pointer"
              >
                <DoorOpen className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
                {simState.odcDoorOpen ? 'Tutup ODC' : 'Buka ODC'}
              </button>
              <button
                type="button"
                onClick={() => onUpdateSim({ odpDoorOpen: !simState.odpDoorOpen })}
                aria-pressed={simState.odpDoorOpen}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-lg border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 transition-colors whitespace-nowrap cursor-pointer"
              >
                <DoorOpen className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
                {simState.odpDoorOpen ? 'Tutup ODP' : 'Buka ODP'}
              </button>
            </div>
          </div>

          {/* Physical Architectural Street-to-Home Illustration */}
          <div className="overflow-x-auto pb-1">
            <div className="min-w-[740px] rounded-xl border border-slate-200 overflow-hidden bg-slate-50">
              <svg
                viewBox="0 0 920 420"
                className="w-full h-auto block select-none"
                role="img"
                aria-label="Ilustrasi fisik jaringan FTTH dari ruang server ISP, lemari ODC trotoar, tiang ODP, hingga roset dan modem Wi-Fi di rumah"
              >
                <defs>
                  <linearGradient id="skyBg" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#eff6ff" />
                    <stop offset="100%" stopColor="#f8fafc" />
                  </linearGradient>
                  <linearGradient id="soilBg" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#e7e5e4" />
                    <stop offset="100%" stopColor="#d6d3d1" />
                  </linearGradient>
                  <linearGradient id="cabinetGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#cbd5e1" />
                    <stop offset="100%" stopColor="#94a3b8" />
                  </linearGradient>
                </defs>

                {/* Sky Backdrop */}
                <rect x="0" y="0" width="920" height="332" fill="url(#skyBg)" />

                {/* Distant Architectural Silhouette */}
                <rect x="210" y="218" width="44" height="114" fill="#e2e8f0" opacity="0.5" />
                <rect x="382" y="238" width="56" height="94" fill="#e2e8f0" opacity="0.45" />
                <rect x="595" y="248" width="60" height="84" fill="#e2e8f0" opacity="0.4" />

                {/* Street / Sidewalk & Underground Soil */}
                <rect x="0" y="332" width="920" height="18" fill="#cbd5e1" />
                <rect x="372" y="332" width="265" height="18" fill="#64748b" />
                <line x1="390" y1="341" x2="620" y2="341" stroke="#f8fafc" strokeWidth="2" strokeDasharray="14 10" />
                <rect x="0" y="350" width="920" height="70" fill="url(#soilBg)" />
                <line x1="0" y1="350" x2="920" y2="350" stroke="#a8a29e" strokeWidth="1.5" />

                {/* Underground Soil Label */}
                <text x="195" y="398" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#57534e" fontFamily="Plus Jakarta Sans, sans-serif">
                  Pipa Bawah Tanah (Kabel Feeder)
                </text>

                {/* Zone Header Tags */}
                <text x="98" y="24" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0f172a" fontFamily="Plus Jakarta Sans, sans-serif">
                  1. KANTOR PUSAT ISP
                </text>
                <text x="306" y="24" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0f172a" fontFamily="Plus Jakarta Sans, sans-serif">
                  2. TROTOAR &amp; ODC
                </text>
                <text x="518" y="24" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0f172a" fontFamily="Plus Jakarta Sans, sans-serif">
                  3. TIANG &amp; KOTAK ODP
                </text>
                <text x="788" y="24" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0f172a" fontFamily="Plus Jakarta Sans, sans-serif">
                  4. RUMAH PELANGGAN
                </text>

                {/* ================= 1. ISP SERVER BUILDING ================= */}
                <g>
                  <rect x="20" y="48" width="156" height="284" rx="4" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.5" />
                  {/* Roof parapet */}
                  <rect x="16" y="42" width="164" height="12" rx="2" fill="#475569" />
                  {/* Server Room Wall Interior */}
                  <rect x="28" y="64" width="140" height="252" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1" />
                  {/* Wall AC unit */}
                  <rect x="110" y="72" width="50" height="16" rx="3" fill="#ffffff" stroke="#cbd5e1" />
                  <line x1="116" y1="83" x2="154" y2="83" stroke="#94a3b8" strokeWidth="1.5" />

                  {/* 19-inch Server Rack */}
                  <rect x="44" y="102" width="108" height="196" rx="4" fill="#1e293b" stroke="#0f172a" strokeWidth="1.5" />
                  <text x="98" y="117" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#cbd5e1" fontFamily="IBM Plex Mono, monospace">
                    RAK SERVER ISP
                  </text>

                  {/* OLT Unit */}
                  <rect x="52" y="128" width="92" height="58" rx="3" fill="#0f172a" stroke="#334155" />
                  <text x="60" y="143" fontSize="9" fontWeight="700" fill="#f8fafc" fontFamily="IBM Plex Mono, monospace">
                    OLT GPON
                  </text>
                  <circle cx="132" cy="140" r="3" fill="#10b981" />
                  {/* SFP Ports */}
                  <rect x="60" y="156" width="16" height="14" rx="2" fill="#334155" />
                  <rect x="82" y="156" width="16" height="14" rx="2" fill="#334155" />
                  <rect x="108" y="156" width="20" height="16" rx="2" fill="#0284c7" stroke="#bae6fd" strokeWidth="1.2" />
                  <text x="118" y="167" textAnchor="middle" fontSize="7" fontWeight="700" fill="#ffffff" fontFamily="IBM Plex Mono, monospace">
                    SFP
                  </text>

                  {/* ODF Tray */}
                  <rect x="52" y="206" width="92" height="44" rx="3" fill="#334155" stroke="#475569" />
                  <text x="60" y="221" fontSize="8.5" fontWeight="600" fill="#e2e8f0" fontFamily="IBM Plex Mono, monospace">
                    ODF PATCH
                  </text>
                  <rect x="60" y="229" width="76" height="10" rx="2" fill="#1e293b" />
                  <rect x="108" y="228" width="12" height="12" rx="1.5" fill="#0284c7" />

                  {/* Patchcord inside rack: OLT -> ODF */}
                  <path d="M 118 172 C 118 190, 96 196, 114 228" fill="none" stroke="#eab308" strokeWidth="2.5" />
                </g>

                {/* Underground HDPE Conduit & Feeder Cable (ISP -> ODC) */}
                <path
                  d="M 114 240 L 114 374 L 288 374 L 288 308"
                  fill="none"
                  stroke="#fb923c"
                  strokeWidth="10"
                  strokeLinejoin="round"
                  opacity="0.35"
                />
                <path
                  d="M 114 240 L 114 374 L 288 374 L 288 308"
                  fill="none"
                  stroke="#0284c7"
                  strokeWidth="3.2"
                  strokeLinejoin="round"
                />
                <path
                  d="M 114 240 L 114 374 L 288 374 L 288 308"
                  fill="none"
                  stroke="#7dd3fc"
                  strokeWidth="2"
                  strokeLinejoin="round"
                  className="fiber-flow-down"
                />

                {/* ================= 2. ROADSIDE ODC CABINET ================= */}
                <g>
                  {/* Concrete Pedestal */}
                  <rect x="258" y="310" width="96" height="22" rx="2" fill="#94a3b8" stroke="#64748b" />
                  {/* Cabinet Outer Shell */}
                  <rect x="262" y="200" width="88" height="110" rx="4" fill="url(#cabinetGrad)" stroke="#475569" strokeWidth="1.5" />
                  <rect x="259" y="194" width="94" height="9" rx="2" fill="#64748b" />

                  {simState.odcDoorOpen ? (
                    <g>
                      {/* Open Interior */}
                      <rect x="269" y="208" width="74" height="94" rx="2" fill="#f8fafc" stroke="#cbd5e1" />
                      <text x="306" y="220" textAnchor="middle" fontSize="8" fontWeight="700" fill="#334155" fontFamily="IBM Plex Mono, monospace">
                        SPLITTER 1:{evalResult.areaConfig.splitterStage1.split(':')[1]}
                      </text>
                      {/* Passive Splitter Cassette */}
                      <rect x="278" y="226" width="56" height="20" rx="2" fill="#0f172a" />
                      <text x="306" y="239" textAnchor="middle" fontSize="7.5" fontWeight="600" fill="#f8fafc" fontFamily="IBM Plex Mono, monospace">
                        CASSETTE
                      </text>
                      {/* Green SC/APC Adapter Bar */}
                      <rect x="276" y="254" width="60" height="12" rx="2" fill="#e2e8f0" />
                      {[281, 293, 305, 317, 327].map((px, i) => (
                        <rect
                          key={px}
                          x={px}
                          y="255"
                          width="7"
                          height="10"
                          rx="1"
                          fill={i === 2 ? '#16a34a' : '#22c55e'}
                          stroke="#14532d"
                          strokeWidth="0.6"
                        />
                      ))}
                      {/* Internal yellow pigtails */}
                      <path d="M 288 302 C 288 282, 292 276, 306 246" fill="none" stroke="#eab308" strokeWidth="2" />
                      <path d="M 308 266 C 308 282, 326 286, 328 242" fill="none" stroke="#eab308" strokeWidth="2" />
                      {/* Hinged Open Door Visual on Left */}
                      <polygon points="262,200 242,206 242,304 262,310" fill="#cbd5e1" stroke="#64748b" strokeWidth="1.2" />
                    </g>
                  ) : (
                    <g>
                      <rect x="270" y="212" width="72" height="88" rx="2" fill="#cbd5e1" stroke="#64748b" />
                      <text x="306" y="246" textAnchor="middle" fontSize="12" fontWeight="700" fill="#334155" fontFamily="IBM Plex Mono, monospace">
                        ODC
                      </text>
                      <rect x="330" y="248" width="6" height="16" rx="1" fill="#475569" />
                      <line x1="280" y1="276" x2="332" y2="276" stroke="#64748b" strokeWidth="1.5" />
                      <line x1="280" y1="283" x2="332" y2="283" stroke="#64748b" strokeWidth="1.5" />
                      <line x1="280" y1="290" x2="332" y2="290" stroke="#64748b" strokeWidth="1.5" />
                    </g>
                  )}
                </g>

                {/* ================= AERIAL DISTRIBUTION CABLE (ODC -> UTILITY POLE) ================= */}
                <path d="M 328 242 L 328 194 L 350 112" fill="none" stroke="#334155" strokeWidth="3.5" />
                {!simState.distCableCut ? (
                  <>
                    <path
                      d="M 350 112 Q 425 132 496 108"
                      fill="none"
                      stroke="#1e293b"
                      strokeWidth="4.5"
                      strokeLinecap="round"
                    />
                    <path
                      d="M 350 112 Q 425 132 496 108"
                      fill="none"
                      stroke="#38bdf8"
                      strokeWidth="2.2"
                      className="fiber-flow-down"
                    />
                  </>
                ) : (
                  <g>
                    {/* Broken hanging cable ends */}
                    <path d="M 350 112 Q 382 135 404 162" fill="none" stroke="#dc2626" strokeWidth="4" strokeLinecap="round" />
                    <path d="M 496 108 Q 470 132 448 162" fill="none" stroke="#64748b" strokeWidth="4" strokeLinecap="round" />
                    <g transform="translate(426, 134)">
                      <circle r="13" fill="#dc2626" />
                      <path d="M-4 -4 L4 4 M4 -4 L-4 4" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
                      <rect x="-44" y="17" width="88" height="18" rx="4" fill="#fef2f2" stroke="#fca5a5" />
                      <text y="29" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#b91c1c" fontFamily="Plus Jakarta Sans, sans-serif">
                        Kabel Tiang Putus
                      </text>
                    </g>
                  </g>
                )}

                {/* ================= 3. UTILITY POLE & ODP BOX ================= */}
                <g>
                  {/* Steel / Concrete Pole */}
                  <rect x="492" y="72" width="16" height="260" fill="#94a3b8" stroke="#475569" strokeWidth="1.5" />
                  <rect x="480" y="96" width="40" height="8" rx="2" fill="#475569" />
                  {/* Slack coil */}
                  <circle cx="486" cy="128" r="14" fill="none" stroke="#1e293b" strokeWidth="3.5" />

                  {/* Pole-mounted ODP Box */}
                  <rect x="498" y="124" width="66" height="72" rx="4" fill="#ffffff" stroke="#475569" strokeWidth="1.5" />
                  {simState.odpDoorOpen ? (
                    <g>
                      <rect x="504" y="130" width="54" height="58" rx="2" fill="#f8fafc" stroke="#cbd5e1" />
                      <text x="531" y="141" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#334155" fontFamily="IBM Plex Mono, monospace">
                        ODP 1:{evalResult.areaConfig.splitterStage2.split(':')[1]}
                      </text>
                      {/* Splitter Plate */}
                      <rect x="510" y="145" width="42" height="14" rx="2" fill="#1e293b" />
                      {/* Yellow internal loop */}
                      <path d="M 505 148 C 505 162, 514 168, 528 175" fill="none" stroke="#eab308" strokeWidth="1.8" />
                      {/* Green SC/APC Ports Row */}
                      {[508, 517, 526, 535, 544].map((px, idx) => (
                        <rect
                          key={px}
                          x={px}
                          y="175"
                          width="6.5"
                          height="10"
                          rx="1"
                          fill={idx === 2 && simState.odpConnectorDirty ? '#d97706' : '#16a34a'}
                          stroke="#14532d"
                          strokeWidth="0.6"
                        />
                      ))}

                      {/* Dirty Connector Dust Visual */}
                      {simState.odpConnectorDirty && (
                        <g transform="translate(529, 182)">
                          <circle r="10" fill="#fef3c7" stroke="#d97706" strokeWidth="1.5" opacity="0.92" />
                          <circle cx="-3" cy="-2" r="1.4" fill="#78350f" />
                          <circle cx="3" cy="2" r="1.4" fill="#78350f" />
                          <circle cx="1" cy="-3" r="1.1" fill="#78350f" />
                          <rect x="-34" y="14" width="76" height="16" rx="3" fill="#fffbeb" stroke="#fcd34d" />
                          <text x="4" y="25" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#b45309">
                            Debu (-5.5 dB)
                          </text>
                        </g>
                      )}
                    </g>
                  ) : (
                    <g>
                      <rect x="504" y="130" width="54" height="58" rx="2" fill="#e2e8f0" stroke="#94a3b8" />
                      <text x="531" y="162" textAnchor="middle" fontSize="10" fontWeight="700" fill="#334155" fontFamily="IBM Plex Mono, monospace">
                        ODP
                      </text>
                    </g>
                  )}
                </g>

                {/* ================= AERIAL DROP CABLE (ODP -> HOUSE ROSET) ================= */}
                {!simState.dropCableBent ? (
                  <>
                    <path
                      d="M 529 186 C 555 212, 625 208, 692 178 L 716 246"
                      fill="none"
                      stroke="#1e293b"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                    />
                    {hasLightToRoset && (
                      <path
                        d="M 529 186 C 555 212, 625 208, 692 178 L 716 246"
                        fill="none"
                        stroke={simState.odpConnectorDirty ? '#f59e0b' : '#38bdf8'}
                        strokeWidth="1.8"
                        className="fiber-flow-down"
                      />
                    )}
                  </>
                ) : (
                  <g>
                    {/* Sharp kinked drop cable at house wall entry */}
                    <path
                      d="M 529 186 C 555 212, 625 208, 692 178 L 692 222 L 718 222 L 716 246"
                      fill="none"
                      stroke="#b91c1c"
                      strokeWidth="3.2"
                      strokeLinejoin="miter"
                    />
                    <g transform="translate(692, 222)">
                      <circle r="10" fill="#fffbeb" stroke="#d97706" strokeWidth="1.8" />
                      <path d="M-4 -4 L0 0 L-4 4" fill="none" stroke="#b45309" strokeWidth="1.8" />
                      <rect x="-104" y="13" width="96" height="17" rx="3" fill="#fffbeb" stroke="#fcd34d" />
                      <text x="-56" y="24.5" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#b45309">
                        Tertekuk (-7.5 dB)
                      </text>
                    </g>
                  </g>
                )}

                {/* ================= 4. CUSTOMER HOUSE & LIVING ROOM ================= */}
                <g>
                  {/* House Exterior & Roof */}
                  <polygon points="670,136 788,78 906,136" fill="#9a3412" stroke="#7c2d12" strokeWidth="1.5" />
                  <rect x="688" y="136" width="200" height="196" fill="#fffbeb" stroke="#cbd5e1" strokeWidth="1.5" />
                  {/* Living room interior cutout */}
                  <rect x="702" y="154" width="174" height="170" rx="3" fill="#f8fafc" stroke="#e2e8f0" />
                  {/* House Window */}
                  <rect x="812" y="170" width="46" height="44" rx="2" fill="#e0f2fe" stroke="#94a3b8" />
                  <line x1="835" y1="170" x2="835" y2="214" stroke="#94a3b8" />
                  <line x1="812" y1="192" x2="858" y2="192" stroke="#94a3b8" />

                  {/* S-Clamp hook on eaves */}
                  <circle cx="692" cy="178" r="4" fill="#475569" />

                  {/* Wall Roset (OTP) */}
                  <rect x="716" y="242" width="32" height="28" rx="3" fill="#ffffff" stroke="#64748b" strokeWidth="1.4" />
                  <text x="732" y="255" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#334155" fontFamily="IBM Plex Mono, monospace">
                    ROSET
                  </text>
                  <rect x="729" y="264" width="9" height="8" rx="1" fill="#16a34a" />

                  {/* Wooden Table */}
                  <rect x="768" y="302" width="98" height="8" rx="2" fill="#b45309" />
                  <rect x="776" y="310" width="7" height="14" fill="#92400e" />
                  <rect x="850" y="310" width="7" height="14" fill="#92400e" />

                  {/* Yellow Patchcord: Roset -> Modem */}
                  {simState.patchcordPlugged ? (
                    <g>
                      <path
                        d="M 734 272 C 734 294, 774 300, 804 294"
                        fill="none"
                        stroke="#eab308"
                        strokeWidth="2.8"
                        strokeLinecap="round"
                      />
                      {hasLightToOnt && (
                        <path
                          d="M 734 272 C 734 294, 774 300, 804 294"
                          fill="none"
                          stroke="#0284c7"
                          strokeWidth="1.6"
                          className="fiber-flow-down"
                        />
                      )}
                    </g>
                  ) : (
                    <g>
                      {/* Hanging unplugged patchcord */}
                      <path
                        d="M 734 272 C 734 296, 744 308, 756 312"
                        fill="none"
                        stroke="#eab308"
                        strokeWidth="2.8"
                        strokeLinecap="round"
                      />
                      <rect x="754" y="308" width="9" height="6" rx="1" fill="#16a34a" />
                      <text x="756" y="324" textAnchor="middle" fontSize="8" fontWeight="700" fill="#dc2626">
                        Terlepas!
                      </text>
                    </g>
                  )}

                  {/* Modem Wi-Fi (ONT) on Desk */}
                  <g transform="translate(788, 266)">
                    {/* Antennas */}
                    <line x1="12" y1="0" x2="8" y2="-16" stroke="#475569" strokeWidth="2.5" strokeLinecap="round" />
                    <line x1="52" y1="0" x2="56" y2="-16" stroke="#475569" strokeWidth="2.5" strokeLinecap="round" />
                    {/* Wi-Fi Waves when online */}
                    {(evalResult.ontStatus === 'online' || evalResult.ontStatus === 'weak') && (
                      <g fill="none" stroke="#0284c7" strokeWidth="1.5" strokeLinecap="round">
                        <path d="M 24 -12 Q 32 -18 40 -12" />
                        <path d="M 19 -18 Q 32 -27 45 -18" opacity="0.65" />
                      </g>
                    )}
                    {/* Modem Body */}
                    <rect width="64" height="36" rx="4" fill="#ffffff" stroke="#475569" strokeWidth="1.4" />
                    <text x="32" y="13" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#0f172a" fontFamily="IBM Plex Mono, monospace">
                      ONT Wi-Fi
                    </text>
                    {/* Mini LEDs */}
                    <circle cx="14" cy="23" r="2.5" fill="#10b981" />
                    <circle
                      cx="26"
                      cy="23"
                      r="2.5"
                      fill={evalResult.ontStatus === 'online' ? '#10b981' : evalResult.ontStatus === 'weak' ? '#d97706' : '#cbd5e1'}
                    />
                    <circle
                      cx="38"
                      cy="23"
                      r="2.5"
                      fill={evalResult.ontStatus === 'los' ? '#dc2626' : '#cbd5e1'}
                    />
                    <circle
                      cx="50"
                      cy="23"
                      r="2.5"
                      fill={evalResult.ontStatus === 'online' || evalResult.ontStatus === 'weak' ? '#10b981' : '#cbd5e1'}
                    />
                    {/* Green PON Port on bottom left */}
                    <rect x="14" y="29" width="10" height="7" rx="1" fill="#16a34a" />
                  </g>
                </g>

                {/* ================= CLICKABLE 5 OPM PORT HOTSPOTS ================= */}
                {(
                  [
                    { id: 'olt-port', cx: 118, cy: 164, title: 'Ukur Port OLT' },
                    { id: 'odc-out', cx: 308, cy: 260, title: 'Ukur Lemari ODC' },
                    { id: 'odp-port', cx: 529, cy: 180, title: 'Ukur Kotak ODP' },
                    { id: 'roset-out', cx: 734, cy: 268, title: 'Ukur Roset Rumah' },
                    { id: 'ont-in', cx: 807, cy: 298, title: 'Ukur Masuk ONT' },
                  ] as const
                ).map((spot) => {
                  const isActive = simState.testPoint === spot.id;
                  return (
                    <g
                      key={spot.id}
                      onClick={() => onUpdateSim({ testPoint: spot.id })}
                      className="cursor-pointer"
                      role="button"
                      tabIndex={0}
                      aria-label={spot.title}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          onUpdateSim({ testPoint: spot.id });
                        }
                      }}
                    >
                      <circle
                        cx={spot.cx}
                        cy={spot.cy}
                        r={isActive ? 15 : 11}
                        fill={isActive ? '#fef08a' : '#ffffff'}
                        fillOpacity={isActive ? 0.55 : 0.25}
                        stroke={isActive ? '#ca8a04' : '#0284c7'}
                        strokeWidth={isActive ? 2.2 : 1.4}
                        strokeDasharray={isActive ? undefined : '3 2'}
                      />
                    </g>
                  );
                })}

                {/* ================= ACTIVE OPM PROBE OVERLAY ================= */}
                <g>
                  {/* Probe Wire & Tip */}
                  <line
                    x1={probeCoord.x}
                    y1={probeCoord.y}
                    x2={probeCoord.labelX}
                    y2={probeCoord.labelY + 24}
                    stroke="#ca8a04"
                    strokeWidth="2.5"
                  />
                  <circle cx={probeCoord.x} cy={probeCoord.y} r="4" fill="#ca8a04" stroke="#ffffff" strokeWidth="1.2" />

                  {/* Floating OPM Probe Tag */}
                  <g transform={`translate(${probeCoord.labelX - 54}, ${probeCoord.labelY})`}>
                    <rect
                      width="108"
                      height="28"
                      rx="5"
                      fill="#0f172a"
                      stroke={
                        evalResult.opmSignalGrade === 'good'
                          ? '#10b981'
                          : evalResult.opmSignalGrade === 'warn'
                          ? '#f59e0b'
                          : '#ef4444'
                      }
                      strokeWidth="1.8"
                    />
                    <text x="54" y="11" textAnchor="middle" fontSize="7.5" fill="#94a3b8" fontFamily="Plus Jakarta Sans, sans-serif">
                      Titik Ukur OPM
                    </text>
                    <text
                      x="54"
                      y="22"
                      textAnchor="middle"
                      fontSize="9.5"
                      fontWeight="700"
                      fill="#ffffff"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      {evalResult.activeOpmDbm < -40 ? 'Lo (Putus)' : formatDbm(evalResult.activeOpmDbm)}
                    </text>
                  </g>
                </g>
              </svg>
            </div>
          </div>

          {/* 5-Button Probe Selector Bar */}
          <div>
            <div className="text-xs font-medium text-slate-600 mb-2">
              Pindahkan Kabel Ukur OPM ke Titik Berikut (Urutan Pencarian Gangguan):
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2" role="tablist" aria-label="Titik pengukuran OPM">
              {OPM_TEST_POINTS.map((pt) => {
                const isSelected = simState.testPoint === pt.id;
                const reading = evalResult.pointReadingsDbm[pt.id];
                const isLow = reading < -35 || (pt.id === 'ont-in' && !simState.patchcordPlugged);
                return (
                  <button
                    key={pt.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => onUpdateSim({ testPoint: pt.id })}
                    className={`p-2.5 rounded-lg border text-left transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-amber-50 border-amber-500 text-slate-900'
                        : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    <div className="text-xs font-semibold text-slate-900 truncate">{pt.shortLabel}</div>
                    <div
                      className={`mt-1 text-xs font-mono font-semibold tabular-nums ${
                        isLow ? 'text-rose-700' : 'text-sky-700'
                      }`}
                    >
                      {isLow ? 'Lo (Putus)' : formatDbm(reading)}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Zone: Handheld OPM Instrument + Realistic ONT Front Panel + Field Actions */}
        <aside
          aria-label="Alat ukur OPM, panel modem, dan tindakan teknisi"
          className="lg:col-span-4 space-y-4"
        >
          {/* 1. Digital Handheld OPM Instrument */}
          <div className="bg-slate-900 text-white border border-slate-800 rounded-xl p-4">
            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2">
                <Gauge className="w-4 h-4 text-amber-400" aria-hidden="true" />
                <span className="text-xs font-semibold tracking-wide text-slate-200">
                  Optical Power Meter (OPM)
                </span>
              </div>
              <span className="text-[11px] font-mono text-slate-400">1490 nm</span>
            </div>

            {/* LCD Screen */}
            <div className="bg-emerald-950/90 border border-emerald-800/80 rounded-lg p-3.5">
              <div className="text-[11px] text-emerald-300/90 truncate">
                Titik: {evalResult.activePointMeta.locationName}
              </div>
              <div className="mt-1.5 flex items-baseline justify-between gap-2">
                <div className="font-mono text-2xl sm:text-3xl font-bold tabular-nums tracking-tight text-emerald-100">
                  {evalResult.activeOpmDbm < -40 ||
                  (simState.testPoint === 'ont-in' && !simState.patchcordPlugged)
                    ? 'Lo'
                    : evalResult.activeOpmDbm > 0
                    ? `+${evalResult.activeOpmDbm.toFixed(2)}`
                    : evalResult.activeOpmDbm.toFixed(2)}
                  <span className="text-sm font-medium text-emerald-300 ml-1.5">dBm</span>
                </div>
                <span className="text-[11px] font-mono text-emerald-300/80 whitespace-nowrap">
                  {evalResult.activePointMeta.connectorKind}
                </span>
              </div>

              <div className="mt-2.5 pt-2 border-t border-emerald-800/60 flex items-center justify-between gap-2 text-xs">
                <span
                  className={`font-semibold inline-flex items-center gap-1.5 ${
                    evalResult.opmSignalGrade === 'good'
                      ? 'text-emerald-300'
                      : evalResult.opmSignalGrade === 'warn'
                      ? 'text-amber-300'
                      : 'text-rose-300'
                  }`}
                >
                  {evalResult.opmSignalGrade === 'good' ? (
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  ) : (
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  )}
                  {evalResult.opmStatusText}
                </span>
              </div>
            </div>

            <div className="mt-2.5 text-[11px] text-slate-400">
              Standar normal di titik ini: <span className="font-mono text-slate-200">{evalResult.activePointMeta.expectedRange}</span>
            </div>
          </div>

          {/* 2. Realistic Home ONT Router Front Panel */}
          <div className="bg-white border border-slate-200 rounded-xl p-4">
            <div className="flex items-center justify-between gap-2 mb-3">
              <h2 className="text-sm font-semibold text-slate-900">
                Panel Lampu Modem Rumah (ONT)
              </h2>
              <span className="text-xs font-mono tabular-nums text-slate-600">
                Rx: {evalResult.ontRxDbm < -40 ? 'Lo' : formatDbm(evalResult.ontRxDbm)}
              </span>
            </div>

            {/* Physical Modem Front Faceplate */}
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-3">
              <div className="grid grid-cols-5 gap-2 text-center">
                {[
                  { name: 'POWER', active: true, color: 'bg-emerald-500 border-emerald-600' },
                  {
                    name: 'PON',
                    active: evalResult.ontStatus === 'online' || evalResult.ontStatus === 'weak',
                    color:
                      evalResult.ontStatus === 'weak'
                        ? 'bg-amber-500 border-amber-600'
                        : 'bg-emerald-500 border-emerald-600',
                  },
                  {
                    name: 'LOS',
                    active: evalResult.ontStatus === 'los',
                    color: 'bg-rose-600 border-rose-700 ring-4 ring-rose-200',
                  },
                  {
                    name: 'LAN',
                    active: evalResult.ontStatus === 'online' || evalResult.ontStatus === 'weak',
                    color: 'bg-emerald-500 border-emerald-600',
                  },
                  {
                    name: 'WLAN',
                    active: evalResult.ontStatus === 'online' || evalResult.ontStatus === 'weak',
                    color: 'bg-emerald-500 border-emerald-600',
                  },
                ].map((led) => (
                  <div key={led.name} className="flex flex-col items-center gap-1.5">
                    <span
                      className={`w-3.5 h-3.5 rounded-full border ${
                        led.active ? led.color : 'bg-slate-200 border-slate-300'
                      }`}
                    />
                    <span className="text-[10px] font-mono font-semibold text-slate-700">
                      {led.name}
                    </span>
                  </div>
                ))}
              </div>

              <div
                className={`mt-3 pt-2.5 border-t border-slate-200 flex items-center justify-center gap-1.5 text-xs font-semibold ${
                  evalResult.ontStatus === 'online'
                    ? 'text-emerald-700'
                    : evalResult.ontStatus === 'weak'
                    ? 'text-amber-700'
                    : 'text-rose-700'
                }`}
              >
                {evalResult.ontStatus === 'online' ? (
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                ) : (
                  <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                )}
                <span>{evalResult.ontLedLabel}</span>
              </div>
            </div>
          </div>

          {/* 3. Physical Technician Field Actions */}
          <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-semibold text-slate-900 inline-flex items-center gap-1.5">
                <Wrench className="w-4 h-4 text-sky-700" aria-hidden="true" />
                Tindakan Praktik Teknisi
              </h2>
              <span className="text-xs text-slate-500 tabular-nums">
                {evalResult.activeFaultCount === 0
                  ? 'Semua Normal'
                  : `${evalResult.activeFaultCount} Gangguan`}
              </span>
            </div>

            <div className="space-y-2">
              <button
                type="button"
                onClick={() => onUpdateSim({ distCableCut: !simState.distCableCut })}
                className={`w-full px-3 py-2 rounded-lg border text-left flex items-center justify-between gap-2 text-xs transition-colors cursor-pointer ${
                  simState.distCableCut
                    ? 'bg-rose-50 border-rose-300 text-rose-900'
                    : 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-slate-100'
                }`}
              >
                <span>
                  <strong className="block font-semibold">Kabel Tiang (ODC → ODP)</strong>
                  <span className="text-slate-500">
                    {simState.distCableCut ? 'Putus di udara' : 'Tersambung rapi'}
                  </span>
                </span>
                <span className="font-semibold text-sky-700 whitespace-nowrap shrink-0">
                  {simState.distCableCut ? 'Sambung (Splice)' : 'Simulasi Putus'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => onUpdateSim({ odpConnectorDirty: !simState.odpConnectorDirty })}
                className={`w-full px-3 py-2 rounded-lg border text-left flex items-center justify-between gap-2 text-xs transition-colors cursor-pointer ${
                  simState.odpConnectorDirty
                    ? 'bg-amber-50 border-amber-300 text-amber-900'
                    : 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-slate-100'
                }`}
              >
                <span>
                  <strong className="block font-semibold">Konektor Hijau di Kotak ODP</strong>
                  <span className="text-slate-500">
                    {simState.odpConnectorDirty ? 'Berdebu (-5.5 dB)' : 'Bersih (SC/APC)'}
                  </span>
                </span>
                <span className="inline-flex items-center gap-1 font-semibold text-sky-700 whitespace-nowrap shrink-0">
                  <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                  {simState.odpConnectorDirty ? 'Bersihkan Port' : 'Kotori Debu'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => onUpdateSim({ dropCableBent: !simState.dropCableBent })}
                className={`w-full px-3 py-2 rounded-lg border text-left flex items-center justify-between gap-2 text-xs transition-colors cursor-pointer ${
                  simState.dropCableBent
                    ? 'bg-amber-50 border-amber-300 text-amber-900'
                    : 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-slate-100'
                }`}
              >
                <span>
                  <strong className="block font-semibold">Kabel Drop di Sudut Dinding</strong>
                  <span className="text-slate-500">
                    {simState.dropCableBent ? 'Tertekuk tajam (-7.5 dB)' : 'Melengkung aman'}
                  </span>
                </span>
                <span className="font-semibold text-sky-700 whitespace-nowrap shrink-0">
                  {simState.dropCableBent ? 'Luruskan Kabel' : 'Tekuk Tajam'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => onUpdateSim({ patchcordPlugged: !simState.patchcordPlugged })}
                className={`w-full px-3 py-2 rounded-lg border text-left flex items-center justify-between gap-2 text-xs transition-colors cursor-pointer ${
                  !simState.patchcordPlugged
                    ? 'bg-rose-50 border-rose-300 text-rose-900'
                    : 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-slate-100'
                }`}
              >
                <span>
                  <strong className="block font-semibold">Patchcord Kuning ke Modem</strong>
                  <span className="text-slate-500">
                    {simState.patchcordPlugged ? 'Tercolok ke port PON' : 'Terlepas dari modem'}
                  </span>
                </span>
                <span className="inline-flex items-center gap-1 font-semibold text-sky-700 whitespace-nowrap shrink-0">
                  <PlugZap className="w-3.5 h-3.5" aria-hidden="true" />
                  {simState.patchcordPlugged ? 'Cabut Kabel' : 'Pasang ke ONT'}
                </span>
              </button>
            </div>

            {/* Diagnostic Hint Box */}
            <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-700 leading-relaxed">
              <strong className="block text-slate-900 mb-0.5">Catatan Hasil Pengukuran:</strong>
              {evalResult.diagnosisHint}
            </div>
          </div>
        </aside>
      </div>
      </div>
    </section>
  );
}
