import { useState, useCallback } from 'react';
import SuitVisual3D, { suitPartInfo, type SuitPartId } from '@/components/SuitVisual3D';
import { useSuit } from '@/context/SuitContext';
import { Shirt, FlaskConical, Eye } from 'lucide-react';

export default function ArgonautScreen() {
  const [selectedPart, setSelectedPart] = useState<SuitPartId | null>(null);
  const { setProgress, progress } = useSuit();
  const [visited, setVisited] = useState<Set<string>>(new Set());

  const handleSelect = useCallback((id: SuitPartId) => {
    setSelectedPart(id);
    const next = new Set(visited);
    next.add(id);
    setVisited(next);
    const newProgress = Math.max(progress, 30 + Math.round((next.size / 10) * 25));
    setProgress(newProgress);
  }, [visited, progress, setProgress]);

  const partInfo = selectedPart ? suitPartInfo.find((p) => p.id === selectedPart) : null;

  return (
    <div className="min-h-screen pt-20 pb-12 px-4 sm:px-6 grid-overlay">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6 fade-in">
          <div className="flex items-center gap-2 mb-1">
            <Shirt size={16} className="text-[#5b8def]" />
            <span className="text-[11px] font-mono-tech text-[#5a6a83] tracking-widest">INTERACTIVE SUIT EXPLORATION</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-wide">INTERACTIVE ARGONAUT</h1>
          <p className="text-sm text-[#7a8aa3] mt-1">
            Rotate, zoom, and select parts to explore the science behind a conceptual Mars surface suit.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-6 items-start">
          {/* Left: 3D Suit + detail panel */}
          <div className="space-y-4">
            {/* Quick part selector — for touch-friendliness */}
            <div className="panel clip-notch p-4">
              <p className="text-[10px] font-mono-tech text-[#5a6a83] tracking-wider mb-3">QUICK SELECT</p>
              <div className="flex flex-wrap gap-2">
                {suitPartInfo.map((part) => (
                  <button
                    key={part.id}
                    onClick={() => handleSelect(part.id)}
                    className={`px-2.5 py-1.5 rounded-md text-[10px] font-display font-semibold tracking-wide transition-all border ${
                      selectedPart === part.id
                        ? 'bg-[rgba(91,141,239,0.2)] border-[#5b8def] text-white'
                        : visited.has(part.id)
                          ? 'bg-[rgba(91,141,239,0.06)] border-[rgba(91,141,239,0.15)] text-[#7da5f5]'
                          : 'bg-[rgba(64,96,150,0.05)] border-[rgba(64,96,150,0.15)] text-[#7a8aa3] hover:text-white hover:border-[rgba(91,141,239,0.3)]'
                    }`}
                  >
                    {part.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="panel panel-glow clip-notch p-6 fade-in">
              <div className="flex items-center justify-between mb-4">
                <span className="text-[10px] font-mono-tech text-[#5a6a83] tracking-wider">ARGONAUT · MARS SURFACE SUIT</span>
                <span className="text-[10px] font-mono-tech text-[#5a6a83] tracking-wider">
                  {visited.size}/10 PARTS
                </span>
              </div>

              <SuitVisual3D />
            </div>

            {/* Part detail panel */}
            {partInfo && (
              <div className="panel clip-notch p-6 scale-in">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <Eye size={16} className="text-[#5b8def]" />
                    <h3 className="font-display text-lg font-bold text-white tracking-wide">{partInfo.name.toUpperCase()}</h3>
                  </div>
                  <button
                    onClick={() => setSelectedPart(null)}
                    className="text-[10px] font-mono-tech text-[#5a6a83] hover:text-white transition-colors tracking-wider"
                  >
                    CLOSE ✕
                  </button>
                </div>
                <div className="hud-line mb-4" />

                <div className="flex items-center gap-2 mb-4">
                  <FlaskConical size={11} className="text-[#7da5f5]" />
                  <span className="text-[11px] text-[#7da5f5] font-display font-semibold">{partInfo.stemCategory}</span>
                </div>

                <div className="space-y-4">
                  <InfoBlock label="WHAT IS IT?" text={partInfo.whatIsIt} />
                  <InfoBlock label="WHAT DOES IT DO?" text={partInfo.whatDoesItDo} />
                  <InfoBlock label="WHAT MARS PROBLEM DOES IT SOLVE?" text={partInfo.marsProblem} />
                  <div className="border-l-2 border-[#5b8def] pl-3">
                    <p className="text-[10px] font-mono-tech text-[#5a6a83] tracking-wider mb-1">RELATED CONCEPT</p>
                    <p className="text-sm text-[#b0bcd0] leading-relaxed">{partInfo.concept}</p>
                  </div>
                  <div className="border-l-2 border-[#ef6b6b] pl-3">
                    <p className="text-[10px] font-mono-tech text-[#5a6a83] tracking-wider mb-1">WHAT COULD HAPPEN IF IT FAILS?</p>
                    <p className="text-sm text-[#b0bcd0] leading-relaxed">{partInfo.failureRisk}</p>
                  </div>
                </div>
              </div>
            )}

          </div>

          {/* Right: Educational note (no configuration spoilers) */}
          <div className="lg:sticky lg:top-20 space-y-4">
            <div className="panel clip-notch p-5">
              <div className="flex items-center gap-2 mb-3">
                <Shirt size={15} className="text-[#5b8def]" />
                <h3 className="font-display text-sm font-bold text-white tracking-wide">EXPLORE THE SUIT</h3>
              </div>
              <div className="hud-line mb-4" />
              <p className="text-sm text-[#b0bcd0] leading-relaxed mb-3">
                Rotate the suit to inspect it from every angle. Select any part above to learn what it does, what Martian challenge it addresses, and what could happen if it fails.
              </p>
              <p className="text-sm text-[#b0bcd0] leading-relaxed mb-3">
                The rear view shows the rear-entry hatch and the PLSS life-support backpack.
              </p>
              <p className="text-xs text-[#7a8aa3] leading-relaxed">
                When you are ready to design your own mission, go to the Mission section to configure the suit and test it on the Martian surface.
              </p>
            </div>

            <div className="panel clip-notch p-4">
              <p className="text-[10px] font-mono-tech text-[#5a6a83] tracking-wider mb-2">PARTS DISCOVERED</p>
              <p className="text-sm text-[#b0bcd0]">
                {visited.size} of 10 parts explored.
              </p>
              {visited.size < 10 && (
                <p className="text-xs text-[#5a6a83] mt-1">
                  Keep selecting parts to discover the full suit.
                </p>
              )}
              {visited.size === 10 && (
                <p className="text-xs text-[#4ade80] mt-1">
                  All parts explored. You understand the suit architecture.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoBlock({ label, text }: { label: string; text: string }) {
  return (
    <div>
      <p className="text-[10px] font-mono-tech text-[#5a6a83] tracking-wider mb-1">{label}</p>
      <p className="text-sm text-[#b0bcd0] leading-relaxed">{text}</p>
    </div>
  );
}
