export type PonStandardId = 'gpon-b-plus' | 'gpon-c-plus' | 'xgs-pon-n1';

export type SplitterRatio = 'none' | '1:2' | '1:4' | '1:8' | '1:16' | '1:32';

export type FaultScenarioId = 'normal' | 'macrobend-drop' | 'dirty-connector' | 'fiber-cut-dist';

export interface PonStandardConfig {
  id: PonStandardId;
  label: string;
  ituStandard: string;
  defaultTxDbm: number;
  ontSensitivityDbm: number;
  overloadDbm: number;
  downstreamRate: string;
  upstreamRate: string;
  downstreamWavelengthNm: number;
  upstreamWavelengthNm: number;
  fiberAttenuationDbPerKm: number;
}

export const PON_STANDARDS: Record<PonStandardId, PonStandardConfig> = {
  'gpon-b-plus': {
    id: 'gpon-b-plus',
    label: 'GPON Class B+',
    ituStandard: 'ITU-T G.984.2',
    defaultTxDbm: 3.0,
    ontSensitivityDbm: -28.0,
    overloadDbm: -8.0,
    downstreamRate: '2.488 Gbps',
    upstreamRate: '1.244 Gbps',
    downstreamWavelengthNm: 1490,
    upstreamWavelengthNm: 1310,
    fiberAttenuationDbPerKm: 0.35,
  },
  'gpon-c-plus': {
    id: 'gpon-c-plus',
    label: 'GPON Class C+',
    ituStandard: 'ITU-T G.984.2 Amd2',
    defaultTxDbm: 5.0,
    ontSensitivityDbm: -32.0,
    overloadDbm: -8.0,
    downstreamRate: '2.488 Gbps',
    upstreamRate: '1.244 Gbps',
    downstreamWavelengthNm: 1490,
    upstreamWavelengthNm: 1310,
    fiberAttenuationDbPerKm: 0.35,
  },
  'xgs-pon-n1': {
    id: 'xgs-pon-n1',
    label: 'XGS-PON Class N1',
    ituStandard: 'ITU-T G.9807.1',
    defaultTxDbm: 4.0,
    ontSensitivityDbm: -28.0,
    overloadDbm: -9.0,
    downstreamRate: '9.953 Gbps',
    upstreamRate: '9.953 Gbps',
    downstreamWavelengthNm: 1577,
    upstreamWavelengthNm: 1270,
    fiberAttenuationDbPerKm: 0.32,
  },
};

export const SPLITTER_LOSS_DB: Record<SplitterRatio, number> = {
  none: 0,
  '1:2': 3.5,
  '1:4': 7.2,
  '1:8': 10.5,
  '1:16': 13.8,
  '1:32': 17.2,
};

export const SPLITTER_PORTS: Record<SplitterRatio, number> = {
  none: 1,
  '1:2': 2,
  '1:4': 4,
  '1:8': 8,
  '1:16': 16,
  '1:32': 32,
};

export interface LinkBudgetInput {
  ponStandard: PonStandardId;
  oltTxDbm: number;
  feederKm: number;
  distributionKm: number;
  dropMeters: number;
  splitterStage1: SplitterRatio;
  splitterStage2: SplitterRatio;
  spliceCount: number;
  connectorPairs: number;
  safetyMarginDb: number;
  faultScenario: FaultScenarioId;
}

export interface PowerCascadePoint {
  nodeId: string;
  label: string;
  segmentLossDb: number;
  cumulativeLossDb: number;
  powerDbm: number;
  isFaultAffected: boolean;
}

export type LinkHealthStatus = 'nominal' | 'warning' | 'critical' | 'overload';

export interface LinkBudgetResult {
  totalFiberKm: number;
  fiberLossDb: number;
  splitter1LossDb: number;
  splitter2LossDb: number;
  spliceLossDb: number;
  connectorLossDb: number;
  faultPenaltyDb: number;
  safetyMarginDb: number;
  totalAttenuationDb: number;
  ontRxDbm: number;
  effectiveOntRxDbm: number;
  marginRemainingDb: number;
  totalSplitRatio: number;
  maxAllowedLossDb: number;
  status: LinkHealthStatus;
  statusLabel: string;
  cascade: PowerCascadePoint[];
}

export const SPLICE_LOSS_PER_POINT_DB = 0.1;
export const CONNECTOR_LOSS_PER_PAIR_DB = 0.5;

export function getFaultPenalty(fault: FaultScenarioId): {
  lossDb: number;
  affectedNodeId: string | null;
  isLos: boolean;
} {
  switch (fault) {
    case 'macrobend-drop':
      return { lossDb: 7.5, affectedNodeId: 'drop', isLos: false };
    case 'dirty-connector':
      return { lossDb: 5.5, affectedNodeId: 'odp', isLos: false };
    case 'fiber-cut-dist':
      return { lossDb: 45.0, affectedNodeId: 'distribusi', isLos: true };
    case 'normal':
    default:
      return { lossDb: 0, affectedNodeId: null, isLos: false };
  }
}

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

export function calculateLinkBudget(input: LinkBudgetInput): LinkBudgetResult {
  const std = PON_STANDARDS[input.ponStandard];
  const dropKm = Math.max(0, input.dropMeters) / 1000;
  const feederKm = Math.max(0, input.feederKm);
  const distributionKm = Math.max(0, input.distributionKm);
  const totalFiberKm = round2(feederKm + distributionKm + dropKm);

  const feederLoss = round2(feederKm * std.fiberAttenuationDbPerKm);
  const distributionLoss = round2(distributionKm * std.fiberAttenuationDbPerKm);
  const dropLoss = round2(dropKm * std.fiberAttenuationDbPerKm);
  const fiberLossDb = round2(feederLoss + distributionLoss + dropLoss);

  const splitter1LossDb = SPLITTER_LOSS_DB[input.splitterStage1];
  const splitter2LossDb = SPLITTER_LOSS_DB[input.splitterStage2];
  const spliceLossDb = round2(Math.max(0, input.spliceCount) * SPLICE_LOSS_PER_POINT_DB);
  const connectorLossDb = round2(Math.max(0, input.connectorPairs) * CONNECTOR_LOSS_PER_PAIR_DB);
  const safetyMarginDb = round2(Math.max(0, input.safetyMarginDb));

  const faultInfo = getFaultPenalty(input.faultScenario);
  const faultPenaltyDb = faultInfo.lossDb;

  // Distribute splices & connectors realistically across segments for cascade chart
  const odfLoss = round2(Math.min(connectorLossDb, 0.5) + Math.min(spliceLossDb, 0.2));
  const remainingConn = round2(Math.max(0, connectorLossDb - 0.5));
  const remainingSplice = round2(Math.max(0, spliceLossDb - 0.2));

  const odcConn = round2(remainingConn * 0.4);
  const odpConn = round2(remainingConn * 0.35);
  const ontConn = round2(remainingConn - odcConn - odpConn);

  const distSplice = round2(remainingSplice * 0.6);
  const dropSplice = round2(remainingSplice - distSplice);

  const distFault = input.faultScenario === 'fiber-cut-dist' ? faultPenaltyDb : 0;
  const odpFault = input.faultScenario === 'dirty-connector' ? faultPenaltyDb : 0;
  const dropFault = input.faultScenario === 'macrobend-drop' ? faultPenaltyDb : 0;

  const steps: Array<{
    nodeId: string;
    label: string;
    loss: number;
    faultAffected: boolean;
  }> = [
    { nodeId: 'olt', label: 'OLT Tx', loss: 0, faultAffected: false },
    { nodeId: 'odf', label: 'ODF', loss: odfLoss, faultAffected: false },
    { nodeId: 'feeder', label: 'Feeder', loss: feederLoss, faultAffected: false },
    { nodeId: 'odc', label: 'ODC + S1', loss: round2(splitter1LossDb + odcConn), faultAffected: false },
    {
      nodeId: 'distribusi',
      label: 'Distribusi',
      loss: round2(distributionLoss + distSplice + distFault),
      faultAffected: distFault > 0,
    },
    {
      nodeId: 'odp',
      label: 'ODP + S2',
      loss: round2(splitter2LossDb + odpConn + odpFault),
      faultAffected: odpFault > 0,
    },
    {
      nodeId: 'drop',
      label: 'Drop + OTP',
      loss: round2(dropLoss + dropSplice + ontConn + dropFault),
      faultAffected: dropFault > 0,
    },
  ];

  let cumLoss = 0;
  const cascade: PowerCascadePoint[] = steps.map((step) => {
    cumLoss = round2(cumLoss + step.loss);
    return {
      nodeId: step.nodeId,
      label: step.label,
      segmentLossDb: step.loss,
      cumulativeLossDb: cumLoss,
      powerDbm: round2(input.oltTxDbm - cumLoss),
      isFaultAffected: step.faultAffected,
    };
  });

  const passiveTotalLoss = round2(
    fiberLossDb + splitter1LossDb + splitter2LossDb + spliceLossDb + connectorLossDb + faultPenaltyDb
  );
  const totalAttenuationDb = round2(passiveTotalLoss + safetyMarginDb);
  const ontRxDbm = round2(input.oltTxDbm - passiveTotalLoss);
  const effectiveOntRxDbm = round2(input.oltTxDbm - totalAttenuationDb);
  const marginRemainingDb = round2(ontRxDbm - std.ontSensitivityDbm);
  const maxAllowedLossDb = round2(input.oltTxDbm - std.ontSensitivityDbm);
  const totalSplitRatio = SPLITTER_PORTS[input.splitterStage1] * SPLITTER_PORTS[input.splitterStage2];

  let status: LinkHealthStatus = 'nominal';
  let statusLabel = 'Layak Operasi (Nominal)';

  if (ontRxDbm > std.overloadDbm) {
    status = 'overload';
    statusLabel = 'Terlalu Kuat (Overload Rx)';
  } else if (faultInfo.isLos || ontRxDbm < std.ontSensitivityDbm) {
    status = 'critical';
    statusLabel = 'Tidak Layak (Loss of Signal)';
  } else if (marginRemainingDb < safetyMarginDb + 1.0 || ontRxDbm < std.ontSensitivityDbm + 3.0) {
    status = 'warning';
    statusLabel = 'Batas Kritis (Margin Tipis)';
  }

  return {
    totalFiberKm,
    fiberLossDb,
    splitter1LossDb,
    splitter2LossDb,
    spliceLossDb,
    connectorLossDb,
    faultPenaltyDb,
    safetyMarginDb,
    totalAttenuationDb,
    ontRxDbm,
    effectiveOntRxDbm,
    marginRemainingDb,
    totalSplitRatio,
    maxAllowedLossDb,
    status,
    statusLabel,
    cascade,
  };
}
