import type {
  ProjectCategory,
  ProjectItem,
  SkillCategory,
  SkillGroup,
} from '../data/portfolio';

export interface WaveformBar {
  index: number;
  heightPercent: number;
  flagged: boolean;
  timeSec: number;
  regionLabel: string;
}

export interface SegmentInsight {
  status: 'natural' | 'flagged';
  title: string;
  windowLabel: string;
  explanation: string;
  evidenceCue: string;
}

export const WAVEFORM_BAR_COUNT = 88;
export const FLAGGED_START_INDEX = 52;
export const FLAGGED_END_INDEX = 66;
export const SAMPLE_CLIP_SECONDS = 4.4;

export function generateWaveformBars(count: number = WAVEFORM_BAR_COUNT): WaveformBar[] {
  const safeCount = Math.max(8, Math.floor(count));
  const bars: WaveformBar[] = [];

  for (let i = 0; i < safeCount; i++) {
    const env = Math.sin((i / safeCount) * Math.PI * 3.2) * 0.35 + 0.55;
    const rawHeight = 100 * env * (0.35 + 0.65 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.53)));
    const heightPercent = Math.max(8, Math.min(100, Math.round(rawHeight)));
    const flagged =
      safeCount === WAVEFORM_BAR_COUNT
        ? i >= FLAGGED_START_INDEX && i <= FLAGGED_END_INDEX
        : i >= Math.floor(safeCount * 0.59) && i <= Math.floor(safeCount * 0.75);
    const timeSec = Number(((i / safeCount) * SAMPLE_CLIP_SECONDS).toFixed(2));
    bars.push({
      index: i,
      heightPercent,
      flagged,
      timeSec,
      regionLabel: flagged ? 'Flagged segment' : 'Natural speech',
    });
  }

  return bars;
}

export function getSegmentInsight(index: number, count: number = WAVEFORM_BAR_COUNT): SegmentInsight {
  const clamped = Math.max(0, Math.min(count - 1, Math.floor(index)));
  const startFlag =
    count === WAVEFORM_BAR_COUNT ? FLAGGED_START_INDEX : Math.floor(count * 0.59);
  const endFlag =
    count === WAVEFORM_BAR_COUNT ? FLAGGED_END_INDEX : Math.floor(count * 0.75);

  const isFlagged = clamped >= startFlag && clamped <= endFlag;
  const startSec = (clamped / count) * SAMPLE_CLIP_SECONDS;
  const endSec = Math.min(SAMPLE_CLIP_SECONDS, startSec + SAMPLE_CLIP_SECONDS / count * 14);
  const formatTime = (t: number) => `${t.toFixed(1)}s`;

  if (isFlagged) {
    return {
      status: 'flagged',
      title: 'Potential Manipulation Highlighted',
      windowLabel: `${formatTime((startFlag / count) * SAMPLE_CLIP_SECONDS)} – ${formatTime(((endFlag + 1) / count) * SAMPLE_CLIP_SECONDS)}`,
      explanation:
        'Illustrative anomaly window showing how VeriVox surfaces a suspicious span using combined Dual-Stream CNN and Wav2Vec2 cues instead of returning an unexplained verdict.',
      evidenceCue: 'SHAP Attribution Focus · High-frequency spectral transition',
    };
  }

  return {
    status: 'natural',
    title: 'Consistent Acoustic Envelope',
    windowLabel: `${formatTime(startSec)} – ${formatTime(endSec)}`,
    explanation:
      'Outside the highlighted span, waveform pacing and amplitude variation remain baseline. Reviewers can scrub or click any bar to inspect how the interface communicates segment-level context.',
    evidenceCue: 'SHAP Attribution Focus · Baseline prosody region',
  };
}

export function filterProjects(
  projects: ProjectItem[],
  category: ProjectCategory,
): ProjectItem[] {
  if (category === 'all') return projects;
  return projects.filter((project) => project.category === category);
}

export function filterSkills(
  groups: SkillGroup[],
  category: SkillCategory,
): SkillGroup[] {
  if (category === 'all') return groups;
  return groups.filter((group) => group.id === category);
}

export interface ContactFormValues {
  name: string;
  email: string;
  message: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};
  if (!values.name.trim()) {
    errors.name = 'Please enter your name.';
  }
  const trimmedEmail = values.email.trim();
  if (!trimmedEmail) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Please write a short message (at least 10 characters).';
  }
  return errors;
}

export function buildMailtoHref(
  recipient: string,
  values: ContactFormValues,
): string {
  const subject = `Portfolio inquiry from ${values.name.trim()}`;
  const body = [
    values.message.trim(),
    '',
    `— ${values.name.trim()}`,
    `Reply to: ${values.email.trim()}`,
  ].join('\n');
  return `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
