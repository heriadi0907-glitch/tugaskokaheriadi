import { useEffect, useMemo, useState } from 'react';
import Footer from './components/Footer';
import FtthSchematicStage, {
  DeckTabId,
  SCHEMATIC_NODE_ORDER,
} from './components/FtthSchematicStage';
import InteractiveReferenceDeck, {
  MaterSubTabId,
} from './components/InteractiveReferenceDeck';
import Navbar, { AppViewId } from './components/Navbar';
import RealisticFtthSimulator from './components/RealisticFtthSimulator';
import { STUDENT_PRESETS, StudentScenarioPreset } from './data/ftthData';
import {
  calculateLinkBudget,
  FaultScenarioId,
  LinkBudgetInput,
  PON_STANDARDS,
} from './utils/ftthPhysics';
import {
  DEFAULT_REALISTIC_SIM_STATE,
  evaluateRealisticSim,
  RealisticSimState,
} from './utils/ftthSimulation';

const DEFAULT_INPUT: LinkBudgetInput = {
  ponStandard: 'gpon-b-plus',
  oltTxDbm: 3.0,
  feederKm: 3.0,
  distributionKm: 1.0,
  dropMeters: 150,
  splitterStage1: '1:4',
  splitterStage2: '1:8',
  spliceCount: 4,
  connectorPairs: 4,
  safetyMarginDb: 2.0,
  faultScenario: 'normal',
};

const MYSTERY_CASES: Array<Partial<RealisticSimState>> = [
  {
    distCableCut: true,
    odpConnectorDirty: false,
    dropCableBent: false,
    patchcordPlugged: true,
    testPoint: 'ont-in',
  },
  {
    distCableCut: false,
    odpConnectorDirty: true,
    dropCableBent: false,
    patchcordPlugged: true,
    testPoint: 'ont-in',
  },
  {
    distCableCut: false,
    odpConnectorDirty: false,
    dropCableBent: true,
    patchcordPlugged: true,
    testPoint: 'ont-in',
  },
  {
    distCableCut: false,
    odpConnectorDirty: false,
    dropCableBent: false,
    patchcordPlugged: false,
    testPoint: 'ont-in',
  },
];

export default function App() {
  const [activeView, setActiveView] = useState<AppViewId>('nyata');
  const [lastActiveSim, setLastActiveSim] = useState<'nyata' | 'skema'>('nyata');
  const [materiTab, setMateriTab] = useState<MaterSubTabId>('components');

  // Realistic Field Simulator state
  const [realisticState, setRealisticState] = useState<RealisticSimState>(
    DEFAULT_REALISTIC_SIM_STATE
  );
  const [mysteryIdx, setMysteryIdx] = useState<number>(0);

  // Schematic 1-8 Learning Board state
  const [selectedNodeId, setSelectedNodeId] = useState<string>('olt');
  const [activePresetId, setActivePresetId] = useState<string>(STUDENT_PRESETS[0].id);
  const [linkInput, setLinkInput] = useState<LinkBudgetInput>(DEFAULT_INPUT);
  const [deckTab, setDeckTab] = useState<DeckTabId>('inspector');
  const [isTracing, setIsTracing] = useState<boolean>(false);

  const realisticEval = useMemo(
    () => evaluateRealisticSim(realisticState),
    [realisticState]
  );

  const realisticDerivedInput: LinkBudgetInput = useMemo(() => {
    let faultScenario: FaultScenarioId = 'normal';
    if (realisticState.distCableCut) {
      faultScenario = 'fiber-cut-dist';
    } else if (realisticState.dropCableBent) {
      faultScenario = 'macrobend-drop';
    } else if (realisticState.odpConnectorDirty) {
      faultScenario = 'dirty-connector';
    }
    return {
      ...realisticEval.baseInput,
      faultScenario,
    };
  }, [realisticEval.baseInput, realisticState]);

  const effectiveGraphInput =
    lastActiveSim === 'nyata' ? realisticDerivedInput : linkInput;

  const effectiveGraphResult = useMemo(
    () => calculateLinkBudget(effectiveGraphInput),
    [effectiveGraphInput]
  );

  const schematicResult = useMemo(
    () => calculateLinkBudget(linkInput),
    [linkInput]
  );

  useEffect(() => {
    if (!isTracing) return;
    const timer = window.setInterval(() => {
      setSelectedNodeId((prev) => {
        const idx = SCHEMATIC_NODE_ORDER.findIndex((n) => n.id === prev);
        const nextIdx = (idx + 1) % SCHEMATIC_NODE_ORDER.length;
        if (nextIdx === 0 && idx === SCHEMATIC_NODE_ORDER.length - 1) {
          setIsTracing(false);
          return SCHEMATIC_NODE_ORDER[SCHEMATIC_NODE_ORDER.length - 1].id;
        }
        return SCHEMATIC_NODE_ORDER[nextIdx].id;
      });
    }, 1250);
    return () => window.clearInterval(timer);
  }, [isTracing]);

  const handleUpdateRealistic = (patch: Partial<RealisticSimState>) => {
    setLastActiveSim('nyata');
    setRealisticState((prev) => ({ ...prev, ...patch }));
  };

  const handleResetRealistic = () => {
    setLastActiveSim('nyata');
    setRealisticState(DEFAULT_REALISTIC_SIM_STATE);
  };

  const handleTriggerMysteryFault = () => {
    setActiveView('nyata');
    setLastActiveSim('nyata');
    const nextIdx = (mysteryIdx + 1) % MYSTERY_CASES.length;
    setMysteryIdx(nextIdx);
    const chosen = MYSTERY_CASES[mysteryIdx];
    setRealisticState((prev) => ({
      ...prev,
      odcDoorOpen: true,
      odpDoorOpen: true,
      ...chosen,
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleApplyPreset = (preset: StudentScenarioPreset) => {
    setLastActiveSim('skema');
    setActivePresetId(preset.id);
    setLinkInput((prev) => ({
      ...prev,
      ponStandard: preset.ponStandard,
      oltTxDbm: PON_STANDARDS[preset.ponStandard].defaultTxDbm,
      splitterStage1: preset.splitterStage1,
      splitterStage2: preset.splitterStage2,
      feederKm: preset.feederKm,
      distributionKm: preset.distributionKm,
      dropMeters: preset.dropMeters,
      spliceCount: preset.spliceCount,
      connectorPairs: preset.connectorPairs,
    }));
  };

  const handlePatchInput = (patch: Partial<LinkBudgetInput>) => {
    setLastActiveSim('skema');
    if (
      patch.ponStandard !== undefined ||
      patch.splitterStage1 !== undefined ||
      patch.splitterStage2 !== undefined ||
      patch.feederKm !== undefined ||
      patch.distributionKm !== undefined ||
      patch.dropMeters !== undefined
    ) {
      setActivePresetId('custom');
    }
    setLinkInput((prev) => ({ ...prev, ...patch }));
  };

  const handleResetSchematic = () => {
    setLastActiveSim('skema');
    setIsTracing(false);
    setSelectedNodeId('olt');
    setActivePresetId(STUDENT_PRESETS[0].id);
    setLinkInput(DEFAULT_INPUT);
  };

  const handleToggleTrace = () => {
    setDeckTab('inspector');
    if (!isTracing) {
      setSelectedNodeId('olt');
      setIsTracing(true);
    } else {
      setIsTracing(false);
    }
  };

  const handleStepForward = () => {
    setIsTracing(false);
    setDeckTab('inspector');
    setSelectedNodeId((prev) => {
      const idx = SCHEMATIC_NODE_ORDER.findIndex((n) => n.id === prev);
      return SCHEMATIC_NODE_ORDER[(idx + 1) % SCHEMATIC_NODE_ORDER.length].id;
    });
  };

  const handleSelectNode = (nodeId: string) => {
    setIsTracing(false);
    setSelectedNodeId(nodeId);
    setDeckTab('inspector');
  };

  const handleSelectView = (view: AppViewId) => {
    if (view === 'nyata') setLastActiveSim('nyata');
    if (view === 'skema') setLastActiveSim('skema');
    if (view !== 'skema') setIsTracing(false);
    setActiveView(view);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar
        activeView={activeView}
        onSelectView={handleSelectView}
        onStartMysteryFault={handleTriggerMysteryFault}
      />

      <main className="flex-1">
        <div className="bg-sky-50/90 border-b border-sky-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-semibold text-sky-900">
              Dibuat oleh Heriadi{' '}
              <span aria-hidden="true" className="mx-1 text-sky-400">·</span>{' '}
              XI TKJ 3{' '}
              <span aria-hidden="true" className="mx-1 text-sky-400">·</span>{' '}
              Koka TKJ Pak Yaya
            </span>
            <span className="text-slate-600">
              Proyek Praktik Jaringan Fiber Optik (FTTH)
            </span>
          </div>
        </div>

        {activeView === 'nyata' && (
          <RealisticFtthSimulator
            simState={realisticState}
            onUpdateSim={handleUpdateRealistic}
            onResetSim={handleResetRealistic}
          />
        )}

        {activeView === 'skema' && (
          <FtthSchematicStage
            selectedNodeId={selectedNodeId}
            onSelectNode={handleSelectNode}
            activePresetId={activePresetId}
            onApplyPreset={handleApplyPreset}
            linkInput={linkInput}
            onChangeInput={handlePatchInput}
            onResetAll={handleResetSchematic}
            linkResult={schematicResult}
            deckTab={deckTab}
            onChangeDeckTab={setDeckTab}
            isTracing={isTracing}
            onToggleTrace={handleToggleTrace}
            onStepForward={handleStepForward}
          />
        )}

        {(activeView === 'grafik' || activeView === 'materi') && (
          <InteractiveReferenceDeck
            viewMode={activeView}
            materiTab={materiTab}
            onChangeMateriTab={setMateriTab}
            linkInput={effectiveGraphInput}
            linkResult={effectiveGraphResult}
          />
        )}
      </main>

      <Footer onSelectView={handleSelectView} />
    </div>
  );
}
