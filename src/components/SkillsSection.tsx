import { useState } from 'react';
import {
  CERTIFICATES,
  SKILL_GROUPS,
  type SkillCategory,
} from '../data/portfolio';
import { filterSkills } from '../utils/portfolio';

const SKILL_FILTERS: { id: SkillCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'languages', label: 'Languages' },
  { id: 'ai-ml', label: 'AI & ML' },
  { id: 'web', label: 'Web' },
  { id: 'tools', label: 'Tools & Design' },
];

const CARD_ACCENTS: Record<string, { border: string; label: string; glow: string }> = {
  languages: {
    border: 'hover:border-[#EA580C]/55',
    label: 'text-[#D9480F]',
    glow: 'from-[#FFF4ED]',
  },
  'ai-ml': {
    border: 'hover:border-[#C8102E]/55',
    label: 'text-[#C8102E]',
    glow: 'from-[#FFF1F3]',
  },
  web: {
    border: 'hover:border-[#7C3AED]/55',
    label: 'text-[#6D28D9]',
    glow: 'from-[#F5F2FF]',
  },
  tools: {
    border: 'hover:border-[#0E7490]/55',
    label: 'text-[#0E7490]',
    glow: 'from-[#EEF9FC]',
  },
};

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<SkillCategory>('all');
  const visibleGroups = filterSkills(SKILL_GROUPS, selectedCategory);

  return (
    <section
      id="skills"
      className="relative overflow-hidden border-t border-black/10 bg-[#F7F8FC]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-[-140px] h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,rgba(237,28,36,0.12),transparent_70%)] blur-3xl"
      />
      <div className="relative z-10 mx-auto max-w-[1200px] px-6 py-20 md:px-10 md:py-24">
        <div className="flex flex-col justify-between gap-6 border-b border-black/10 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="text-sm font-semibold text-[#6D28D9]">Capabilities</p>
            <h2 className="mt-2 font-display text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.06] font-extrabold tracking-[-0.035em] text-[#0E1118]">
              Skills &amp; Certificates
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="inline-flex w-fit max-w-full flex-wrap items-center gap-1 rounded-lg border border-black/10 bg-[#ECEFF6] p-1"
          >
            {SKILL_FILTERS.map((option) => {
              const isSelected = selectedCategory === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(option.id)}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-all duration-150 ${
                    isSelected
                      ? 'bg-gradient-to-r from-[#C8102E] to-[#EA580C] text-white shadow-[0_4px_14px_-4px_rgba(237,28,36,0.45)]'
                      : 'text-[#4D5566] hover:text-[#0E1118]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Hairline skill matrix with subtle pastel Radeon light tints */}
        <div
          className={`mt-10 grid grid-cols-1 gap-x-8 gap-y-6 ${
            visibleGroups.length > 1 ? 'md:grid-cols-2' : 'max-w-2xl'
          }`}
        >
          {visibleGroups.map((group) => {
            const theme = CARD_ACCENTS[group.id] || CARD_ACCENTS['ai-ml'];
            return (
              <div
                key={group.id}
                className={`rounded-xl border border-black/10 bg-gradient-to-br ${theme.glow} via-white to-white p-6 shadow-[0_10px_30px_-24px_rgba(14,17,24,0.16)] transition-all duration-200 ${theme.border}`}
              >
                <h3 className={`font-display text-lg font-bold tracking-[-0.015em] ${theme.label}`}>
                  {group.label}
                </h3>
                <p className="mt-1 text-sm text-[#4D5566]">{group.description}</p>
                <p className="mt-4 border-t border-black/10 pt-4 font-mono text-[13px] leading-7 text-[#0E1118]">
                  {group.items.join(' · ')}
                </p>
              </div>
            );
          })}
        </div>

        {/* Certificates ledger */}
        <div className="mt-16">
          <div className="flex items-baseline justify-between gap-4 pb-4">
            <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-[#0E1118]">
              Certifications
            </h3>
            <span className="font-mono text-xs font-medium text-[#D9480F] tabular-nums">
              0{CERTIFICATES.length} completed
            </span>
          </div>

          <ul className="divide-y divide-black/10 border-y border-black/10">
            {CERTIFICATES.map((cert, index) => (
              <li
                key={cert.id}
                className="grid grid-cols-1 gap-1 py-4 transition-colors duration-150 hover:bg-white md:grid-cols-12 md:items-baseline md:gap-4 md:px-2"
              >
                <span className="hidden font-mono text-xs font-medium text-[#6D28D9] tabular-nums md:col-span-1 md:inline">
                  0{index + 1}
                </span>
                <span className="text-[15px] font-semibold text-[#0E1118] md:col-span-6">
                  {cert.title}
                </span>
                <span className="text-sm font-semibold text-[#C8102E] md:col-span-3">
                  {cert.issuer}
                </span>
                <span className="text-xs text-[#4D5566] md:col-span-2 md:text-right">
                  {cert.domain}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
