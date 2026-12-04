import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateLinkBudget, LinkBudgetInput } from './ftthPhysics';

const baseInput: LinkBudgetInput = {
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

test('calculateLinkBudget computes standard GPON B+ 1:32 link accurately', () => {
  const res = calculateLinkBudget(baseInput);
  // Total km: 3.0 + 1.0 + 0.15 = 4.15 km -> * 0.35 dB/km = 1.45 dB
  assert.equal(res.totalFiberKm, 4.15);
  assert.equal(res.fiberLossDb, 1.45);
  assert.equal(res.splitter1LossDb, 7.2);
  assert.equal(res.splitter2LossDb, 10.5);
  assert.equal(res.spliceLossDb, 0.4);
  assert.equal(res.connectorLossDb, 2.0);
  assert.equal(res.totalSplitRatio, 32);
  // Passive loss = 1.45 + 7.2 + 10.5 + 0.4 + 2.0 = 21.55 dB
  // ONT Rx = 3.0 - 21.55 = -18.55 dBm
  assert.equal(res.ontRxDbm, -18.55);
  assert.equal(res.status, 'nominal');
});

test('calculateLinkBudget detects critical LOS when fiber cut fault is active', () => {
  const res = calculateLinkBudget({
    ...baseInput,
    faultScenario: 'fiber-cut-dist',
  });
  assert.equal(res.status, 'critical');
  assert.ok(res.ontRxDbm < -28.0);
  const distPoint = res.cascade.find((c) => c.nodeId === 'distribusi');
  assert.equal(distPoint?.isFaultAffected, true);
});

test('calculateLinkBudget detects warning when margin is thin near ONT sensitivity', () => {
  const res = calculateLinkBudget({
    ...baseInput,
    feederKm: 12,
    distributionKm: 4,
    splitterStage1: '1:8',
    splitterStage2: '1:16',
  });
  // 16.15 * 0.35 = 5.65 + 10.5 + 13.8 + 0.4 + 2.0 = 32.35 -> 3 - 32.35 = -29.35 -> critical
  assert.equal(res.status, 'critical');

  const warningCase = calculateLinkBudget({
    ...baseInput,
    feederKm: 8,
    distributionKm: 2,
    splitterStage1: '1:8',
    splitterStage2: '1:8',
    faultScenario: 'dirty-connector',
  });
  // 10.15 * 0.35 = 3.55 + 10.5 + 10.5 + 0.4 + 2.0 + 5.5 = 32.45 -> critical; let's test normal high distance
  assert.ok(warningCase.faultPenaltyDb === 5.5);

  const thinMargin = calculateLinkBudget({
    ...baseInput,
    feederKm: 10,
    distributionKm: 5,
    splitterStage1: '1:8',
    splitterStage2: '1:8',
    safetyMarginDb: 2.0,
  });
  // 15.15 * 0.35 = 5.30 + 21.0 + 2.4 = 28.70 -> 3 - 28.70 = -25.70 dBm (within 3 dB of -28)
  assert.equal(thinMargin.status, 'warning');
});

test('calculateLinkBudget detects overload if Rx exceeds overload threshold', () => {
  const res = calculateLinkBudget({
    ...baseInput,
    oltTxDbm: 5.0,
    feederKm: 0.2,
    distributionKm: 0.1,
    dropMeters: 20,
    splitterStage1: '1:2',
    splitterStage2: 'none',
    spliceCount: 1,
    connectorPairs: 2,
  });
  // Loss approx 0.11 + 3.5 + 0.1 + 1.0 = 4.71 -> Rx = +0.29 dBm > -8 dBm
  assert.equal(res.status, 'overload');
});

test('cascade points remain monotonically decreasing or equal in powerDbm', () => {
  const res = calculateLinkBudget(baseInput);
  assert.equal(res.cascade.length, 7);
  for (let i = 1; i < res.cascade.length; i++) {
    assert.ok(res.cascade[i].powerDbm <= res.cascade[i - 1].powerDbm);
  }
  assert.equal(res.cascade[res.cascade.length - 1].powerDbm, res.ontRxDbm);
});
