import { Mail, FileText } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/8 bg-ink-950 px-6 py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 text-center sm:flex-row sm:justify-between sm:text-left">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-brass-400/25 bg-brass-400/[0.08] text-brass-300">
            <FileText className="h-4 w-4" />
          </span>
          <div>
            <p className="font-display text-[15px] text-paper-100">
              AI Resume Bullet Generator
            </p>
            <p className="font-body text-xs text-paper-500">
              Rule-based. Private. Free, always.
            </p>
          </div>
        </div>

        <div className="flex flex-col items-center gap-1 sm:items-start">
          <p className="font-body text-sm text-paper-300">Archita Nandi</p>
          <a
            href="mailto:your-email@example.com"
            className="flex items-center gap-1.5 font-body text-sm text-paper-500 transition-colors hover:text-brass-300"
          >
            <Mail className="h-3.5 w-3.5" />
            your-email@example.com
          </a>
        </div>

        <a
          href="https://digitalheroesco.com"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-secondary"
        >
          Built for Digital Heroes
        </a>
      </div>
    </footer>
  );
}
