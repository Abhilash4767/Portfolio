import { PROFILE } from '../data/portfolio';

const PROFILE_FACTS = [
  {
    label: 'Education',
    value: `${PROFILE.degree} · ${PROFILE.institution}`,
    meta: `${PROFILE.timeline} · CGPA ${PROFILE.cgpa}`,
  },
  {
    label: 'Location',
    value: PROFILE.location,
  },
  {
    label: 'Languages',
    value: PROFILE.languages,
  },
  {
    label: 'Outside engineering',
    value: PROFILE.interests,
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden border-t border-black/10 bg-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/4 h-[300px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(255,107,44,0.12),transparent_70%)] blur-3xl"
      />
      <div className="relative z-10 mx-auto grid max-w-[1200px] grid-cols-1 gap-10 px-6 py-20 md:px-10 md:py-24 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <p className="text-sm font-semibold text-[#0E7490]">Background</p>
          <h2 className="mt-2 font-display text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.06] font-extrabold tracking-[-0.035em] text-[#0E1118]">
            About me
          </h2>
          <p className="mt-4 max-w-[28ch] text-sm leading-relaxed text-[#4D5566]">
            Engineering reliable ML pipelines alongside clear, human-centered interfaces.
          </p>
        </div>

        <div className="lg:col-span-8">
          <div className="space-y-5 text-base leading-[1.72] text-[#1E2430] md:text-[17px]">
            {PROFILE.aboutParagraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 24)} className="max-w-[62ch]">
                {paragraph}
              </p>
            ))}
          </div>

          <dl className="mt-12 divide-y divide-black/10 border-y border-black/10">
            {PROFILE_FACTS.map((fact) => (
              <div
                key={fact.label}
                className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-12 sm:gap-6 sm:items-baseline"
              >
                <dt className="text-sm font-semibold text-[#D9480F] sm:col-span-4">
                  {fact.label}
                </dt>
                <dd className="text-[15px] text-[#0E1118] sm:col-span-8">
                  <div>{fact.value}</div>
                  {fact.meta && (
                    <div className="mt-0.5 font-mono text-xs text-[#6D28D9] tabular-nums">
                      {fact.meta}
                    </div>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
