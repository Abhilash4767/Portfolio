import { useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0E1118]/50 p-4 backdrop-blur-[3px] md:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-black/10 bg-white p-6 shadow-[0_30px_80px_-24px_rgba(200,16,46,0.35)] md:p-7">
        <div className="flex items-start justify-between gap-4 border-b border-black/10 pb-4">
          <div>
            <p className="text-xs font-medium text-[#4D5566]">
              <span className="font-mono font-semibold text-[#D9480F]">{project.index}</span>
              <span aria-hidden="true" className="mx-2">·</span>
              <span className="font-semibold text-[#0E7490]">{project.categoryLabel}</span>
              <span aria-hidden="true" className="mx-2">·</span>
              <span className="font-mono tabular-nums">{project.year}</span>
              {project.status && (
                <>
                  <span aria-hidden="true" className="mx-2">·</span>
                  <span className="font-semibold text-[#C8102E]">
                    {project.status}
                  </span>
                </>
              )}
            </p>
            <h3
              id="project-modal-title"
              className="mt-1.5 font-display text-2xl font-bold tracking-[-0.025em] text-[#0E1118] md:text-[28px]"
            >
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            aria-label="Close case study dialog"
            onClick={onClose}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-black/15 bg-[#F7F8FC] text-[#0E1118] transition-colors hover:border-[#C8102E] hover:bg-[#FFF1F3]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 space-y-4">
          <div>
            <h4 className="font-display text-sm font-bold text-[#0E1118]">Overview</h4>
            <p className="mt-1 text-sm leading-relaxed text-[#454E5F] md:text-[15px]">
              {project.summary}
            </p>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold text-[#0E1118]">
              Problem it solves
            </h4>
            <p className="mt-1 text-sm leading-relaxed text-[#454E5F] md:text-[15px]">
              {project.problem}
            </p>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold text-[#0E1118]">
              Architecture flow
            </h4>
            <ol className="mt-2 grid grid-cols-1 gap-x-4 sm:grid-cols-2">
              {project.architecture.map((step, idx) => (
                <li
                  key={step}
                  className="flex items-baseline gap-2.5 border-b border-black/10 py-2 text-sm text-[#0E1118]"
                >
                  <span className="font-mono text-xs font-medium text-[#D9480F] tabular-nums">
                    0{idx + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold text-[#0E1118]">
              Key implementation notes
            </h4>
            <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-[#454E5F]">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C8102E]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-black/10 pt-4">
            <div className="text-xs text-[#4D5566]">Technologies used</div>
            <p className="mt-1 font-mono text-xs text-[#6D28D9]">
              {project.tech.join(' · ')}
            </p>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-black/10 pt-4">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="radeon-btn inline-flex min-h-[42px] items-center gap-2 rounded-md px-5 py-2.5 text-sm font-semibold text-white transition-all"
            >
              <span>View GitHub repository</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          )}

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={project.githubUrl ? 'inline-flex min-h-[42px] items-center gap-2 rounded-md border border-[#0E7490]/40 bg-[#0E7490]/[0.06] px-5 py-2.5 text-sm font-semibold text-[#0E7490] transition-colors hover:bg-[#0E7490]/12' : 'radeon-btn inline-flex min-h-[42px] items-center gap-2 rounded-md px-5 py-2.5 text-sm font-semibold text-white transition-all'}
            >
              <span>Visit live website</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
