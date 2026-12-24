import { useEffect, useMemo, useState } from 'react';
import { Pause, Play, RotateCcw } from 'lucide-react';
import {
  FLAGGED_START_INDEX,
  SAMPLE_CLIP_SECONDS,
  WAVEFORM_BAR_COUNT,
  generateWaveformBars,
  getSegmentInsight,
} from '../utils/portfolio';

export function WaveformExplorer() {
  const bars = useMemo(() => generateWaveformBars(WAVEFORM_BAR_COUNT), []);
  const [activeIndex, setActiveIndex] = useState<number>(58);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => {
        if (prev >= bars.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 65);
    return () => window.clearInterval(timer);
  }, [isPlaying, bars.length]);

  const insight = getSegmentInsight(activeIndex, bars.length);
  const activeTime = ((activeIndex / bars.length) * SAMPLE_CLIP_SECONDS).toFixed(2);

  const handleTogglePlay = () => {
    if (isPlaying) {
      setIsPlaying(false);
      return;
    }
    if (activeIndex >= bars.length - 1) {
      setActiveIndex(0);
    }
    setIsPlaying(true);
  };

  return (
    <section
      aria-labelledby="waveform-heading"
      className="relative w-full overflow-hidden border-b border-black/10 bg-white text-[#0E1118]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[300px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(237,28,36,0.12)_0%,rgba(255,107,44,0.10)_45%,rgba(124,58,237,0.09)_72%,transparent_100%)] blur-3xl"
      />
      <div className="relative z-10 mx-auto max-w-[1200px] px-6 py-16 md:px-10 md:py-20">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-[54ch]">
            <p className="text-xs font-semibold text-[#D9480F]">
              Interactive Preview · Illustrative Audio Timeline
            </p>
            <h2
              id="waveform-heading"
              className="mt-2 font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.08] font-bold tracking-[-0.03em] text-[#0E1118]"
            >
              Seeing why a clip gets flagged.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4D5566] md:text-[15px]">
              An audio waveform with one flagged segment—the style of segment-level explanation
              VeriVox is built to surface. Select any bar or run the scan to inspect how the
              interface differentiates baseline speech from highlighted anomalies.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handleTogglePlay}
              className="radeon-btn inline-flex min-h-[42px] items-center gap-2 rounded-md px-4 py-2 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-all"
            >
              {isPlaying ? (
                <>
                  <Pause className="h-4 w-4" aria-hidden="true" />
                  <span>Pause scan</span>
                </>
              ) : (
                <>
                  <Play className="h-4 w-4" aria-hidden="true" />
                  <span>Play scan</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                setIsPlaying(false);
                setActiveIndex(FLAGGED_START_INDEX + 6);
              }}
              className="inline-flex min-h-[42px] items-center rounded-md border border-[#C8102E]/35 bg-[#C8102E]/[0.07] px-4 py-2 text-sm font-semibold text-[#C8102E] whitespace-nowrap shrink-0 transition-colors hover:border-[#C8102E] hover:bg-[#C8102E]/12"
            >
              Jump to flagged
            </button>

            <button
              type="button"
              aria-label="Reset waveform cursor"
              onClick={() => {
                setIsPlaying(false);
                setActiveIndex(0);
              }}
              className="inline-flex h-[42px] w-[42px] items-center justify-center rounded-md border border-black/15 bg-white text-[#4D5566] transition-colors hover:border-[#0E1118] hover:text-[#0E1118]"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Waveform bars stage */}
        <div className="mt-10 rounded-xl border border-black/10 bg-[#F9FAFD]/95 p-5 shadow-[0_20px_48px_-28px_rgba(200,16,46,0.28)] md:p-7">
          <div className="mb-3 flex items-center justify-between text-xs text-[#4D5566]">
            <span>Sample clip amplitude profile</span>
            <span className="font-mono font-medium tabular-nums text-[#0E1118]">
              Cursor {activeTime}s / {SAMPLE_CLIP_SECONDS.toFixed(1)}s
            </span>
          </div>

          <div
            role="group"
            aria-label="Interactive audio waveform bars"
            className="flex h-[108px] w-full items-center gap-[1px] sm:gap-[2px] md:h-[132px] md:gap-[3px]"
          >
            {bars.map((bar) => {
              const isSelected = bar.index === activeIndex;
              const isPast = bar.index < activeIndex;
              let colorClass = 'bg-[#D5DAE5] hover:bg-[#9AA4B8]';
              if (bar.flagged) {
                colorClass = isSelected
                  ? 'bg-[#0E1118] shadow-[0_0_12px_rgba(237,28,36,0.55)]'
                  : 'bg-gradient-to-t from-[#C8102E] via-[#ED1C24] to-[#FF7F42] hover:brightness-110';
              } else if (isSelected) {
                colorClass = 'bg-[#0E7490] shadow-[0_0_10px_rgba(14,116,144,0.6)]';
              } else if (isPast) {
                colorClass = 'bg-gradient-to-t from-[#5B21B6] to-[#7C3AED] hover:brightness-110';
              }

              return (
                <button
                  key={bar.index}
                  type="button"
                  aria-label={`Inspect ${bar.timeSec.toFixed(2)}s — ${bar.regionLabel}`}
                  onClick={() => {
                    setIsPlaying(false);
                    setActiveIndex(bar.index);
                  }}
                  style={{ height: `${bar.heightPercent}%` }}
                  className={`flex-1 min-w-0 rounded-[2px] transition-all duration-150 focus-visible:outline-[#C8102E] ${colorClass}`}
                />
              );
            })}
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[#5B6475] tabular-nums">
            <span>0.0s</span>
            <span className="hidden sm:inline text-[#6D28D9]">2.2s</span>
            <span className="font-medium text-[#C8102E]">Flagged 2.6s – 3.4s</span>
            <span>4.4s</span>
          </div>

          {/* Dynamic explanation readout */}
          <div className="mt-6 grid grid-cols-1 gap-4 border-t border-black/10 pt-5 md:grid-cols-12 md:items-start">
            <div className="md:col-span-4">
              <p
                className={`text-xs font-semibold ${
                  insight.status === 'flagged' ? 'text-[#C8102E]' : 'text-[#0E7490]'
                }`}
              >
                {insight.status === 'flagged' ? 'Flagged segment' : 'Baseline speech'} ·{' '}
                <span className="font-mono tabular-nums">{insight.windowLabel}</span>
              </p>
              <h3 className="mt-1 font-display text-lg font-bold text-[#0E1118]">
                {insight.title}
              </h3>
            </div>
            <div className="md:col-span-8">
              <p className="text-sm leading-relaxed text-[#3F485A]">{insight.explanation}</p>
              <p className="mt-2 font-mono text-xs text-[#6D28D9]">{insight.evidenceCue}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
