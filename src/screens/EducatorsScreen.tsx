import { useSuit } from '@/context/SuitContext';
import {
  ClipboardList,
  GraduationCap,
  Wrench,
  Compass,
  Search,
  PencilRuler,
  FlaskConical,
  TestTube2,
  RotateCw,
  TrendingUp,
  BookOpen,
  Lightbulb,
} from 'lucide-react';
import type { View } from '@/components/NavBar';

interface EducatorsScreenProps {
  onNavigate: (v: View) => void;
}

export default function EducatorsScreen({ onNavigate }: EducatorsScreenProps) {
  const { config, progress, resetAll, clearSimResult } = useSuit();

  const methodology = [
    { icon: Compass, label: 'EXPLORE', desc: 'Students investigate the Martian environment and its challenges.' },
    { icon: Search, label: 'INVESTIGATE', desc: 'They study each suit system and the science behind it.' },
    { icon: PencilRuler, label: 'DESIGN', desc: 'They configure Argonaut using the available parameters.' },
    { icon: TestTube2, label: 'TEST', desc: 'They run a simulated Mars surface mission.' },
    { icon: RotateCw, label: 'FAIL', desc: 'They observe what went wrong and why — failure is part of learning.' },
    { icon: TrendingUp, label: 'IMPROVE', desc: 'They redesign and try again until the astronaut survives.' },
  ];

  const handsOnChallenges = [
    { icon: Wrench, title: 'Thermal Insulation', desc: 'Test different materials as insulators around a warm object. Measure how quickly each loses heat in a cold environment.' },
    { icon: ClipboardList, title: 'Pressure', desc: 'Explore how a sealed container behaves under pressure differences. Discuss what happens to the human body at low pressure.' },
    { icon: FlaskConical, title: 'Filtration', desc: 'Build a simple filter to remove particles from water or air. Relate it to how the suit removes CO₂ from the atmosphere.' },
    { icon: Lightbulb, title: 'Energy Management', desc: 'Given a limited battery, power different small devices and calculate how long the battery lasts. Trade off between devices.' },
    { icon: BookOpen, title: 'Material Selection', desc: 'Examine different fabrics and materials for flexibility, strength, and permeability. Discuss why spacesuits need multiple layers.' },
  ];

  return (
    <div className="min-h-screen pt-20 pb-12 px-4 sm:px-6 grid-overlay">
      <div className="max-w-5xl mx-auto fade-in">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-1">
            <ClipboardList size={16} className="text-[#5b8def]" />
            <span className="text-[11px] font-mono-tech text-[#5a6a83] tracking-widest">MISSION STATUS & EDUCATOR RESOURCES</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-wide">STATUS</h1>
        </div>

        {/* Mission status overview */}
        <div className="panel panel-glow clip-notch p-6 mb-6">
          <h3 className="font-display text-base font-bold text-white tracking-wide mb-4">CURRENT MISSION STATUS</h3>
          <div className="hud-line mb-5" />

          {/* Progress bar */}
          <div className="mb-5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-mono-tech text-[#5a6a83] tracking-wider">MISSION PROGRESS</span>
              <span className="text-sm font-display font-bold text-[#5b8def]">{progress}%</span>
            </div>
            <div className="h-3 bg-[rgba(64,96,150,0.15)] rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-[#3b6cb7] to-[#5b8def] transition-all duration-500 rounded-full" style={{ width: `${progress}%` }} />
            </div>
          </div>

          {/* Config summary */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <StatusItem label="Pressure" value={`${config.pressure}%`} />
            <StatusItem label="Cooling" value={`${config.cooling}%`} />
            <StatusItem label="CO₂ Removal" value={`${config.co2Removal}%`} />
            <StatusItem label="Protection" value={`${config.envProtection}%`} />
            <StatusItem label="Material" value={config.material} />
            <StatusItem label="Power Split" value={`${config.powerAllocation.cooling}/${config.powerAllocation.co2}/${config.powerAllocation.protection}`} />
          </div>

          {/* Action buttons */}
          <div className="flex flex-col sm:flex-row gap-3 mt-5">
            <button
              onClick={() => onNavigate('mission')}
              className="flex-1 py-3 bg-[rgba(91,141,239,0.15)] border border-[rgba(91,141,239,0.3)] rounded-lg font-display font-semibold text-white tracking-wider text-sm hover:bg-[rgba(91,141,239,0.25)] transition-colors"
            >
              GO TO MISSION
            </button>
            <button
              onClick={() => {
                resetAll();
                clearSimResult();
                onNavigate('home');
              }}
              className="flex-1 py-3 border border-[rgba(64,96,150,0.3)] rounded-lg font-display font-semibold text-[#b0bcd0] tracking-wider text-sm hover:text-white hover:border-[rgba(91,141,239,0.4)] hover:bg-[rgba(91,141,239,0.08)] transition-colors"
            >
              RESET ALL
            </button>
          </div>
        </div>

        {/* For Educators */}
        <div className="panel panel-glow clip-notch p-6 mb-6">
          <div className="flex items-center gap-2 mb-1">
            <GraduationCap size={18} className="text-[#5b8def]" />
            <h2 className="font-display text-lg font-bold text-white tracking-wide">FOR EDUCATORS</h2>
          </div>
          <div className="hud-line mb-5" />
          <div className="space-y-4 text-sm text-[#b0bcd0] leading-relaxed">
            <p>
              Argonaut is used as a <span className="text-[#5b8def] font-semibold">teaching framework</span>, not as the educational objective itself. The goal is to use space exploration and spacesuit engineering as a context for active STEM learning.
            </p>
            <p>
              The digital simulation is designed to complement — not replace — hands-on classroom activities. Students explore the science conceptually in the app, then apply it physically in the lab.
            </p>
          </div>

          {/* Methodology */}
          <div className="mt-6">
            <p className="text-[10px] font-mono-tech text-[#5a6a83] tracking-wider mb-4">LEARNING METHODOLOGY</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {methodology.map((step, i) => {
                const Icon = step.icon;
                return (
                  <div key={step.label} className="border border-[rgba(64,96,150,0.2)] rounded-lg p-4 bg-[rgba(64,96,150,0.05)]">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="font-mono-tech text-xs text-[#5a6a83]">{String(i + 1).padStart(2, '0')}</span>
                      <Icon size={16} className="text-[#5b8def]" />
                      <span className="font-display text-sm font-bold text-white tracking-wide">{step.label}</span>
                    </div>
                    <p className="text-xs text-[#7a8aa3] leading-relaxed">{step.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Hands-On Challenge */}
        <div className="panel panel-glow clip-notch p-6 mb-6">
          <div className="flex items-center gap-2 mb-1">
            <Wrench size={18} className="text-[#e88c4a]" />
            <h2 className="font-display text-lg font-bold text-white tracking-wide">HANDS-ON CHALLENGE</h2>
          </div>
          <div className="hud-line mb-5" />
          <p className="text-sm text-[#b0bcd0] leading-relaxed mb-5">
            After using the digital simulation, students can perform a physical classroom activity related to one of the Argonaut systems. The digital simulation complements the physical STEM activity — each reinforces the other.
          </p>
          <div className="space-y-3">
            {handsOnChallenges.map((ch) => {
              const Icon = ch.icon;
              return (
                <div key={ch.title} className="border border-[rgba(64,96,150,0.2)] rounded-lg p-4 bg-[rgba(64,96,150,0.05)] hover:border-[rgba(91,141,239,0.3)] transition-colors">
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-md bg-[rgba(91,141,239,0.12)] border border-[rgba(91,141,239,0.2)] flex items-center justify-center shrink-0">
                      <Icon size={16} className="text-[#5b8def]" />
                    </div>
                    <div>
                      <h4 className="text-sm font-display font-bold text-white tracking-wide mb-1">{ch.title}</h4>
                      <p className="text-xs text-[#7a8aa3] leading-relaxed">{ch.desc}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Philosophy */}
        <div className="panel clip-notch p-6 text-center mb-6">
          <p className="font-display text-lg sm:text-xl text-white font-semibold tracking-wide">
            "Every part of a spacesuit is a science lesson."
          </p>
          <p className="text-sm text-[#7a8aa3] mt-3 max-w-lg mx-auto">
            The participant never simply reads information. They explore, make decisions, observe consequences, learn, redesign, and try again.
          </p>
        </div>
      </div>
    </div>
  );
}

function StatusItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="border border-[rgba(64,96,150,0.2)] rounded-lg px-3 py-2.5 bg-[rgba(64,96,150,0.05)]">
      <p className="text-[9px] font-mono-tech text-[#5a6a83] tracking-wider">{label.toUpperCase()}</p>
      <p className="text-sm font-mono-tech font-bold text-white capitalize mt-0.5">{value}</p>
    </div>
  );
}
