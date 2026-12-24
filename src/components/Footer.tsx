import { PROFILE } from '../data/portfolio';

export function Footer() {
  return (
    <footer className="border-t border-black/10 bg-[#F7F8FC]">
      <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-4 px-6 py-8 text-xs text-[#4D5566] sm:flex-row sm:items-center md:px-10">
        <p>
          © 2026 {PROFILE.name} · {PROFILE.location}
        </p>
        <div className="flex flex-wrap items-center gap-5">
          <a href="#about" className="transition-colors hover:text-[#0E1118]">
            About
          </a>
          <a href="#projects" className="transition-colors hover:text-[#0E1118]">
            Projects
          </a>
          <a href="#skills" className="transition-colors hover:text-[#0E1118]">
            Skills
          </a>
          <a href="#contact" className="transition-colors hover:text-[#0E1118]">
            Contact
          </a>
          <a href="#top" className="font-semibold text-[#C8102E] transition-colors hover:text-[#EA580C]">
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
