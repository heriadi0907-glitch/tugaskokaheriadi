import {
  AlertTriangle,
  CheckCircle2,
  MapPin,
  Pause,
  Play,
  RotateCcw,
  SkipForward,
  SlidersHorizontal,
  Wrench,
} from 'lucide-react';
import {
  FAULT_SCENARIOS,
  SCHEMATIC_NODES,
  STUDENT_PRESETS,
  StudentScenarioPreset,
} from '../data/ftthData';
import {
  FaultScenarioId,
  LinkBudgetInput,
  LinkBudgetResult,
  SplitterRatio,
} from '../utils/ftthPhysics';

export type DeckTabId = 'inspector' | 'parameters';

export const SCHEMATIC_NODE_ORDER = [
  { id: 'olt', title: 'OLT', subtitle: 'Kantor ISP', cascadeIndex: 0 },
  { id: 'odf', title: 'ODF', subtitle: 'Rak Sentral', cascadeIndex: 1 },
  { id: 'feeder', title: 'Feeder', subtitle: 'Kabel Utama', cascadeIndex: 2 },
  { id: 'odc', title: 'ODC', subtitle: 'Lemari Jalan', cascadeIndex: 3 },
  { id: 'distribusi', title: 'Distribusi', subtitle: 'Kabel Tiang', cascadeIndex: 4 },
  { id: 'odp', title: 'ODP', subtitle: 'Kotak Tiang', cascadeIndex: 5 },
  { id: 'drop', title: 'Drop', subtitle: 'Kabel Rumah', cascadeIndex: 6 },
  { id: 'ont', title: 'ONT', subtitle: 'Modem Wi-Fi', cascadeIndex: 6 },
] as const;

interface FtthSchematicStageProps {
  selectedNodeId: string;
  onSelectNode: (nodeId: string) => void;
  activePresetId: string;
  onApplyPreset: (preset: StudentScenarioPreset) => void;
  linkInput: LinkBudgetInput;
  onChangeInput: (patch: Partial<LinkBudgetInput>) => void;
  onResetAll: () => void;
  linkResult: LinkBudgetResult;
  deckTab: DeckTabId;
  onChangeDeckTab: (tab: DeckTabId) => void;
  isTracing: boolean;
  onToggleTrace: () => void;
  onStepForward: () => void;
}

export default function FtthSchematicStage({
  selectedNodeId,
  onSelectNode,
  activePresetId,
  onApplyPreset,
  linkInput,
  onChangeInput,
  onResetAll,
  linkResult,
  deckTab,
  onChangeDeckTab,
  isTracing,
  onToggleTrace,
  onStepForward,
}: FtthSchematicStageProps) {
  const activeNode = SCHEMATIC_NODES[selectedNodeId] ?? SCHEMATIC_NODES.olt;
  const activeFault =
    FAULT_SCENARIOS.find((f) => f.id === linkInput.faultScenario) ?? FAULT_SCENARIOS[0];

  const getPowerForNode = (nodeId: string): number => {
    const mapIndex: Record<string, number> = {
      olt: 0,
      odf: 1,
      feeder: 2,
      odc: 3,
      distribusi: 4,
      odp: 5,
      drop: 6,
      ont: 6,
    };
    const idx = mapIndex[nodeId] ?? 0;
    return linkResult.cascade[idx]?.powerDbm ?? 0;
  };

  const isCutAtDist = linkInput.faultScenario === 'fiber-cut-dist';
  const isFaultAtOdp = linkInput.faultScenario === 'dirty-connector';
  const isFaultAtDrop = linkInput.faultScenario === 'macrobend-drop';

  const selectedIdx = SCHEMATIC_NODE_ORDER.findIndex((n) => n.id === selectedNodeId);

  const friendlyStatusText =
    linkResult.status === 'nominal'
      ? 'Sinyal Bagus (Siap Pakai)'
      : linkResult.status === 'warning'
      ? 'Sinyal Lemah (Hati-hati)'
      : linkResult.status === 'overload'
      ? 'Sinyal Terlalu Kuat'
      : 'Sinyal Terputus (LOS)';

  return (
    <section id="topologi" className="py-10 lg:py-12 bg-slate-50 border-b border-slate-200 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Friendly Intro & Step-by-Step Controls */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-5">
          <div>
            <p className="text-xs font-medium text-sky-700 mb-0.5">
              Topologi End-to-End · Jaringan Akses Fiber Optik
            </p>
            <h2
              className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              01. Skema Topologi 8 Titik FTTH (OLT ke ONT)
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onToggleTrace}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isTracing ? (
                <>
                  <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                  Jeda Alur
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5" aria-hidden="true" />
                  Putar Alur 1–8
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onStepForward}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <SkipForward className="w-3.5 h-3.5" aria-hidden="true" />
              Tahap Berikutnya
            </button>

            <button
              type="button"
              onClick={onResetAll}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-600 bg-white border border-slate-200 hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              Ulangi
            </button>
          </div>
        </div>

        {/* Two-Zone Learning Workbench */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Left Interactive Schematic Diagram */}
          <div
            className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-4 sm:p-5 space-y-4"
            data-testid="ftth-schematic-stage"
          >
            {/* Simple Scenario Selector */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3.5 border-b border-slate-100">
              <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Pilih contoh ukuran area">
                <span className="text-xs font-medium text-slate-500 mr-1">Contoh Area:</span>
                {STUDENT_PRESETS.map((preset) => {
                  const isActive = activePresetId === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => onApplyPreset(preset)}
                      className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'bg-sky-700 text-white'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>

              <div className="text-xs text-slate-500">
                Klik angka <strong className="text-slate-700">1–8</strong> untuk melihat penjelasannya
              </div>
            </div>

            {/* Interactive SVG Path Diagram */}
            <div className="overflow-x-auto pb-1">
              <div className="min-w-[660px]">
                <div className="grid grid-cols-8 gap-2 mb-2 text-[11px] font-medium text-slate-600 text-center">
                  <div className="col-span-2 bg-slate-50 py-1 rounded border border-slate-100">
                    1. Kantor ISP
                  </div>
                  <div className="col-span-3 bg-slate-50 py-1 rounded border border-slate-100">
                    2. Jalan Raya &amp; Tiang
                  </div>
                  <div className="col-span-3 bg-slate-50 py-1 rounded border border-slate-100">
                    3. Masuk Rumah Pelanggan
                  </div>
                </div>

                <svg
                  viewBox="0 0 800 185"
                  className="w-full h-auto block mb-3"
                  role="img"
                  aria-label="Skema alur cahaya internet FTTH dari kantor ISP ke modem rumah"
                >
                  <defs>
                    <pattern id="ftthGridStudent" width="20" height="20" patternUnits="userSpaceOnUse">
                      <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#f1f5f9" strokeWidth="1" />
                    </pattern>
                  </defs>
                  <rect width="800" height="185" fill="url(#ftthGridStudent)" rx="8" />

                  {/* Branching visualization showing 1 cable splits to many homes */}
                  <path
                    d="M 350 76 C 390 76, 405 142, 445 142 L 512 142"
                    fill="none"
                    stroke="#cbd5e1"
                    strokeWidth="1.75"
                    strokeDasharray="4 4"
                  />
                  <rect x="514" y="129" width="84" height="24" rx="4" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
                  <text x="556" y="145" textAnchor="middle" fontSize="9.5" fill="#64748b" fontFamily="Plus Jakarta Sans, sans-serif">
                    Ke Gang Lain
                  </text>

                  <path
                    d="M 550 76 C 585 76, 600 22, 645 22 L 696 22"
                    fill="none"
                    stroke="#cbd5e1"
                    strokeWidth="1.75"
                    strokeDasharray="4 4"
                  />
                  <rect x="698" y="10" width="82" height="22" rx="4" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
                  <text x="739" y="25" textAnchor="middle" fontSize="9.5" fill="#64748b" fontFamily="Plus Jakarta Sans, sans-serif">
                    Rumah Tetangga
                  </text>

                  {/* Base Fiber Cable */}
                  <line x1="50" y1="76" x2="350" y2="76" stroke="#e2e8f0" strokeWidth="6" strokeLinecap="round" />
                  <line
                    x1="350"
                    y1="76"
                    x2="550"
                    y2="76"
                    stroke={isCutAtDist ? '#fecdd3' : '#e2e8f0'}
                    strokeWidth="6"
                    strokeLinecap="round"
                  />
                  <line
                    x1="550"
                    y1="76"
                    x2="750"
                    y2="76"
                    stroke={isCutAtDist || isFaultAtDrop ? '#fecdd3' : '#e2e8f0'}
                    strokeWidth="6"
                    strokeLinecap="round"
                  />

                  {/* Highlight Traced Path up to Selected Node */}
                  {selectedIdx > 0 && (
                    <line
                      x1="50"
                      y1="76"
                      x2={Math.min(isCutAtDist ? 350 : 750, 50 + selectedIdx * 100)}
                      y2="76"
                      stroke="#bae6fd"
                      strokeWidth="6"
                      strokeLinecap="round"
                    />
                  )}

                  {/* Light Signal Flow Animation */}
                  <line x1="50" y1="73" x2="350" y2="73" stroke="#0284c7" strokeWidth="2.5" className="fiber-flow-down" />
                  {!isCutAtDist && (
                    <>
                      <line
                        x1="350"
                        y1="73"
                        x2="550"
                        y2="73"
                        stroke={isFaultAtOdp ? '#d97706' : '#0284c7'}
                        strokeWidth="2.5"
                        className="fiber-flow-down"
                      />
                      <line
                        x1="550"
                        y1="73"
                        x2="750"
                        y2="73"
                        stroke={isFaultAtDrop || isFaultAtOdp ? '#d97706' : '#0284c7'}
                        strokeWidth={isFaultAtDrop ? '1.6' : '2.5'}
                        className="fiber-flow-down"
                      />
                      <line
                        x1="50"
                        y1="80"
                        x2="750"
                        y2="80"
                        stroke={isFaultAtDrop || isFaultAtOdp ? '#b45309' : '#d97706'}
                        strokeWidth="1.8"
                        className="fiber-flow-up"
                      />
                    </>
                  )}

                  {/* Fault Marker */}
                  {isCutAtDist && (
                    <g transform="translate(400, 76)">
                      <circle r="11" fill="#dc2626" />
                      <path d="M-3.5 -3.5 L3.5 3.5 M3.5 -3.5 L-3.5 3.5" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
                      <text y="23" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#dc2626">
                        Kabel Putus
                      </text>
                    </g>
                  )}
                  {isFaultAtOdp && (
                    <text x="550" y="114" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#d97706">
                      Konektor Berdebu
                    </text>
                  )}
                  {isFaultAtDrop && (
                    <text x="650" y="114" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#d97706">
                      Kabel Tertekuk
                    </text>
                  )}

                  {/* Modem Lampu Indikator Box */}
                  <g transform="translate(684, 134)">
                    <rect
                      width="102"
                      height="38"
                      rx="5"
                      fill="#ffffff"
                      stroke={linkResult.status === 'critical' ? '#fca5a5' : '#cbd5e1'}
                      strokeWidth="1.2"
                    />
                    <text x="8" y="14" fontSize="8" fontWeight="600" fill="#64748b" fontFamily="Plus Jakarta Sans, sans-serif">
                      Lampu Modem
                    </text>
                    <circle
                      cx="14"
                      cy="26"
                      r="3.5"
                      fill={
                        linkResult.status === 'nominal'
                          ? '#059669'
                          : linkResult.status === 'warning'
                          ? '#d97706'
                          : '#dc2626'
                      }
                    />
                    <text x="23" y="29" fontSize="9.5" fontWeight="600" fill="#0f172a" fontFamily="IBM Plex Mono, monospace">
                      {linkResult.status === 'nominal'
                        ? 'PON HIJAU'
                        : linkResult.status === 'warning'
                        ? 'LEMAH'
                        : linkResult.status === 'overload'
                        ? 'TERLALU KUAT'
                        : 'LOS MERAH'}
                    </text>
                  </g>

                  {/* 1-8 Node Anchors */}
                  {SCHEMATIC_NODE_ORDER.map((node, idx) => {
                    const cx = 50 + idx * 100;
                    const cy = 76;
                    const isSelected = selectedNodeId === node.id;
                    const nodePower = getPowerForNode(node.id);
                    const isFaulted =
                      (isCutAtDist && idx >= 4) ||
                      (isFaultAtOdp && idx >= 5) ||
                      (isFaultAtDrop && idx >= 6);

                    return (
                      <g
                        key={node.id}
                        transform={`translate(${cx}, ${cy})`}
                        onClick={() => onSelectNode(node.id)}
                        className="cursor-pointer"
                      >
                        {isSelected && (
                          <circle r="23" fill="none" stroke="#0284c7" strokeWidth="1.5" strokeOpacity="0.35" />
                        )}
                        <circle
                          r={isSelected ? 18 : 15}
                          fill={isSelected ? '#0369a1' : isFaulted ? '#fef2f2' : '#ffffff'}
                          stroke={isSelected ? '#0369a1' : isFaulted ? '#dc2626' : '#0284c7'}
                          strokeWidth={isSelected ? 2.5 : 1.75}
                        />
                        <text
                          y="4"
                          textAnchor="middle"
                          fontSize="10"
                          fontWeight="600"
                          fill={isSelected ? '#ffffff' : isFaulted ? '#991b1b' : '#0f172a'}
                          fontFamily="IBM Plex Mono, monospace"
                        >
                          {idx + 1}
                        </text>
                        <text y="-25" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#0f172a">
                          {node.title}
                        </text>
                        <text
                          y="34"
                          textAnchor="middle"
                          fontSize="9.5"
                          fill={isFaulted ? '#dc2626' : '#475569'}
                          fontFamily="IBM Plex Mono, monospace"
                        >
                          {nodePower > 0 ? `+${nodePower.toFixed(1)}` : nodePower.toFixed(1)} dBm
                        </text>
                      </g>
                    );
                  })}
                </svg>

                {/* Clickable 8-Step Student Tabs */}
                <div className="grid grid-cols-8 gap-1.5" role="tablist" aria-label="Pilih titik alur FTTH">
                  {SCHEMATIC_NODE_ORDER.map((node, idx) => {
                    const isSelected = selectedNodeId === node.id;
                    const powerVal = getPowerForNode(node.id);
                    return (
                      <button
                        key={node.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => onSelectNode(node.id)}
                        className={`p-2 rounded-lg border text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700 ${
                          isSelected
                            ? 'bg-sky-50 border-sky-600 text-slate-900'
                            : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                        }`}
                      >
                        <div className="text-[10px] font-mono text-slate-500 tabular-nums">
                          Tahap {idx + 1}
                        </div>
                        <div className="text-xs font-semibold text-slate-900 truncate">
                          {node.title}
                        </div>
                        <div className="text-[10.5px] text-slate-500 truncate">{node.subtitle}</div>
                        <div className="mt-1 text-[10.5px] font-mono font-medium text-sky-700 tabular-nums">
                          {powerVal > 0 ? `+${powerVal.toFixed(1)}` : powerVal.toFixed(1)} dBm
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Simple Fault Simulation Buttons */}
            <div className="pt-3.5 border-t border-slate-100 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Simulasi masalah lapangan">
                <span className="text-xs font-medium text-slate-500 mr-0.5">Coba Masalah:</span>
                {FAULT_SCENARIOS.map((fault) => {
                  const isActive = linkInput.faultScenario === fault.id;
                  return (
                    <button
                      key={fault.id}
                      type="button"
                      onClick={() => onChangeInput({ faultScenario: fault.id as FaultScenarioId })}
                      className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? fault.id === 'normal'
                            ? 'bg-emerald-700 text-white'
                            : 'bg-rose-700 text-white'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {fault.shortLabel}
                    </button>
                  );
                })}
              </div>

              <div className="text-xs font-mono tabular-nums text-slate-600 shrink-0 whitespace-nowrap">
                {linkResult.totalSplitRatio} Rumah ·{' '}
                <strong
                  className={`whitespace-nowrap ${
                    linkResult.status === 'nominal'
                      ? 'text-emerald-700'
                      : linkResult.status === 'warning'
                      ? 'text-amber-700'
                      : 'text-rose-700'
                  }`}
                >
                  {linkResult.ontRxDbm > 0 ? `+${linkResult.ontRxDbm.toFixed(2)}` : linkResult.ontRxDbm.toFixed(2)} dBm
                </strong>
              </div>
            </div>
          </div>

          {/* Right Student-Friendly Explanation & Sandbox Panel */}
          <aside
            aria-label="Penjelasan tahap dan pengatur simulasi"
            className="lg:col-span-4 bg-white border border-slate-200 rounded-xl overflow-hidden"
          >
            <div className="p-2 bg-slate-50 border-b border-slate-200 grid grid-cols-2 gap-1" role="tablist" aria-label="Mode panel belajar">
              <button
                type="button"
                role="tab"
                aria-selected={deckTab === 'inspector'}
                onClick={() => onChangeDeckTab('inspector')}
                className={`py-2 px-3 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  deckTab === 'inspector'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Penjelasan ({activeNode.shortName})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={deckTab === 'parameters'}
                onClick={() => onChangeDeckTab('parameters')}
                className={`inline-flex items-center justify-center gap-1.5 py-2 px-3 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  deckTab === 'parameters'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
                Coba Atur Sendiri
              </button>
            </div>

            {deckTab === 'inspector' ? (
              <div className="p-5 space-y-4">
                <div>
                  <p className="text-xs font-medium text-sky-700 mb-0.5">
                    {activeNode.segment} <span aria-hidden="true">·</span> {activeNode.fullName}
                  </p>
                  <h2 className="font-display text-xl font-bold text-slate-900">
                    {activeNode.simpleName}
                  </h2>
                  <p className="mt-1.5 text-sm text-slate-700 leading-relaxed">
                    {activeNode.roleSummary}
                  </p>
                </div>

                {/* Clear Signal Quality Readout */}
                <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs text-slate-600">Sinyal di Titik Ini</span>
                    <span className="font-mono text-lg font-bold text-slate-900 tabular-nums">
                      {getPowerForNode(activeNode.id) > 0
                        ? `+${getPowerForNode(activeNode.id).toFixed(2)}`
                        : getPowerForNode(activeNode.id).toFixed(2)}{' '}
                      dBm
                    </span>
                  </div>
                  <div className="pt-2 border-t border-slate-200 flex items-center justify-between gap-2">
                    <span className="text-xs text-slate-600">Kondisi di Modem Rumah</span>
                    <span
                      className={`inline-flex items-center gap-1 text-xs font-semibold ${
                        linkResult.status === 'nominal'
                          ? 'text-emerald-700'
                          : linkResult.status === 'warning'
                          ? 'text-amber-700'
                          : 'text-rose-700'
                      }`}
                    >
                      {linkResult.status === 'nominal' ? (
                        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      {friendlyStatusText}
                    </span>
                  </div>
                </div>

                {/* Real-World Appearance */}
                <div className="text-xs space-y-1">
                  <div className="font-semibold text-slate-900 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-sky-700" aria-hidden="true" />
                    Bentuknya di Lapangan
                  </div>
                  <p className="text-slate-600 leading-relaxed">{activeNode.realWorldLook}</p>
                </div>

                {/* Key Info */}
                <div className="space-y-2 text-xs pt-2 border-t border-slate-100">
                  <div>
                    <span className="text-slate-500 block">Pengaruh terhadap Kekuatan Sinyal</span>
                    <span className="font-mono font-medium text-slate-900">{activeNode.typicalLoss}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Jenis Sambungan / Colokan</span>
                    <span className="font-medium text-slate-800">{activeNode.connectorType}</span>
                  </div>
                </div>

                {linkInput.faultScenario !== 'normal' ? (
                  <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 space-y-1">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-rose-800">
                      <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      Masalah Aktif: {activeFault.label}
                    </div>
                    <p className="text-xs text-rose-900 leading-relaxed">
                      {activeFault.diagnosticNote}
                    </p>
                  </div>
                ) : (
                  <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 space-y-1">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-800">
                      <Wrench className="w-3.5 h-3.5 text-slate-600 shrink-0" aria-hidden="true" />
                      Tips Praktik Siswa SMK
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {activeNode.maintenanceTip}
                    </p>
                  </div>
                )}
              </div>
            ) : (
              /* Tab 2: Simple Interactive Controls for Students */
              <div className="p-5 space-y-4">
                <p className="text-xs text-slate-600 leading-relaxed">
                  Geser ukuran jarak dan jumlah cabang di bawah ini untuk melihat kapan sinyal di modem rumah tetap bagus atau mulai melemah.
                </p>

                <div className="space-y-3.5">
                  <div>
                    <div className="flex items-center justify-between text-xs mb-1">
                      <label htmlFor="slider-feeder" className="font-medium text-slate-800">
                        Jarak Kantor ISP ke Perumahan (Feeder)
                      </label>
                      <span className="font-mono font-semibold text-sky-700 tabular-nums">
                        {linkInput.feederKm.toFixed(1)} km
                      </span>
                    </div>
                    <input
                      id="slider-feeder"
                      type="range"
                      min={0.5}
                      max={15}
                      step={0.5}
                      value={linkInput.feederKm}
                      onChange={(e) => onChangeInput({ feederKm: parseFloat(e.target.value) })}
                      className="w-full accent-sky-700 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-xs mb-1">
                      <label htmlFor="slider-dist" className="font-medium text-slate-800">
                        Jarak Lemari Jalan ke Tiang Rumah
                      </label>
                      <span className="font-mono font-semibold text-sky-700 tabular-nums">
                        {linkInput.distributionKm.toFixed(1)} km
                      </span>
                    </div>
                    <input
                      id="slider-dist"
                      type="range"
                      min={0.1}
                      max={5}
                      step={0.1}
                      value={linkInput.distributionKm}
                      onChange={(e) => onChangeInput({ distributionKm: parseFloat(e.target.value) })}
                      className="w-full accent-sky-700 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-xs mb-1">
                      <label htmlFor="slider-drop" className="font-medium text-slate-800">
                        Panjang Kabel dari Tiang ke Rumah
                      </label>
                      <span className="font-mono font-semibold text-sky-700 tabular-nums">
                        {linkInput.dropMeters} meter
                      </span>
                    </div>
                    <input
                      id="slider-drop"
                      type="range"
                      min={20}
                      max={400}
                      step={10}
                      value={linkInput.dropMeters}
                      onChange={(e) => onChangeInput({ dropMeters: parseInt(e.target.value, 10) })}
                      className="w-full accent-sky-700 cursor-pointer"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-100">
                  <div>
                    <label htmlFor="select-s1" className="block text-xs font-medium text-slate-700 mb-1">
                      Cabang di ODC (Jalan)
                    </label>
                    <select
                      id="select-s1"
                      value={linkInput.splitterStage1}
                      onChange={(e) => onChangeInput({ splitterStage1: e.target.value as SplitterRatio })}
                      className="w-full px-2.5 py-1.5 text-xs font-mono text-slate-900 bg-slate-50 border border-slate-300 rounded-md"
                    >
                      <option value="1:2">1 jadi 2 jalur</option>
                      <option value="1:4">1 jadi 4 jalur</option>
                      <option value="1:8">1 jadi 8 jalur</option>
                      <option value="1:16">1 jadi 16 jalur</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="select-s2" className="block text-xs font-medium text-slate-700 mb-1">
                      Cabang di ODP (Tiang)
                    </label>
                    <select
                      id="select-s2"
                      value={linkInput.splitterStage2}
                      onChange={(e) => onChangeInput({ splitterStage2: e.target.value as SplitterRatio })}
                      className="w-full px-2.5 py-1.5 text-xs font-mono text-slate-900 bg-slate-50 border border-slate-300 rounded-md"
                    >
                      <option value="none">Tanpa Splitter</option>
                      <option value="1:4">1 jadi 4 rumah</option>
                      <option value="1:8">1 jadi 8 rumah</option>
                      <option value="1:16">1 jadi 16 rumah</option>
                    </select>
                  </div>
                </div>

                {/* Live Summary Feedback */}
                <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-600">Total Pelanggan Terbagi</span>
                    <span className="font-mono font-semibold text-slate-900">1 : {linkResult.totalSplitRatio} rumah</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-600">Hasil Sinyal di Modem</span>
                    <span
                      className={`font-mono font-bold ${
                        linkResult.status === 'nominal'
                          ? 'text-emerald-700'
                          : linkResult.status === 'warning'
                          ? 'text-amber-700'
                          : 'text-rose-700'
                      }`}
                    >
                      {linkResult.ontRxDbm.toFixed(2)} dBm ({friendlyStatusText})
                    </span>
                  </div>
                </div>
              </div>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}
