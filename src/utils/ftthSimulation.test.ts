import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_REALISTIC_SIM_STATE,
  evaluateRealisticSim,
} from './ftthSimulation';

test('nominal realistic state produces valid cascading OPM readings and online ONT', () => {
  const res = evaluateRealisticSim(DEFAULT_REALISTIC_SIM_STATE);
  assert.equal(res.ontStatus, 'online');
  assert.ok(res.pointReadingsDbm['olt-port'] > res.pointReadingsDbm['odc-out']);
  assert.ok(res.pointReadingsDbm['odc-out'] > res.pointReadingsDbm['odp-port']);
  assert.ok(res.pointReadingsDbm['odp-port'] > res.pointReadingsDbm['roset-out']);
  assert.ok(res.pointReadingsDbm['roset-out'] >= res.pointReadingsDbm['ont-in']);
  assert.equal(res.activeFaultCount, 0);
});

test('unplugged patchcord keeps ODP and Roset normal while ONT turns LOS', () => {
  const res = evaluateRealisticSim({
    ...DEFAULT_REALISTIC_SIM_STATE,
    patchcordPlugged: false,
    testPoint: 'roset-out',
  });
  assert.equal(res.ontStatus, 'los');
  assert.equal(res.opmSignalGrade, 'good');
  assert.ok(res.pointReadingsDbm['roset-out'] > -24);
  assert.ok(res.pointReadingsDbm['ont-in'] < -50);
});

test('distribution cable cut drops ODP and ONT while leaving ODC healthy', () => {
  const res = evaluateRealisticSim({
    ...DEFAULT_REALISTIC_SIM_STATE,
    distCableCut: true,
    testPoint: 'odp-port',
  });
  assert.equal(res.ontStatus, 'los');
  assert.equal(res.opmSignalGrade, 'bad');
  assert.ok(res.pointReadingsDbm['odc-out'] > -10);
  assert.ok(res.pointReadingsDbm['odp-port'] < -40);
});

test('dirty ODP connector and bent drop cable cumulatively degrade ONT signal', () => {
  const clean = evaluateRealisticSim(DEFAULT_REALISTIC_SIM_STATE);
  const degraded = evaluateRealisticSim({
    ...DEFAULT_REALISTIC_SIM_STATE,
    odpConnectorDirty: true,
    dropCableBent: true,
  });
  assert.equal(
    Math.round((clean.ontRxDbm - degraded.ontRxDbm) * 100) / 100,
    13
  );
  assert.equal(degraded.ontStatus, 'los');
  assert.equal(degraded.activeFaultCount, 2);
});
