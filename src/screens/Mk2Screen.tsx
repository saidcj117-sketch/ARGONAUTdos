import {
  Satellite,
  Layers,
  Shield,
  Wind,
  Thermometer,
  Filter,
  Eye,
  BatteryCharging,
  ShieldAlert,
  Rocket,
  ClipboardList,
  Mail,
  ChevronRight,
  Wrench,
  Cpu,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { View } from '@/components/NavBar';

interface Mk2ScreenProps {
  onNavigate: (v: View) => void;
}

interface PhaseInfo {
  num: string;
  title: string;
  desc: string;
}

interface SystemInfo {
  icon: LucideIcon;
  title: string;
  desc: string;
  status: 'concept' | 'research' | 'design';
}

const phases: PhaseInfo[] = [
  { num: 'PHASE 1', title: 'Structural Architecture & Design', desc: 'Definition of the suit geometry, pressure garment architecture, joint mobility concepts, and human factors integration.' },
  { num: 'PHASE 2', title: 'Materials', desc: 'Selection and evaluation of multi-layer materials: pressure bladder, restraint layer, thermal insulation, and outer protective shell.' },
  { num: 'PHASE 3', title: 'Suit Systems', desc: 'Integration of life support, CO₂ removal, thermal control, power, and communication subsystems into the suit architecture.' },
  { num: 'PHASE 4', title: 'Environmental Protection', desc: 'Development of radiation shielding, dust-resistant seals, and thermal insulation strategies for the Martian surface environment.' },
  { num: 'PHASE 5', title: 'Safety', desc: 'Redundancy design, abort protocols, failure analysis, and mission rule definition for surface operations.' },
  { num: 'PHASE 6', title: 'Validation', desc: 'Conceptual validation through simulation, analysis, and design review. No physical construction or testing has been performed.' },
];

const systems: SystemInfo[] = [
  { icon: Wind, title: 'Life Support', desc: 'Portable life support system providing oxygen, ventilation, and atmospheric regulation for surface operations.', status: 'design' },
  { icon: Filter, title: 'CO₂ Removal', desc: 'Closed-loop CO₂ removal using Rapid Cycle Amines (RCA) — a regenerable system concept for extended mission durations.', status: 'research' },
  { icon: Thermometer, title: 'Thermal Control', desc: 'Liquid cooling garment and sublimator-based heat rejection system designed for the Martian thermal environment.', status: 'design' },
  { icon: Eye, title: 'Helmet & HUD', desc: 'Next-generation visor featuring silver nanowire and graphene technology, with UV protection and heads-up display.', status: 'concept' },
  { icon: Shield, title: 'Environmental Protection', desc: '9-level multi-layer structure including BNNT neutron radiation protection and omniphobic surface to repel Martian regolith.', status: 'research' },
  { icon: ShieldAlert, title: 'Safety', desc: 'Redundant critical systems, abort protocols, and go/no-go mission rules for surface operations.', status: 'concept' },
  { icon: BatteryCharging, title: 'Energy System', desc: 'Solid-state battery power architecture shielded with aerogel for thermal and radiation protection.', status: 'design' },
];

const statusLabels: Record<SystemInfo['status'], { text: string; color: string }> = {
  concept: { text: 'CONCEPT', color: '#5b8def' },
  research: { text: 'RESEARCH', color: '#e88c4a' },
  design: { text: 'DESIGN PHASE', color: '#4ade80' },
};

export default function Mk2Screen({ onNavigate }: Mk2ScreenProps) {
  return (
    <div className="relative min-h-screen pt-20 pb-12 px-4 sm:px-6">
      {/* Subtle Martian habitat background */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          backgroundImage: 'url(https://images.pexels.com/photos/36572766/pexels-photo-36572766.jpeg?auto=compress&cs=tinysrgb&h=650&w=940)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.12,
        }}
      />
      <div className="fixed inset-0 bg-[#03050d]/80 pointer-events-none" />

      <div className="relative max-w-4xl mx-auto fade-in">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-1">
            <Satellite size={16} className="text-[#5b8def]" />
            <span className="text-[11px] font-mono-tech text-[#5a6a83] tracking-widest">CONCEPTUAL PROJECT · STUDENT ENGINEERING PROPOSAL</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-wide">ARGONAUT</h1>
          <p className="text-sm text-[#7a8aa3] mt-1">Advanced Conceptual Mars Surface Suit</p>
          <p className="text-xs text-[#7a8aa3] mt-2">Team Members: Said Carmona Jiménez, Nahomi Elizabeth Licón Peña, and Mtra. Andrea Aguilera Ramírez.</p>
        </div>

        {/* Disclaimer */}
        <div className="panel clip-notch p-4 mb-6 border-l-2 border-[#e88c4a]">
          <p className="text-xs text-[#b0bcd0] leading-relaxed">
            ARGONAUT is a <span className="text-[#e88c4a] font-semibold">student conceptual engineering proposal</span> based on research and design work. It is not a flight-certified suit, has not been physically built or tested, and should not be described as validated technology. This page distinguishes concept from validated engineering.
          </p>
        </div>

        {/* Project introduction */}
        <Section title="Project Overview" icon={Satellite}>
          <p>
            Argonaut is an advanced spacesuit prototype specifically designed for the extreme conditions of the Martian surface. This project is integrating cutting-edge technologies to ensure human survival. Key innovations include the Closed-Loop Life Support System using Rapid Cycle Amines (RCA), a solid-state battery power architecture shielded with aerogel, and a next-generation visor featuring silver nanowire and graphene technology. The suit employs a 9-level multi-layer structure, including neutron radiation protection (BNNT) and an omniphobic exclusion surface to repel Martian regolith. The goal is to provide unprecedented operational autonomy, minimizing dependence on Earth-based supplies and maximizing explorer safety.
          </p>
        </Section>

        {/* Structural Architecture */}
        <Section title="Structural Architecture" icon={Layers}>
          <p>
            The suit architecture is based on a multi-layer pressure garment with rear entry: an inner gas bladder, a structural restraint layer, thermal insulation, and an outer protective shell. The geometry is anthropomorphic, designed to allow mobility under pressure while maintaining a stable internal atmosphere.
          </p>
          <p>
            Joint design is a central challenge — every flex point must remain pressure-tight while allowing enough movement for productive surface work. The architecture prioritizes modularity to allow future system upgrades without redesigning the entire garment.
          </p>
        </Section>

        {/* Materials */}
        <Section title="Materials" icon={Layers}>
          <p>
            The suit employs a 9-level multi-layer structure. Material selection follows a layered strategy: elastomeric polymers for the pressure bladder, high-tensile woven fabrics for the restraint layer, multi-layer insulation with aerogel for thermal control, and an omniphobic outer surface to repel Martian regolith.
          </p>
          <p>
            BNNT (Boron Nitride Nanotubes) layers provide neutron radiation protection. Each material is chosen for a specific function — no single material can serve all roles. The trade-off between durability, mass, flexibility, and protection is a core materials science challenge.
          </p>
        </Section>

        {/* Suit Systems */}
        <Section title="Suit Systems" icon={Cpu}>
          <div className="space-y-3 mt-4">
            {systems.map((sys) => {
              const Icon = sys.icon;
              const status = statusLabels[sys.status];
              return (
                <div key={sys.title} className="border border-[rgba(64,96,150,0.2)] rounded-lg p-4 bg-[rgba(64,96,150,0.05)]">
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-md bg-[rgba(91,141,239,0.12)] border border-[rgba(91,141,239,0.2)] flex items-center justify-center shrink-0">
                      <Icon size={16} className="text-[#5b8def]" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="text-sm font-display font-bold text-white tracking-wide">{sys.title}</h4>
                        <span className="text-[9px] font-mono-tech font-semibold px-2 py-0.5 rounded-full border" style={{ color: status.color, borderColor: `${status.color}40`, backgroundColor: `${status.color}15` }}>
                          {status.text}
                        </span>
                      </div>
                      <p className="text-xs text-[#7a8aa3] leading-relaxed">{sys.desc}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Section>

        {/* Development Phases */}
        <Section title="Development Phases" icon={ClipboardList}>
          <div className="space-y-3 mt-4">
            {phases.map((phase) => (
              <div key={phase.num} className="border border-[rgba(64,96,150,0.2)] rounded-lg p-4 bg-[rgba(64,96,150,0.05)]">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-[10px] font-mono-tech font-bold text-[#5b8def] tracking-wider">{phase.num}</span>
                  <span className="h-px flex-1 bg-[rgba(64,96,150,0.15)]" />
                </div>
                <h4 className="text-sm font-display font-bold text-white tracking-wide mb-1">{phase.title}</h4>
                <p className="text-xs text-[#7a8aa3] leading-relaxed">{phase.desc}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* Future Development */}
        <Section title="Future Development" icon={Wrench}>
          <p>
            Future development directions include more detailed subsystem simulations, additional suit systems, multiple mission scenarios, and integration with classroom team modes. The architecture is designed to be modular so new systems can be added without restructuring the existing framework.
          </p>
          <p>
            The project remains a conceptual proposal. Any future physical prototyping would require dedicated funding, facilities, and safety certification beyond the scope of the current student work.
          </p>
        </Section>

        {/* Contact / Networking */}
        <div className="panel clip-notch p-6 mt-6 border-l-2 border-[rgba(91,141,239,0.3)]">
          <div className="flex items-center gap-2 mb-3">
            <Mail size={16} className="text-[#5b8def]" />
            <h3 className="font-display text-sm font-bold text-white tracking-wide">Interested in the project?</h3>
          </div>
          <p className="text-sm text-[#b0bcd0] leading-relaxed mb-4">
            Educators, researchers, engineers, universities, or aerospace professionals interested in learning more about the ARGONAUT concept and its development are welcome to reach out.
          </p>
          <div className="border border-[rgba(64,96,150,0.2)] rounded-lg p-4 bg-[rgba(64,96,150,0.04)]">
            <p className="text-[10px] font-mono-tech text-[#5a6a83] tracking-wider mb-2">PROJECT CONTACT</p>
            <p className="text-sm text-[#7a8aa3]">
              Contact information will be added here. This is a placeholder — replace with the actual project contact when available.
            </p>
            <div className="mt-3 flex items-center gap-2">
              <span className="text-xs text-[#5a6a83] font-mono-tech">[CONTACT PLACEHOLDER]</span>
            </div>
          </div>
        </div>

        {/* Return navigation */}
        <button
          onClick={() => onNavigate('mission')}
          className="mt-6 inline-flex items-center gap-2 text-sm text-[#7a8aa3] hover:text-[#5b8def] transition-colors font-display tracking-wide"
        >
          <ChevronRight size={14} className="rotate-180" />
          Return to Mission
        </button>
      </div>
    </div>
  );
}

function Section({ title, icon: Icon, children }: { title: string; icon: LucideIcon; children: React.ReactNode }) {
  return (
    <div className="panel clip-notch p-6 mb-4">
      <div className="flex items-center gap-2 mb-3">
        <Icon size={16} className="text-[#5b8def]" />
        <h2 className="font-display text-base font-bold text-white tracking-wide">{title}</h2>
      </div>
      <div className="hud-line mb-4" />
      <div className="space-y-3 text-sm text-[#b0bcd0] leading-relaxed">
        {children}
      </div>
    </div>
  );
}
