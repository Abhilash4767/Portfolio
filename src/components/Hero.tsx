import { useState } from 'react';
import { ArrowDownRight, Mail } from 'lucide-react';
import { HERO_METRICS, PROFILE } from '../data/portfolio';

const METRIC_COLOR_CLASSES = [
  'text-[#C8102E]',
  'text-[#D9480F]',
  'text-[#6D28D9]',
  'text-[#0E7490]',
];

export function Hero() {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-black/10 bg-[#F7F8FC]"
    >
      {/* Luminous Radeon ambient light washes tuned for light canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-16 h-[460px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(237,28,36,0.20)_0%,rgba(255,107,44,0.14)_42%,transparent_72%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-28 left-[-100px] h-[380px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(124,58,237,0.14)_0%,rgba(14,116,144,0.08)_50%,transparent_72%)] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-6 pt-12 pb-16 md:px-10 md:pt-16 md:pb-20">
        {/* Desktop 70% / 30% split — on small screens portrait stays right beside the name */}
        <div className="grid grid-cols-[minmax(0,1fr)_124px] items-center gap-5 sm:grid-cols-[minmax(0,7fr)_minmax(0,3fr)] sm:gap-8 lg:gap-10">
          {/* Left typographic anchor (~70%) */}
          <div className="flex flex-col justify-center">
            <p className="mb-3 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-medium text-[#4D5566] sm:mb-4 sm:text-sm">
              <span>{PROFILE.role}</span>
              <span aria-hidden="true" className="hidden text-[#C8102E] sm:inline">
                ·
              </span>
              <span className="whitespace-nowrap text-[#0E1118]">{PROFILE.location}</span>
            </p>

            <h1 className="font-display text-[clamp(2.45rem,6.6vw,5.5rem)] leading-[0.95] font-extrabold tracking-[-0.045em] text-[#0E1118]">
              Abhilash P A
            </h1>

            {/* Desktop/tablet lead copy & CTAs inside the 70% column */}
            <div className="hidden sm:block">
              <p className="mt-5 max-w-[28ch] font-display text-[clamp(1.35rem,2.4vw,2.1rem)] leading-[1.16] font-semibold tracking-[-0.025em] text-[#0E1118]">
                I build AI systems with{' '}
                <span className="radeon-text-gradient">
                  interfaces that show their reasoning.
                </span>
              </p>

              <p className="mt-4 max-w-[58ch] text-[15px] leading-[1.68] text-[#454E5F] md:text-[17px]">
                From explainable deepfake audio detection and dual-hand gesture control to Prism—an
                auto-routing multi-agent AI app—I engineer full-stack machine learning products
                designed to be inspected, understood, and trusted in real use.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#projects"
                  className="radeon-btn inline-flex min-h-[46px] items-center gap-2 rounded-md px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-all duration-150"
                >
                  <span>View projects</span>
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-md border border-[#0E1118]/20 bg-white px-6 py-3 text-sm font-semibold text-[#0E1118] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#C8102E] hover:text-[#C8102E]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Email me</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right framed portrait anchor (~30% desktop, directly beside name on mobile) */}
          <div className="relative flex w-full justify-end">
            {/* Soft Radeon glow aura behind light portrait card */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-3 rounded-3xl bg-[radial-gradient(circle_at_30%_25%,rgba(237,28,36,0.28),transparent_58%),radial-gradient(circle_at_80%_75%,rgba(255,107,44,0.24),transparent_58%),radial-gradient(circle_at_50%_90%,rgba(124,58,237,0.20),transparent_62%)] blur-xl"
            />
            <div className="relative flex w-full flex-col overflow-hidden rounded-2xl border border-black/10 bg-white shadow-[0_20px_48px_-22px_rgba(200,16,46,0.32)]">
              {!imageError ? (
                <div className="relative aspect-[1/0.78] w-full overflow-hidden bg-[radial-gradient(circle_at_50%_28%,rgba(237,28,36,0.14)_0%,rgba(124,58,237,0.10)_48%,#FFFFFF_86%)] pt-2 sm:pt-3">
                  <img
                    src={PROFILE.portraitSrc}
                    alt={PROFILE.portraitAlt}
                    width={960}
                    height={945}
                    fetchPriority="high"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="h-full w-full scale-[1.18] origin-top object-cover object-top transition-transform duration-500 ease-out hover:scale-[1.21]"
                  />
                </div>
              ) : (
                <div className="flex aspect-[1/0.78] w-full flex-col items-center justify-center bg-white p-4 text-center">
                  <div className="font-display text-3xl font-extrabold text-[#C8102E] sm:text-4xl">
                    AP
                  </div>
                  <p className="mt-1 text-xs text-[#4D5566]">{PROFILE.name}</p>
                </div>
              )}

              <div className="relative z-10 hidden items-center justify-between gap-2 border-t border-black/10 bg-white px-4 py-3 text-xs text-[#4D5566] sm:flex">
                <span className="truncate font-semibold text-[#0E1118]">
                  CS &amp; Design · VTU
                </span>
                <span className="shrink-0 whitespace-nowrap font-mono font-medium text-[#C8102E] tabular-nums">
                  {PROFILE.timeline}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile-only lead copy & CTAs positioned cleanly right below the name+portrait pair */}
        <div className="mt-6 sm:hidden">
          <p className="font-display text-[1.45rem] leading-[1.18] font-semibold tracking-[-0.02em] text-[#0E1118]">
            I build AI systems with{' '}
            <span className="radeon-text-gradient">
              interfaces that show their reasoning.
            </span>
          </p>
          <p className="mt-3 text-[15px] leading-[1.65] text-[#454E5F]">
            From explainable deepfake audio detection and dual-hand gesture control to Prism—an
            auto-routing multi-agent AI app—I engineer full-stack machine learning products
            designed to be inspected, understood, and trusted in real use.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="radeon-btn inline-flex min-h-[46px] items-center gap-2 rounded-md px-5 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0"
            >
              <span>View projects</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-md border border-[#0E1118]/20 bg-white px-5 py-3 text-sm font-semibold text-[#0E1118] whitespace-nowrap shrink-0"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Email me</span>
            </a>
          </div>
        </div>

        {/* Full-width factual highlight strip below hero split */}
        <dl className="mt-12 grid grid-cols-2 border-y border-black/10 lg:mt-16 lg:grid-cols-4">
          {HERO_METRICS.map((metric, idx) => (
            <div
              key={metric.label}
              className={[
                'py-6 md:py-7',
                idx % 2 === 1 ? 'border-l border-black/10 pl-6 md:pl-8' : 'pr-6 md:pr-8',
                idx >= 2 ? 'border-t border-black/10 lg:border-t-0 lg:border-l lg:pl-8' : '',
              ].join(' ')}
            >
              <dt className="text-xs font-medium text-[#4D5566]">{metric.label}</dt>
              <dd
                className={`mt-1.5 font-mono text-2xl font-medium tracking-tight tabular-nums md:text-3xl ${METRIC_COLOR_CLASSES[idx] ?? 'text-[#0E1118]'}`}
              >
                {metric.value}
              </dd>
              <dd className="mt-1 text-xs text-[#5B6475]">{metric.detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
