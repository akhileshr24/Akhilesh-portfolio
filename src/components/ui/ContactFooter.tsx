import { useState } from "react";
import {
  ArrowUp,
  Check,
  Copy,
  ExternalLink,
  FileDown,
  Github,
  Linkedin,
  Mail,
  Phone,
} from "lucide-react";
import { resumeData } from "../../data/resume";
import { scrollToSection } from "../../hooks/useScrollProgress";

function LinkIcon({ id }: { id: string }) {
  switch (id) {
    case "github":
      return <Github className="h-4 w-4 text-[#dca038]" />;
    case "linkedin":
      return <Linkedin className="h-4 w-4 text-[#dca038]" />;
    case "phone":
      return <Phone className="h-4 w-4 text-[#adb4c0]" />;
    default:
      return <Mail className="h-4 w-4 text-[#dca038]" />;
  }
}

/**
 * Closing contact panel with one-click copy-to-clipboard email,
 * direct links, and back-to-top navigation.
 */
export function ContactFooter() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(resumeData.bio.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="section-contact"
      className="pointer-events-none relative flex min-h-screen items-center px-6 py-20 sm:px-12 lg:px-20"
    >
      <div className="glass-panel pointer-events-auto w-full max-w-xl rounded-2xl p-6 sm:p-8">
        <h2 className="text-3xl font-bold tracking-[-0.02em] text-[#f3f4f6]">
          Get in Touch
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[#adb4c0]">
          Based in {resumeData.bio.location}. Open to Python backend and applied
          AI engineering roles—reach out directly below.
        </p>

        <div className="mt-6 flex flex-col gap-2 rounded-xl border border-[#cfd4dc]/15 bg-[#111319] p-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2.5 overflow-hidden">
            <Mail className="h-4 w-4 shrink-0 text-[#dca038]" />
            <span className="truncate font-mono text-sm text-[#f3f4f6]">
              {resumeData.bio.email}
            </span>
          </div>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[#dca038] px-3.5 py-2 text-xs font-semibold text-[#101217] transition-colors duration-150 hover:bg-[#e8b04b]"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Copy Email</span>
              </>
            )}
          </button>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {resumeData.links.map((link) => (
            <a
              key={link.id}
              href={link.url}
              target={
                link.id === "email" || link.id === "phone"
                  ? undefined
                  : "_blank"
              }
              rel={
                link.id === "email" || link.id === "phone"
                  ? undefined
                  : "noopener noreferrer"
              }
              className="flex items-center justify-between gap-2 rounded-xl border border-[#cfd4dc]/12 bg-[#13161d] px-3.5 py-2.5 transition-colors duration-150 hover:border-[#dca038]/50"
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <LinkIcon id={link.id} />
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-[#f3f4f6]">
                    {link.label}
                  </div>
                  <div className="truncate font-mono text-[11px] text-[#7f8796]">
                    {link.displayValue}
                  </div>
                </div>
              </div>
              <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#7f8796]" />
            </a>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#cfd4dc]/15 pt-5 text-xs text-[#7f8796]">
          <a
            href="/Akhilesh_R_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-medium text-[#dca038] hover:text-[#e8b04b]"
          >
            <FileDown className="h-3.5 w-3.5" />
            <span>Download Resume PDF</span>
          </a>

          <button
            type="button"
            onClick={() => scrollToSection("hero")}
            className="inline-flex cursor-pointer items-center gap-1.5 font-medium text-[#adb4c0] transition-colors hover:text-[#f3f4f6]"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
