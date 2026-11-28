import { useState } from 'react';
import MarsVisual from '@/components/MarsVisual';
import InfoPanel, { QuestionBlock, ExpandableSection } from '@/components/InfoPanel';
import type { MarsHotspot } from '@/data/marsData';
import { useSuit } from '@/context/SuitContext';
import { ChevronRight, Database } from 'lucide-react';

export default function MarsScreen() {
  const [selected, setSelected] = useState<MarsHotspot | null>(null);
  const { setProgress, progress } = useSuit();
  const [visited, setVisited] = useState<Set<string>>(new Set());

  const handleSelect = (h: MarsHotspot) => {
    setSelected(h);
    const next = new Set(visited);
    next.add(h.id);
    setVisited(next);
    const newProgress = Math.max(progress, Math.round((next.size / 8) * 30));
    setProgress(newProgress);
  };

  return (
    <div className="min-h-screen pt-20 pb-12 px-4 sm:px-6 grid-overlay">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6 fade-in">
          <div className="flex items-center gap-2 mb-1">
            <Database size={16} className="text-[#5b8def]" />
            <span className="text-[11px] font-mono-tech text-[#5a6a83] tracking-widest">ENVIRONMENT ANALYSIS</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-wide">INTERACTIVE MARS</h1>
          <p className="text-sm text-[#7a8aa3] mt-1">
            Click on any hotspot to explore the Martian environment and its impact on spacesuit engineering.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-6 items-start">
          {/* Mars visual */}
          <div className="panel panel-glow clip-notch p-6 sm:p-8 fade-in">
            <div className="flex items-center justify-between mb-4">
              <span className="text-[10px] font-mono-tech text-[#5a6a83] tracking-wider">MARS · SOL 001</span>
              <span className="text-[10px] font-mono-tech text-[#5a6a83] tracking-wider">
                {visited.size}/8 EXPLORED
              </span>
            </div>
            <MarsVisual onSelect={handleSelect} selectedId={selected?.id ?? null} />
          </div>

          {/* Info panel or prompt */}
          <div className="lg:sticky lg:top-20">
            {selected ? (
              <InfoPanel
                title={selected.label.toUpperCase()}
                stemCategory={selected.stemCategory}
                stemTopic={selected.stemTopic}
                onClose={() => setSelected(null)}
              >
                <div className="space-y-4">
                  <p className="text-sm text-[#b0bcd0] leading-relaxed">{selected.summary}</p>

                  {/* Data */}
                  <div className="grid grid-cols-3 gap-2">
                    {selected.data.map((d) => (
                      <div key={d.label} className="border border-[rgba(64,96,150,0.2)] rounded-lg p-3 bg-[rgba(64,96,150,0.05)]">
                        <p className="text-[9px] font-mono-tech text-[#5a6a83] tracking-wider mb-1">{d.label.toUpperCase()}</p>
                        <p className="text-sm font-display font-bold text-white">{d.value}</p>
                      </div>
                    ))}
                  </div>

                  {/* Why it matters */}
                  <div>
                    <h4 className="text-sm font-display font-semibold text-[#e8704a] tracking-wide mb-2">
                      WHY DOES THIS MATTER?
                    </h4>
                    <p className="text-sm text-[#b0bcd0] leading-relaxed">{selected.whyItMatters}</p>
                  </div>

                  {/* Suit connection */}
                  <div className="border-l-2 border-[#5b8def] pl-3">
                    <h4 className="text-sm font-display font-semibold text-[#5b8def] tracking-wide mb-2">
                      SPACESUIT CONNECTION
                    </h4>
                    <p className="text-sm text-[#b0bcd0] leading-relaxed">{selected.suitConnection}</p>
                  </div>

                  {/* STEM */}
                  <div className="flex items-center gap-2 text-xs">
                    <span className="text-[#5a6a83] font-mono-tech">STEM CONNECTION:</span>
                    <span className="text-[#7da5f5] font-display font-semibold">{selected.stemCategory} — {selected.stemTopic}</span>
                  </div>

                  {/* Question */}
                  <QuestionBlock question={selected.question} answer={selected.learnMore} />

                  {/* Learn more */}
                  <ExpandableSection title="LEARN MORE">
                    {selected.learnMore}
                  </ExpandableSection>
                </div>
              </InfoPanel>
            ) : (
              <div className="panel clip-notch p-6 fade-in">
                <div className="flex items-center gap-2 mb-3">
                  <ChevronRight size={16} className="text-[#5b8def]" />
                  <h3 className="font-display text-sm font-bold text-white tracking-wide">SELECT A HOTSPOT</h3>
                </div>
                <p className="text-sm text-[#7a8aa3] leading-relaxed">
                  Click on any glowing point on Mars to reveal environmental data, its impact on the astronaut, and the engineering challenges it creates for the Argonaut suit.
                </p>
                <div className="hud-line my-4" />
                <p className="text-[11px] text-[#5a6a83] font-mono-tech">
                  Topics: Atmosphere · Pressure · Temperature · Radiation · Dust · Water · Gravity · Solar
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
