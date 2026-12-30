import test from 'node:test';
import assert from 'node:assert/strict';
import {
  FLAGGED_END_INDEX,
  FLAGGED_START_INDEX,
  WAVEFORM_BAR_COUNT,
  buildMailtoHref,
  filterProjects,
  filterSkills,
  generateWaveformBars,
  getSegmentInsight,
  validateContactForm,
} from './portfolio';
import { PROJECTS, SKILL_GROUPS } from '../data/portfolio';

test('generateWaveformBars produces deterministic bounded bars with expected flagged segment', () => {
  const bars = generateWaveformBars(WAVEFORM_BAR_COUNT);
  assert.equal(bars.length, WAVEFORM_BAR_COUNT);
  for (const bar of bars) {
    assert.ok(bar.heightPercent >= 8 && bar.heightPercent <= 100);
    const shouldBeFlagged = bar.index >= FLAGGED_START_INDEX && bar.index <= FLAGGED_END_INDEX;
    assert.equal(bar.flagged, shouldBeFlagged);
  }
  const secondRun = generateWaveformBars(WAVEFORM_BAR_COUNT);
  assert.deepEqual(bars, secondRun);
});

test('getSegmentInsight distinguishes baseline speech from flagged manipulation window', () => {
  const baseline = getSegmentInsight(12);
  assert.equal(baseline.status, 'natural');
  assert.match(baseline.evidenceCue, /Baseline prosody/);

  const flagged = getSegmentInsight(FLAGGED_START_INDEX + 3);
  assert.equal(flagged.status, 'flagged');
  assert.match(flagged.title, /Potential Manipulation/);
});

test('filterProjects narrows results cleanly by domain category', () => {
  assert.equal(filterProjects(PROJECTS, 'all').length, 4);
  const aiOnly = filterProjects(PROJECTS, 'ai-security');
  assert.equal(aiOnly.length, 1);
  assert.equal(aiOnly[0].id, 'verivox');
  const cvOnly = filterProjects(PROJECTS, 'computer-vision');
  assert.equal(cvOnly.length, 1);
  assert.equal(cvOnly[0].id, 'virtual-mouse');
  const fullStackOnly = filterProjects(PROJECTS, 'full-stack');
  assert.equal(fullStackOnly.length, 2);
  assert.deepEqual(fullStackOnly.map((p) => p.id), ['campushire', 'prism']);
});

test('filterSkills narrows skill groups by category', () => {
  assert.equal(filterSkills(SKILL_GROUPS, 'all').length, 4);
  const mlOnly = filterSkills(SKILL_GROUPS, 'ai-ml');
  assert.equal(mlOnly.length, 1);
  assert.equal(mlOnly[0].id, 'ai-ml');
});

test('validateContactForm rejects blank or malformed inputs and accepts valid details', () => {
  const emptyErrors = validateContactForm({ name: '', email: '', message: '' });
  assert.ok(emptyErrors.name);
  assert.ok(emptyErrors.email);
  assert.ok(emptyErrors.message);

  const badEmailErrors = validateContactForm({
    name: 'Asha',
    email: 'not-an-email',
    message: 'Interested in collaborating on VeriVox.',
  });
  assert.equal(badEmailErrors.name, undefined);
  assert.ok(badEmailErrors.email);
  assert.equal(badEmailErrors.message, undefined);

  const validErrors = validateContactForm({
    name: 'Asha',
    email: 'asha@example.com',
    message: 'Interested in collaborating on VeriVox.',
  });
  assert.deepEqual(validErrors, {});
});

test('buildMailtoHref encodes subject and message body safely', () => {
  const href = buildMailtoHref('abhilash4767@gmail.com', {
    name: 'Rohan Rao',
    email: 'rohan@example.com',
    message: 'Hello & welcome to discuss internships.',
  });
  assert.ok(href.startsWith('mailto:abhilash4767@gmail.com?subject='));
  assert.ok(href.includes(encodeURIComponent('Portfolio inquiry from Rohan Rao')));
  assert.ok(href.includes(encodeURIComponent('Hello & welcome')));
  assert.ok(href.includes(encodeURIComponent('rohan@example.com')));
});
