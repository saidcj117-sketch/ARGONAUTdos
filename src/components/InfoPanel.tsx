import { useState, type ReactNode } from 'react';
import { X, ChevronRight, FlaskConical, AlertCircle } from 'lucide-react';

interface InfoPanelProps {
  title: string;
  subtitle?: string;
  stemCategory?: string;
  stemTopic?: string;
  onClose: () => void;
  children: ReactNode;
}

export default function InfoPanel({ title, subtitle, stemCategory, stemTopic, onClose, children }: InfoPanelProps) {
  return (
    <div className="panel panel-glow clip-notch slide-in-right p-5 sm:p-6 max-h-[70vh] overflow-y-auto">
      {/* Header */}
      <div className="flex items-start justify-between gap-4 mb-4">
        <div>
          <h3 className="font-display text-lg sm:text-xl font-bold text-white tracking-wide">{title}</h3>
          {subtitle && <p className="text-sm text-[#7a8aa3] mt-1">{subtitle}</p>}
        </div>
        <button
          onClick={onClose}
          className="shrink-0 w-8 h-8 rounded-md border border-[rgba(64,96,150,0.3)] text-[#7a8aa3] hover:text-white hover:bg-[rgba(232,60,60,0.15)] hover:border-[rgba(232,60,60,0.4)] transition-colors flex items-center justify-center"
          aria-label="Close panel"
        >
          <X size={16} />
        </button>
      </div>

      {stemCategory && (
        <div className="flex items-center gap-2 mb-4">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[rgba(91,141,239,0.12)] border border-[rgba(91,141,239,0.25)] text-[11px] font-display font-semibold text-[#7da5f5] tracking-wide">
            <FlaskConical size={11} />
            {stemCategory.toUpperCase()}
          </span>
          {stemTopic && <span className="text-[11px] text-[#5a6a83] font-mono-tech">{stemTopic}</span>}
        </div>
      )}

      <div className="hud-line mb-4" />

      {children}
    </div>
  );
}

interface ExpandableSectionProps {
  title: string;
  children: ReactNode;
  defaultOpen?: boolean;
  icon?: typeof AlertCircle;
}

export function ExpandableSection({ title, children, defaultOpen = false }: ExpandableSectionProps) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border border-[rgba(64,96,150,0.2)] rounded-lg overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-4 py-3 bg-[rgba(64,96,150,0.08)] hover:bg-[rgba(64,96,150,0.15)] transition-colors"
      >
        <span className="text-sm font-display font-semibold text-white tracking-wide">{title}</span>
        <ChevronRight
          size={16}
          className={`text-[#5b8def] transition-transform duration-200 ${open ? 'rotate-90' : ''}`}
        />
      </button>
      {open && (
        <div className="px-4 py-3 fade-in">
          <p className="text-sm text-[#b0bcd0] leading-relaxed">{children}</p>
        </div>
      )}
    </div>
  );
}

interface QuestionBlockProps {
  question: string;
  answer: string;
}

export function QuestionBlock({ question, answer }: QuestionBlockProps) {
  const [revealed, setRevealed] = useState(false);
  return (
    <div className="mt-4 border border-[rgba(232,140,74,0.2)] rounded-lg p-4 bg-[rgba(232,140,74,0.04)]">
      <div className="flex items-start gap-2 mb-2">
        <AlertCircle size={16} className="text-[#e88c4a] shrink-0 mt-0.5" />
        <p className="text-sm text-[#e8c098] font-medium">{question}</p>
      </div>
      <button
        onClick={() => setRevealed(!revealed)}
        className="text-xs font-display font-semibold text-[#e88c4a] hover:text-[#f0a060] tracking-wider transition-colors"
      >
        {revealed ? 'HIDE ANSWER' : 'SHOW ANSWER'}
      </button>
      {revealed && (
        <p className="text-sm text-[#b0bcd0] mt-2 fade-in leading-relaxed">{answer}</p>
      )}
    </div>
  );
}
