import { ArrowDownRight, FileDown, Mail, MapPin } from "lucide-react";
import { resumeData } from "../../data/resume";
import { scrollToSection } from "../../hooks/useScrollProgress";
import { TechLogo } from "./TechLogo";

/**
 * Hero introduction card grounded directly in resumeData.bio.
 */
export function HeroOverlay() {
  return (
    <section
      id="section-hero"
      className="pointer-events-none relative flex min-h-screen items-center px-6 pt-20 sm:px-12 lg:px-20"
    >
      <div className="glass-panel pointer-events-auto max-w-xl rounded-2xl p-7 sm:p-9">
        <div className="flex items-center justify-between gap-4 border-b border-[#cfd4dc]/15 pb-4">
          <span className="text-xs font-medium text-[#adb4c0]">
            AI Engineer &amp; Python Backend Developer
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-[#7f8796]">
            <MapPin className="h-3.5 w-3.5 text-[#dca038]" />
            <span>{resumeData.bio.location}</span>
          </span>
        </div>

        <h1 className="mt-6 text-4xl font-bold tracking-[-0.02em] text-[#f3f4f6] sm:text-5xl">
          {resumeData.bio.name}
        </h1>
        <p className="mt-2 text-base font-semibold text-[#dca038] sm:text-lg">
          {resumeData.bio.title}
        </p>

        <p className="mt-4 max-w-[60ch] text-[15px] leading-relaxed text-[#cfd4dc] sm:text-base">
          {resumeData.bio.summary}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {resumeData.bio.featuredStack.map((tech) => (
            <span
              key={tech}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#cfd4dc]/15 bg-[#171a22] px-2.5 py-1 text-xs font-medium text-[#e5e7eb]"
            >
              <TechLogo name={tech} />
              <span>{tech}</span>
            </span>
          ))}
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => scrollToSection("projects")}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#dca038] px-4 py-2.5 text-sm font-semibold text-[#101217] transition-all duration-150 hover:bg-[#e8b04b] active:scale-[0.98]"
          >
            <span>View Projects</span>
            <ArrowDownRight className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => scrollToSection("contact")}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#cfd4dc]/20 bg-[#171a22] px-4 py-2.5 text-sm font-medium text-[#f3f4f6] transition-colors duration-150 hover:border-[#dca038]/55 active:scale-[0.98]"
          >
            <Mail className="h-4 w-4 text-[#dca038]" />
            <span>Get in Touch</span>
          </button>

          <a
            href="/Akhilesh_R_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-[#cfd4dc]/15 bg-[#111319] px-4 py-2.5 text-sm font-medium text-[#adb4c0] transition-colors duration-150 hover:border-[#dca038]/45 hover:text-[#f3f4f6]"
          >
            <FileDown className="h-4 w-4 text-[#dca038]" />
            <span>Resume PDF</span>
          </a>
        </div>
      </div>
    </section>
  );
}
