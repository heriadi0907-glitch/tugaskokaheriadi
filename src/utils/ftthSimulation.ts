import {
  calculateLinkBudget,
  LinkBudgetInput,
  LinkBudgetResult,
  PON_STANDARDS,
  PonStandardId,
  SplitterRatio,
} from './ftthPhysics';

export type OpmTestPointId =
  | 'olt-port'
  | 'odc-out'
  | 'odp-port'
  | 'roset-out'
  | 'ont-in';

export interface RealisticSimState {
  areaPreset: 'dekat' | 'umum' | 'padat';
  testPoint: OpmTestPointId;
  odcDoorOpen: boolean;
  odpDoorOpen: boolean;
  distCableCut: boolean;
  odpConnectorDirty: boolean;
  dropCableBent: boolean;
  patchcordPlugged: boolean;
}

export const DEFAULT_REALISTIC_SIM_STATE: RealisticSimState = {
  areaPreset: 'umum',
  testPoint: 'ont-in',
  odcDoorOpen: true,
  odpDoorOpen: true,
  distCableCut: false,
  odpConnectorDirty: false,
  dropCableBent: false,
  patchcordPlugged: true,
};

export interface AreaConfig {
  id: 'dekat' | 'umum' | 'padat';
  label: string;
  description: string;
  ponStandard: PonStandardId;
  feederKm: number;
  distributionKm: number;
  dropMeters: number;
  splitterStage1: SplitterRatio;
  splitterStage2: SplitterRatio;
  spliceCount: number;
  connectorPairs: number;
}

export const REALISTIC_AREA_CONFIGS: Record<
  RealisticSimState['areaPreset'],
  AreaConfig
> = {
  dekat: {
    id: 'dekat',
    label: 'Jarak Dekat (16 Rumah · 1 km)',
    description: 'Jarak dekat dari kantor ISP, sinyal sangat kuat.',
    ponStandard: 'gpon-b-plus',
    feederKm: 0.6,
    distributionKm: 0.3,
    dropMeters: 80,
    splitterStage1: '1:2',
    splitterStage2: '1:8',
    spliceCount: 2,
    connectorPairs: 4,
  },
  umum: {
    id: 'umum',
    label: 'Perumahan Umum (32 Rumah · 4 km)',
    description: 'Standar komplek perumahan (ODC 1:4 + ODP 1:8).',
    ponStandard: 'gpon-b-plus',
    feederKm: 3.0,
    distributionKm: 1.0,
    dropMeters: 150,
    splitterStage1: '1:4',
    splitterStage2: '1:8',
    spliceCount: 4,
    connectorPairs: 4,
  },
  padat: {
    id: 'padat',
    label: 'Area Padat / Jauh (64 Rumah · 7 km)',
    description: 'Pembagian banyak & jauh, rentan lemah jika kabel tertekuk.',
    ponStandard: 'gpon-b-plus',
    feederKm: 5.0,
    distributionKm: 1.8,
    dropMeters: 200,
    splitterStage1: '1:4',
    splitterStage2: '1:16',
    spliceCount: 6,
    connectorPairs: 4,
  },
};

export interface OpmTestPointMeta {
  id: OpmTestPointId;
  stepNumber: number;
  shortLabel: string;
  locationName: string;
  connectorKind: string;
  expectedRange: string;
}

export const OPM_TEST_POINTS: OpmTestPointMeta[] = [
  {
    id: 'olt-port',
    stepNumber: 1,
    shortLabel: '1. Port OLT',
    locationName: 'Rak Server Kantor ISP (OLT)',
    connectorKind: 'SC/UPC Biru',
    expectedRange: '+2.0 s.d. +5.0 dBm',
  },
  {
    id: 'odc-out',
    stepNumber: 2,
    shortLabel: '2. Lemari ODC',
    locationName: 'Keluaran Splitter ODC Trotoar',
    connectorKind: 'SC/APC Hijau',
    expectedRange: '-3.0 s.d. -10.0 dBm',
  },
  {
    id: 'odp-port',
    stepNumber: 3,
    shortLabel: '3. Kotak ODP',
    locationName: 'Port Pelanggan di Kotak Tiang (ODP)',
    connectorKind: 'SC/APC Hijau',
    expectedRange: '-14.0 s.d. -23.0 dBm',
  },
  {
    id: 'roset-out',
    stepNumber: 4,
    shortLabel: '4. Roset Dinding',
    locationName: 'Keluaran Kotak Roset Rumah (OTP)',
    connectorKind: 'SC/APC Hijau',
    expectedRange: '-14.5 s.d. -24.0 dBm',
  },
  {
    id: 'ont-in',
    stepNumber: 5,
    shortLabel: '5. Masuk ONT',
    locationName: 'Ujung Patchcord Masuk Modem Wi-Fi',
    connectorKind: 'SC/APC Hijau',
    expectedRange: '-15.0 s.d. -24.5 dBm',
  },
];

export type OntLedStatus = 'online' | 'weak' | 'los' | 'overload';

export interface RealisticSimEvaluation {
  areaConfig: AreaConfig;
  baseInput: LinkBudgetInput;
  baseResult: LinkBudgetResult;
  pointReadingsDbm: Record<OpmTestPointId, number>;
  activeOpmDbm: number;
  activePointMeta: OpmTestPointMeta;
  opmStatusText: string;
  opmSignalGrade: 'good' | 'warn' | 'bad';
  ontRxDbm: number;
  ontStatus: OntLedStatus;
  ontLedLabel: string;
  diagnosisHint: string;
  activeFaultCount: number;
}

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

export function evaluateRealisticSim(
  state: RealisticSimState
): RealisticSimEvaluation {
  const areaConfig = REALISTIC_AREA_CONFIGS[state.areaPreset];
  const std = PON_STANDARDS[areaConfig.ponStandard];

  const baseInput: LinkBudgetInput = {
    ponStandard: areaConfig.ponStandard,
    oltTxDbm: std.defaultTxDbm,
    feederKm: areaConfig.feederKm,
    distributionKm: areaConfig.distributionKm,
    dropMeters: areaConfig.dropMeters,
    splitterStage1: areaConfig.splitterStage1,
    splitterStage2: areaConfig.splitterStage2,
    spliceCount: areaConfig.spliceCount,
    connectorPairs: areaConfig.connectorPairs,
    safetyMarginDb: 2.0,
    faultScenario: 'normal',
  };

  const baseResult = calculateLinkBudget(baseInput);
  // Base cascade indices: 0=OLT Tx, 1=ODF, 2=Feeder, 3=ODC+S1, 4=Distribusi, 5=ODP+S2, 6=Drop+OTP
  const oltPortBase = baseResult.cascade[0].powerDbm;
  const odcOutBase = baseResult.cascade[3].powerDbm;
  const odpPortBase = baseResult.cascade[5].powerDbm;
  const rosetOutBase = round2(baseResult.cascade[6].powerDbm + 0.2);
  const ontInBase = baseResult.ontRxDbm;

  const cutPenalty = state.distCableCut ? 45.0 : 0;
  const dirtyPenalty = state.odpConnectorDirty ? 5.5 : 0;
  const bendPenalty = state.dropCableBent ? 7.5 : 0;
  const unpluggedPenalty = !state.patchcordPlugged ? 50.0 : 0;

  const pointReadingsDbm: Record<OpmTestPointId, number> = {
    'olt-port': oltPortBase,
    'odc-out': odcOutBase,
    'odp-port': round2(odpPortBase - cutPenalty - dirtyPenalty),
    'roset-out': round2(rosetOutBase - cutPenalty - dirtyPenalty - bendPenalty),
    'ont-in': round2(
      ontInBase - cutPenalty - dirtyPenalty - bendPenalty - unpluggedPenalty
    ),
  };

  const activeOpmDbm = pointReadingsDbm[state.testPoint];
  const activePointMeta =
    OPM_TEST_POINTS.find((p) => p.id === state.testPoint) ?? OPM_TEST_POINTS[4];

  let opmStatusText = 'Sinyal Normal';
  let opmSignalGrade: 'good' | 'warn' | 'bad' = 'good';

  if (state.testPoint === 'ont-in' && !state.patchcordPlugged) {
    opmStatusText = 'Patchcord Terlepas (Lo)';
    opmSignalGrade = 'bad';
  } else if (activeOpmDbm < -35) {
    opmStatusText = 'Cahaya Putus (Lo)';
    opmSignalGrade = 'bad';
  } else if (
    (state.testPoint === 'roset-out' || state.testPoint === 'ont-in') &&
    activeOpmDbm < std.ontSensitivityDbm
  ) {
    opmStatusText = 'Terlalu Lemah (LOS)';
    opmSignalGrade = 'bad';
  } else if (
    (state.testPoint === 'roset-out' || state.testPoint === 'ont-in') &&
    activeOpmDbm < std.ontSensitivityDbm + 3
  ) {
    opmStatusText = 'Sinyal Lemah (Tipis)';
    opmSignalGrade = 'warn';
  } else if (state.testPoint === 'odp-port' && state.odpConnectorDirty) {
    opmStatusText = 'Turun Akibat Debu (-5.5 dB)';
    opmSignalGrade = 'warn';
  }

  const ontRxDbm = pointReadingsDbm['ont-in'];
  let ontStatus: OntLedStatus = 'online';
  let ontLedLabel = 'PON HIJAU · Internet Aktif';

  if (ontRxDbm > std.overloadDbm) {
    ontStatus = 'overload';
    ontLedLabel = 'TERLALU KUAT · Perlu Attenuator';
  } else if (!state.patchcordPlugged || state.distCableCut || ontRxDbm < std.ontSensitivityDbm) {
    ontStatus = 'los';
    ontLedLabel = 'LOS MERAH BERKEDIP · Putus';
  } else if (ontRxDbm < std.ontSensitivityDbm + 3) {
    ontStatus = 'weak';
    ontLedLabel = 'PON HIJAU (LEMAH) · Rentan Putus';
  }

  let diagnosisHint =
    'Semua sambungan bersih dan lurus. Cahaya laser mengalir lancar dari OLT ke modem Wi-Fi rumah.';

  const faultMessages: string[] = [];
  if (state.distCableCut) {
    faultMessages.push(
      'Kabel distribusi di antara lemari ODC dan tiang ODP putus — perhatikan ODC masih ada sinyal, tetapi ODP dan modem menjadi Lo/LOS.'
    );
  }
  if (state.odpConnectorDirty) {
    faultMessages.push(
      'Konektor hijau di kotak ODP berdebu sehingga menahan cahaya sebesar 5.5 dB — bersihkan ujung konektor.'
    );
  }
  if (state.dropCableBent) {
    faultMessages.push(
      'Kabel drop rumah tertekuk tajam di sudut dinding — sebagian cahaya keluar dari inti kaca (-7.5 dB).'
    );
  }
  if (!state.patchcordPlugged) {
    faultMessages.push(
      'Kabel patchcord kuning belum tercolok ke port hijau ONT — lampu LOS modem langsung menyala merah.'
    );
  }

  if (faultMessages.length > 0) {
    diagnosisHint = faultMessages[0];
  } else if (ontStatus === 'weak') {
    diagnosisHint =
      'Tidak ada kerusakan fisik, tetapi jarak kabel jauh dan pembagian 1:64 membuat cadangan sinyal tipis.';
  }

  const activeFaultCount =
    Number(state.distCableCut) +
    Number(state.odpConnectorDirty) +
    Number(state.dropCableBent) +
    Number(!state.patchcordPlugged);

  return {
    areaConfig,
    baseInput,
    baseResult,
    pointReadingsDbm,
    activeOpmDbm,
    activePointMeta,
    opmStatusText,
    opmSignalGrade,
    ontRxDbm,
    ontStatus,
    ontLedLabel,
    diagnosisHint,
    activeFaultCount,
  };
}
