import { useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolio';
import { filterProjects } from '../utils/portfolio';
import { ProjectModal } from './ProjectModal';

const FILTER_OPTIONS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All projects' },
  { id: 'ai-security', label: 'AI & Security' },
  { id: 'computer-vision', label: 'Computer Vision' },
  { id: 'full-stack', label: 'Full-Stack Web' },
];

function VeriVoxDiagram() {
  return (
    <div className="relative overflow-hidden rounded-xl border border-black/10 bg-[#F7F8FC] p-5 md:p-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 -right-12 h-36 w-36 rounded-full bg-[radial-gradient(circle,rgba(237,28,36,0.22),transparent_70%)] blur-2xl"
      />
      <div className="relative z-10 flex items-center justify-between text-xs text-[#4D5566]">
        <span className="font-semibold text-[#0E1118]">Inference Pipeline</span>
        <span className="font-mono font-medium text-[#D9480F]">Dual-Stream + SHAP</span>
      </div>
      <div className="relative z-10 mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {[
          { step: '01', name: 'Audio Input', sub: 'Librosa features', accent: 'text-[#0E7490]' },
          { step: '02', name: 'Feature Fusion', sub: 'CNN + Wav2Vec2', accent: 'text-[#6D28D9]' },
          { step: '03', name: 'Agentic Verdict', sub: 'Deepfake detection', accent: 'text-[#D9480F]' },
          { step: '04', name: 'Explanation', sub: 'SHAP timeline', accent: 'text-[#C8102E]' },
        ].map((node, index) => (
          <div
            key={node.step}
            className={[
              'rounded-lg border p-3.5 transition-colors',
              index === 3
                ? 'border-[#C8102E]/45 bg-[#FFF1F3] shadow-[0_8px_22px_-12px_rgba(200,16,46,0.45)]'
                : 'border-black/10 bg-white',
            ].join(' ')}
          >
            <div className={`font-mono text-[11px] font-medium tabular-nums ${node.accent}`}>
              {node.step}
            </div>
            <div className="mt-1.5 font-display text-sm font-bold text-[#0E1118]">
              {node.name}
            </div>
            <div className="mt-0.5 text-xs text-[#4D5566]">{node.sub}</div>
          </div>
        ))}
      </div>
      <div className="relative z-10 mt-5 flex h-11 items-end gap-[3px]" aria-hidden="true">
        {[24, 42, 68, 38, 55, 82, 46, 30, 62, 44, 70, 35, 58, 92, 74, 88, 66, 95, 54, 40, 64, 36, 48, 28, 52, 40, 32, 44].map(
          (height, idx) => (
            <span
              key={idx}
              style={{ height: `${height}%` }}
              className={`flex-1 rounded-[1.5px] ${
                idx >= 13 && idx <= 17
                  ? 'bg-gradient-to-t from-[#C8102E] to-[#FF6B2C]'
                  : 'bg-[#CFD5E2]'
              }`}
            />
          ),
        )}
      </div>
    </div>
  );
}

function GestureLandmarkDiagram() {
  return (
    <div className="relative overflow-hidden rounded-xl border border-black/10 bg-[#F7F8FC] p-5 md:p-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-12 -left-12 h-36 w-36 rounded-full bg-[radial-gradient(circle,rgba(124,58,237,0.22),transparent_70%)] blur-2xl"
      />
      <div className="relative z-10 flex items-center justify-between text-xs text-[#4D5566]">
        <span className="font-semibold text-[#0E1118]">Coordinate Mapping</span>
        <span className="font-mono font-medium text-[#0E7490]">OpenCV + MediaPipe</span>
      </div>
      <div className="relative z-10 mt-4 grid grid-cols-1 gap-4 sm:grid-cols-12 sm:items-center">
        <div className="sm:col-span-7">
          <svg
            viewBox="0 0 320 132"
            className="h-[120px] w-full rounded-lg border border-black/10 bg-white"
            role="img"
            aria-label="Schematic of dual-hand gesture landmarks mapped to desktop screen coordinates"
          >
            {[40, 80, 120, 160, 200, 240, 280].map((x) => (
              <line key={`v-${x}`} x1={x} y1="0" x2={x} y2="132" stroke="rgba(14,17,24,0.06)" strokeWidth="1" />
            ))}
            {[33, 66, 99].map((y) => (
              <line key={`h-${y}`} x1="0" y1={y} x2="320" y2={y} stroke="rgba(14,17,24,0.06)" strokeWidth="1" />
            ))}

            <g stroke="#6D28D9" strokeWidth="1.6" fill="none">
              <polyline points="68,104 68,78 52,58" />
              <polyline points="68,78 68,46 68,30" />
              <polyline points="68,78 82,42 84,26" />
              <polyline points="68,78 96,50 100,36" />
              <polyline points="68,104 94,88 104,74" />
            </g>
            {[
              [68, 104], [68, 78], [52, 58], [68, 46], [68, 30], [82, 42], [84, 26], [96, 50], [100, 36], [94, 88], [104, 74],
            ].map(([cx, cy], idx) => (
              <circle
                key={`l-${idx}`}
                cx={cx}
                cy={cy}
                r={idx === 6 ? 4.4 : 2.8}
                fill={idx === 6 ? '#C8102E' : '#0E7490'}
              />
            ))}

            <path
              d="M 116 44 C 154 28, 178 46, 206 52"
              fill="none"
              stroke="#EA580C"
              strokeWidth="1.6"
              strokeDasharray="4 4"
            />
            <circle cx="206" cy="52" r="3.6" fill="#EA580C" />

            <rect x="206" y="24" width="94" height="84" rx="6" fill="#F7F8FC" stroke="#0E1118" strokeWidth="1.4" />
            <line x1="206" y1="38" x2="300" y2="38" stroke="rgba(14,17,24,0.12)" strokeWidth="1" />
            <path d="M 244 62 L 244 82 L 251 76 L 257 85 L 261 82 L 255 73 L 263 72 Z" fill="#C8102E" />
            <text x="216" y="99" fontSize="8" fill="#4D5566" fontFamily="IBM Plex Mono, monospace">
              (x, y) mapped
            </text>
          </svg>
        </div>
        <div className="sm:col-span-5 space-y-2.5 text-xs text-[#4D5566]">
          <div className="flex justify-between border-b border-black/10 pb-2">
            <span>Move</span>
            <span className="font-semibold text-[#0E7490]">Pointer landmark</span>
          </div>
          <div className="flex justify-between border-b border-black/10 pb-2">
            <span>Click &amp; Drag</span>
            <span className="font-semibold text-[#D9480F]">Pinch threshold</span>
          </div>
          <div className="flex justify-between">
            <span>Scroll</span>
            <span className="font-semibold text-[#6D28D9]">Dual-hand axis</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function CampusHireDiagram() {
  return (
    <div className="relative overflow-hidden rounded-xl border border-black/10 bg-[#F7F8FC] p-5 md:p-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 -right-12 h-36 w-36 rounded-full bg-[radial-gradient(circle,rgba(14,124,123,0.22),transparent_70%)] blur-2xl"
      />
      <div className="relative z-10 flex items-center justify-between text-xs text-[#4D5566]">
        <span className="font-semibold text-[#0E1118]">Placement Pipeline</span>
        <span className="font-mono font-medium text-[#0E7C7B]">Workers + D1 / FastAPI</span>
      </div>
      <div className="relative z-10 mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {[
          { step: '01', name: 'Drive & Eligibility', sub: 'CGPA, branch & backlogs', accent: 'text-[#0E7C7B]' },
          { step: '02', name: 'Applications', sub: 'Resumes & bulk shortlist', accent: 'text-[#0E7490]' },
          { step: '03', name: 'Interviews', sub: 'Rounds, panels & links', accent: 'text-[#6D28D9]' },
          { step: '04', name: 'Live Analytics', sub: 'Chart.js & CSV reports', accent: 'text-[#D9480F]' },
        ].map((node, index) => (
          <div
            key={node.step}
            className={[
              'rounded-lg border p-3.5 transition-colors',
              index === 0
                ? 'border-[#0E7C7B]/40 bg-[#E3F2F1]/70 shadow-[0_8px_22px_-12px_rgba(14,124,123,0.35)]'
                : 'border-black/10 bg-white',
            ].join(' ')}
          >
            <div className={`font-mono text-[11px] font-medium tabular-nums ${node.accent}`}>
              {node.step}
            </div>
            <div className="mt-1.5 font-display text-sm font-bold text-[#0E1118]">
              {node.name}
            </div>
            <div className="mt-0.5 text-xs text-[#4D5566]">{node.sub}</div>
          </div>
        ))}
      </div>
      <div className="relative z-10 mt-5 grid grid-cols-4 gap-2 text-center">
        {[
          { label: 'Applied', w: '100%', color: 'bg-[#5B7C99]' },
          { label: 'Shortlist', w: '72%', color: 'bg-[#E0A526]' },
          { label: 'Interview', w: '48%', color: 'bg-[#0284C7]' },
          { label: 'Selected', w: '32%', color: 'bg-[#0E7C7B]' },
        ].map((stage) => (
          <div key={stage.label} className="rounded-md border border-black/8 bg-white px-2 py-2">
            <div className="mx-auto h-1.5 w-full overflow-hidden rounded-full bg-[#ECEFF6]">
              <div className={`h-full rounded-full ${stage.color}`} style={{ width: stage.w }} />
            </div>
            <div className="mt-1.5 font-mono text-[10px] font-medium text-[#4D5566]">
              {stage.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function PrismDiagram() {
  return (
    <div className="relative overflow-hidden rounded-xl border border-black/10 bg-[#F7F8FC] p-5 md:p-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 -right-12 h-40 w-40 rounded-full bg-[radial-gradient(circle,rgba(99,102,241,0.22),transparent_70%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-[radial-gradient(circle,rgba(6,182,212,0.18),transparent_70%)] blur-2xl"
      />
      <div className="relative z-10 flex items-center justify-between text-xs text-[#4D5566]">
        <span className="font-semibold text-[#0E1118]">Smart Auto-Router</span>
        <span className="font-mono font-medium text-[#6D28D9]">RLS Sync · PWA &amp; Mobile</span>
      </div>
      <div className="relative z-10 mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {[
          { step: '01', name: 'Code Builder', sub: 'Live preview & ZIP', accent: 'text-[#4F46E5]' },
          { step: '02', name: 'Web Research', sub: '7 cited live sources', accent: 'text-[#0E7490]' },
          { step: '03', name: 'Auto Photo Edit', sub: 'Vision + WASM cutout', accent: 'text-[#7C3AED]' },
          { step: '04', name: 'Data Analyst', sub: 'In-browser Python', accent: 'text-[#047857]' },
        ].map((node, index) => (
          <div
            key={node.step}
            className={[
              'rounded-lg border p-3.5 transition-colors',
              index === 0
                ? 'border-[#6366F1]/40 bg-[#EEF2FF] shadow-[0_8px_22px_-12px_rgba(99,102,241,0.4)]'
                : 'border-black/10 bg-white',
            ].join(' ')}
          >
            <div className={`font-mono text-[11px] font-medium tabular-nums ${node.accent}`}>
              {node.step}
            </div>
            <div className="mt-1.5 font-display text-sm font-bold text-[#0E1118]">
              {node.name}
            </div>
            <div className="mt-0.5 text-xs text-[#4D5566]">{node.sub}</div>
          </div>
        ))}
      </div>
      <div className="relative z-10 mt-5">
        <div className="h-2 w-full overflow-hidden rounded-full bg-[#E5E7F0]">
          <div className="h-full w-full rounded-full bg-gradient-to-r from-[#6366F1] via-[#8B5CF6] to-[#06B6D4]" />
        </div>
        <div className="mt-2 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] font-medium text-[#4D5566]">
          <span>Camera · Audio · Media · Docs · Data</span>
          <span className="text-[#0E7490]">Web · Android · iOS</span>
        </div>
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const visibleProjects = filterProjects(PROJECTS, activeFilter);

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[#F7F8FC]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 right-[-160px] h-[440px] w-[440px] rounded-full bg-[radial-gradient(circle,rgba(124,58,237,0.12),transparent_70%)] blur-3xl"
      />
      <div className="relative z-10 mx-auto max-w-[1200px] px-6 py-20 md:px-10 md:py-24">
        <div className="flex flex-col justify-between gap-6 border-b border-black/10 pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold text-[#D9480F]">Selected Work</p>
            <h2 className="mt-2 font-display text-[clamp(2rem,3.6vw,3rem)] leading-[1.04] font-extrabold tracking-[-0.035em] text-[#0E1118]">
              Projects
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by domain"
            className="inline-flex w-fit flex-wrap items-center gap-1 rounded-lg border border-black/10 bg-[#ECEFF6] p-1"
          >
            {FILTER_OPTIONS.map((option) => {
              const isSelected = activeFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(option.id)}
                  className={`rounded-md px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-all duration-150 ${
                    isSelected
                      ? 'bg-gradient-to-r from-[#C8102E] to-[#EA580C] text-white shadow-[0_4px_14px_-4px_rgba(237,28,36,0.5)]'
                      : 'text-[#4D5566] hover:text-[#0E1118]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8">
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              className="group grid grid-cols-1 gap-8 rounded-2xl border border-black/10 bg-white p-6 shadow-[0_14px_40px_-30px_rgba(14,17,24,0.16)] transition-all duration-200 hover:border-[#C8102E]/45 hover:shadow-[0_20px_50px_-28px_rgba(200,16,46,0.28)] md:p-8 lg:grid-cols-12 lg:items-center"
            >
              <div className="lg:col-span-6">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#4D5566]">
                  <span className="font-mono font-semibold text-[#D9480F] tabular-nums">
                    {project.index}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span
                    className={
                      project.id === 'verivox'
                        ? 'font-semibold text-[#C8102E]'
                        : project.id === 'campushire'
                          ? 'font-semibold text-[#0E7C7B]'
                          : project.id === 'prism'
                            ? 'font-semibold text-[#6D28D9]'
                            : 'font-semibold text-[#0E7490]'
                    }
                  >
                    {project.categoryLabel}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{project.year}</span>
                  {project.status && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="font-semibold text-[#D9480F]">
                        {project.status}
                      </span>
                    </>
                  )}
                </div>

                <h3 className="mt-3 font-display text-[clamp(1.5rem,2.4vw,2rem)] leading-[1.12] font-bold tracking-[-0.025em] text-[#0E1118]">
                  {project.title}
                </h3>

                <p className="mt-4 max-w-[56ch] text-[15px] leading-[1.68] text-[#454E5F]">
                  {project.summary}
                </p>

                <p className="mt-5 font-mono text-xs leading-relaxed text-[#6D28D9]">
                  {project.tech.join(' · ')}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="radeon-btn inline-flex min-h-[42px] items-center gap-2 rounded-md px-4 py-2 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-all"
                  >
                    <span>Inspect case study</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#0E1118] underline decoration-black/25 underline-offset-4 transition-colors hover:text-[#C8102E] hover:decoration-[#C8102E] whitespace-nowrap shrink-0"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#0E7490] underline decoration-[#0E7490]/35 underline-offset-4 transition-colors hover:text-[#0891B2] whitespace-nowrap shrink-0"
                    >
                      <span>Visit live site</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>

              <div className="lg:col-span-6">
                {project.id === 'verivox' ? (
                  <VeriVoxDiagram />
                ) : project.id === 'virtual-mouse' ? (
                  <GestureLandmarkDiagram />
                ) : project.id === 'prism' ? (
                  <PrismDiagram />
                ) : (
                  <CampusHireDiagram />
                )}
              </div>
            </article>
          ))}
        </div>

        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      </div>
    </section>
  );
}
