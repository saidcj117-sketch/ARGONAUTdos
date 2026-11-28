import { useState, useCallback } from 'react';
import { useSuit } from '@/context/SuitContext';
import ConfigControls from '@/components/ConfigControls';
import CO2Alarm from '@/components/CO2Alarm';
import {
  missionLocations,
  performAction,
  calculateMissionScore,
  determineOutcome,
  generateDebrief,
  computeSuitCapabilities,
  createInitialMissionState,
  checkSafeAbort,
  CO2_DANGER_THRESHOLD,
  type MissionState,
  type MissionAction,
  type MissionOutcome,
} from '@/data/missionData';
import type { ScoreBreakdown } from '@/data/missionData';
import {
  Rocket,
  Play,
  RotateCcw,
  CheckCircle2,
  XCircle,
  Battery,
  Wind,
  Thermometer,
  Radiation,
  Shield,
  Gauge,
  Activity,
  ChevronRight,
  AlertTriangle,
  Trophy,
  Award,
  HeartPulse,
  MapPin,
  FlaskConical,
  Eye,
  Coffee,
  Home as HomeIcon,
  Flag,
  Clock,
  FlaskRound,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

type MissionPhase = 'config' | 'active' | 'debrief';

export default function MissionScreen() {
  const { config, setProgress } = useSuit();
  const [phase, setPhase] = useState<MissionPhase>('config');
  const [missionState, setMissionState] = useState<MissionState>(createInitialMissionState());
  const [score, setScore] = useState<ScoreBreakdown | null>(null);
  const [outcome, setOutcome] = useState<MissionOutcome>('ongoing');
  const [actionMsg, setActionMsg] = useState<{ text: string; type: string } | null>(null);
  const [alarmDismissed, setAlarmDismissed] = useState(false);

  const startMission = () => {
    setMissionState(createInitialMissionState());
    setScore(null);
    setOutcome('ongoing');
    setActionMsg(null);
    setAlarmDismissed(false);
    setPhase('active');
    setProgress(60);
  };

  const handleAction = useCallback((action: MissionAction, targetLocation?: string) => {
    setMissionState((prev) => {
      if (prev.outcome !== 'ongoing') return prev;
      const { result, newState } = performAction(action, prev, config, targetLocation);
      setActionMsg({ text: result.message, type: result.type });

      // Check for critical failure first
      if (newState.outcome === 'failure') {
        const finalOutcome: MissionOutcome = 'failure';
        setOutcome(finalOutcome);
        setScore(calculateMissionScore(newState, config, finalOutcome));
        setTimeout(() => {
          setPhase('debrief');
          setProgress(75);
        }, 500);
        return newState;
      }

      // Check for safe abort (returned to habitat voluntarily)
      if (action === 'return' && checkSafeAbort(newState)) {
        const safeAbort: MissionOutcome = 'safe_abort';
        setOutcome(safeAbort);
        setScore(calculateMissionScore(newState, config, safeAbort));
        setTimeout(() => {
          setPhase('debrief');
          setProgress(85);
        }, 500);
        return newState;
      }

      // Check for success: at habitat with 3+ samples and score >= 70
      if (newState.currentLocation === 'habitat' && newState.samples >= 3 && newState.outcome === 'ongoing') {
        const potentialScore = calculateMissionScore(newState, config, 'success' as MissionOutcome);
        const determined = determineOutcome(newState, potentialScore.total, action);
        if (determined === 'success') {
          const successOutcome: MissionOutcome = 'success';
          setOutcome(successOutcome);
          setScore(calculateMissionScore(newState, config, successOutcome));
          setTimeout(() => {
            setPhase('debrief');
            setProgress(100);
          }, 500);
          return newState;
        }
      }

      return newState;
    });
  }, [config]);

  // Auto-check success when at habitat with samples
  const checkSuccess = useCallback(() => {
    setMissionState((prev) => {
      if (prev.currentLocation === 'habitat' && prev.samples >= 3 && prev.outcome === 'ongoing') {
        const potentialScore = calculateMissionScore(prev, config, 'success' as MissionOutcome);
        const determined = determineOutcome(prev, potentialScore.total, 'return');
        if (determined === 'success') {
          const successOutcome: MissionOutcome = 'success';
          setOutcome(successOutcome);
          setScore(calculateMissionScore(prev, config, successOutcome));
          setTimeout(() => {
            setPhase('debrief');
            setProgress(100);
          }, 500);
        }
      }
      return prev;
    });
  }, [config]);

  const handleAbortFromAlarm = useCallback(() => {
    setMissionState((prev) => {
      if (prev.outcome !== 'ongoing') return prev;
      // Perform return-to-habitat action
      const { newState } = performAction('return', prev, config);
      if (checkSafeAbort(newState)) {
        const safeAbort: MissionOutcome = 'safe_abort';
        setOutcome(safeAbort);
        setScore(calculateMissionScore(newState, config, safeAbort));
        setTimeout(() => {
          setPhase('debrief');
          setProgress(85);
        }, 500);
      } else if (newState.outcome === 'failure') {
        setOutcome('failure');
        setScore(calculateMissionScore(newState, config, 'failure'));
        setTimeout(() => {
          setPhase('debrief');
          setProgress(75);
        }, 500);
      }
      return newState;
    });
  }, [config]);

  const tryAgain = () => {
    setMissionState(createInitialMissionState());
    setScore(null);
    setOutcome('ongoing');
    setActionMsg(null);
    setAlarmDismissed(false);
    setPhase('config');
    setProgress(55);
  };

  return (
    <div className="min-h-screen pt-20 pb-12 px-4 sm:px-6 grid-overlay">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6 fade-in">
          <div className="flex items-center gap-2 mb-1">
            <Rocket size={16} className="text-[#5b8def]" />
            <span className="text-[11px] font-mono-tech text-[#5a6a83] tracking-widest">MISSION SIMULATION</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-wide">DESIGN YOUR MISSION</h1>
          <p className="text-sm text-[#7a8aa3] mt-1">
            Configure the suit, then explore Mars. Collect samples, manage resources, and return safely.
          </p>
        </div>

        {phase === 'config' && <ConfigPhase config={config} onStart={startMission} />}
        {phase === 'active' && (
          <>
            <ActivePhase
              state={missionState}
              config={config}
              onAction={handleAction}
              onCheckSuccess={checkSuccess}
              actionMsg={actionMsg}
            />
            <CO2Alarm
              co2Level={missionState.co2}
              isActive={phase === 'active' && missionState.outcome === 'ongoing' && !alarmDismissed}
              onAbort={handleAbortFromAlarm}
              onDismiss={() => setAlarmDismissed(true)}
            />
          </>
        )}
        {phase === 'debrief' && score && (
          <DebriefPhase
            state={missionState}
            score={score}
            outcome={outcome}
            config={config}
            onTryAgain={tryAgain}
          />
        )}
      </div>
    </div>
  );
}

// --- Config Phase ---
function ConfigPhase({ config, onStart }: { config: ReturnType<typeof useSuit>['config']; onStart: () => void }) {
  const caps = computeSuitCapabilities(config);
  const avgDemand = (config.cooling + config.co2Removal + config.envProtection) / 3;
  const maxAlloc = Math.max(config.powerAllocation.cooling, config.powerAllocation.co2, config.powerAllocation.protection);
  const riskAssessment =
    avgDemand > 80
      ? { label: 'HIGH DEMAND', color: '#e88c4a', desc: 'Systems will consume energy rapidly. Battery may not last.' }
      : avgDemand < 35
        ? { label: 'LOW PROTECTION', color: '#ef6b6b', desc: 'Systems may be overwhelmed by environmental conditions.' }
        : maxAlloc > 65
          ? { label: 'IMBALANCED POWER', color: '#e88c4a', desc: 'One subsystem is over-allocated. Others may fail during events.' }
          : { label: 'BALANCED', color: '#4ade80', desc: 'Configuration appears reasonable. Test it to find out.' };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-6 items-start fade-in">
      <div className="space-y-4">
        <div className="panel panel-glow clip-notch p-6">
          <h3 className="font-display text-base font-bold text-white tracking-wide mb-3">MISSION BRIEFING</h3>
          <div className="hud-line mb-4" />
          <div className="space-y-4 text-sm text-[#b0bcd0] leading-relaxed">
            <p>
              <span className="text-[#5b8def] font-display font-semibold">OBJECTIVE:</span> Complete a scientific Mars surface mission. Travel to research sites, collect at least 3 samples, and return safely to the habitat. A mission performance score of 70% or higher is required for success.
            </p>
            <p>
              <span className="text-[#e88c4a] font-display font-semibold">CHALLENGE:</span> Every action consumes oxygen, energy, and time. Manage fatigue, thermal state, CO₂ levels, and radiation exposure. If conditions deteriorate, you can abort safely by returning to the habitat early.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-5">
            <ResourceCard icon={Wind} label="OXYGEN" value="100%" color="#4ade80" />
            <ResourceCard icon={Battery} label="ENERGY" value="100%" color="#5b8def" />
            <ResourceCard icon={FlaskRound} label="CO₂" value="0%" color="#4ade80" />
            <ResourceCard icon={Activity} label="FATIGUE" value="0%" color="#4ade80" />
          </div>
        </div>

        <div className="panel clip-notch p-5">
          <p className="text-[10px] font-mono-tech text-[#5a6a83] tracking-wider mb-3">MISSION DESTINATIONS</p>
          <div className="space-y-3">
            {missionLocations.map((loc) => (
              <div key={loc.id} className="flex items-start gap-3">
                <MapPin size={14} className="text-[#5b8def] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-display font-semibold text-white">{loc.name}</p>
                  <p className="text-[11px] text-[#7a8aa3]">{loc.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="panel clip-notch p-5 border-l-2" style={{ borderLeftColor: riskAssessment.color }}>
          <div className="flex items-center gap-2 mb-1">
            <AlertTriangle size={15} style={{ color: riskAssessment.color }} />
            <span className="text-sm font-display font-bold tracking-wide" style={{ color: riskAssessment.color }}>
              {riskAssessment.label}
            </span>
          </div>
          <p className="text-xs text-[#b0bcd0]">{riskAssessment.desc}</p>
        </div>

        <div className="panel clip-notch p-5">
          <p className="text-[10px] font-mono-tech text-[#5a6a83] tracking-wider mb-3">SUIT CAPABILITY PREVIEW</p>
          <div className="grid grid-cols-2 gap-3">
            <CapabilityMetric label="COOLING EFF." value={`${Math.round(caps.coolingEff * 100)}%`} />
            <CapabilityMetric label="CO₂ REMOVAL EFF." value={`${Math.round(caps.co2Eff * 100)}%`} />
            <CapabilityMetric label="ENV. PROTECTION" value={`${Math.round(caps.protEff * 100)}%`} />
            <CapabilityMetric label="PRESSURE SAFETY" value={`${Math.round(caps.pressureSafety)}%`} />
            <CapabilityMetric label="EFF. SUIT MASS" value={`${Math.round(caps.effectiveMass)} units`} />
            <CapabilityMetric label="ENERGY DEMAND/min" value={`${(caps.coolingEnergyPerMin + caps.co2EnergyPerMin).toFixed(1)}`} />
          </div>
          <p className="text-[10px] text-[#5a6a83] mt-3 leading-relaxed">
            Relative educational estimates — not engineering specifications. Higher protection increases mass and effort. Higher cooling/CO₂ removal increases energy demand.
          </p>
        </div>

        <button
          onClick={onStart}
          className="w-full group relative inline-flex items-center justify-center gap-2 py-4 bg-gradient-to-r from-[#3b6cb7] to-[#5b8def] rounded-lg font-display font-bold text-white tracking-wider text-sm transition-all duration-200 hover:shadow-[0_0_30px_rgba(91,141,239,0.4)] hover:scale-[1.01] active:scale-[0.99] clip-notch"
        >
          <Play size={18} />
          START MISSION
          <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      <div className="lg:sticky lg:top-20">
        <ConfigControls />
      </div>
    </div>
  );
}

// --- Active Mission Phase with map + actions ---
function ActivePhase({
  state,
  config,
  onAction,
  onCheckSuccess,
  actionMsg,
}: {
  state: MissionState;
  config: ReturnType<typeof useSuit>['config'];
  onAction: (action: MissionAction, target?: string) => void;
  onCheckSuccess: () => void;
  actionMsg: { text: string; type: string } | null;
}) {
  const currentLoc = missionLocations.find((l) => l.id === state.currentLocation)!;

  // Auto-check success when at habitat with samples
  if (state.currentLocation === 'habitat' && state.samples >= 3 && state.outcome === 'ongoing') {
    setTimeout(onCheckSuccess, 100);
  }

  const astronautStatus = (): { label: string; color: string } => {
    const dangers = [
      state.o2 < 20,
      state.energy < 20,
      state.fatigue > 80,
      state.co2 > CO2_DANGER_THRESHOLD,
      state.thermal > 85 || state.thermal < 15,
      state.radiation > 80,
    ].filter(Boolean).length;
    if (dangers >= 2) return { label: 'CRITICAL', color: '#ef6b6b' };
    if (dangers >= 1) return { label: 'CAUTION', color: '#e88c4a' };
    return { label: 'STABLE', color: '#4ade80' };
  };
  const status = astronautStatus();

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-6 items-start fade-in">
      {/* Left: Map + actions */}
      <div className="space-y-4">
        {/* Mission map */}
        <div className="panel panel-glow clip-notch p-6">
          <div className="flex items-center justify-between mb-4">
            <span className="text-[10px] font-mono-tech text-[#5a6a83] tracking-wider">MARS SURFACE MAP</span>
            <span className="text-[10px] font-mono-tech text-[#5a6a83] tracking-wider">
              <Clock size={10} className="inline mr-1" />
              {state.time} MIN
            </span>
          </div>

          {/* Map visualization */}
          <div className="relative w-full aspect-[4/3] rounded-lg border border-[rgba(91,141,239,0.2)] bg-[rgba(20,12,8,0.4)] overflow-hidden">
            {/* Mars surface texture */}
            <div className="absolute inset-0 opacity-30" style={{ background: 'radial-gradient(ellipse at 40% 60%, #6a3020 0%, #3a1a0a 50%, #1a0a05 100%)' }} />

            {missionLocations.map((loc) => {
              const isCurrent = loc.id === state.currentLocation;
              return (
                <button
                  key={loc.id}
                  onClick={() => loc.id !== state.currentLocation && onAction('move', loc.id)}
                  className="absolute -translate-x-1/2 -translate-y-1/2 z-10 group"
                  style={{ left: `${loc.x}%`, top: `${loc.y}%` }}
                  disabled={isCurrent}
                >
                  <span className={`absolute inset-0 rounded-full ${isCurrent ? 'border-[#5b8def]' : 'border-[#e8704a]'} border-2 animate-pulse-ring`} />
                  <span
                    className={`relative flex items-center justify-center w-8 h-8 rounded-full border-2 transition-all ${
                      isCurrent
                        ? 'bg-[#5b8def] border-[#7da5f5] scale-110'
                        : 'bg-[rgba(13,20,40,0.9)] border-[#e8704a] hover:bg-[rgba(232,112,74,0.3)]'
                    }`}
                    style={{ boxShadow: '0 0 10px rgba(91,141,239,0.4)' }}
                  >
                    <MapPin size={14} className="text-white" />
                  </span>
                  <span className={`absolute top-10 left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] font-display font-semibold tracking-wider transition-opacity ${isCurrent ? 'opacity-100 text-[#5b8def]' : 'opacity-70 text-[#b0bcd0] group-hover:opacity-100'}`}>
                    {loc.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Current location + actions */}
        <div className="panel clip-notch p-5">
          <div className="flex items-center gap-2 mb-3">
            <MapPin size={15} className="text-[#5b8def]" />
            <span className="text-sm font-display font-bold text-white tracking-wide">CURRENT LOCATION: {currentLoc.name.toUpperCase()}</span>
          </div>
          <p className="text-xs text-[#7a8aa3] mb-4">{currentLoc.description}</p>

          {/* Action buttons */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {state.currentLocation !== 'habitat' && (
              <ActionButton icon={FlaskConical} label="COLLECT SAMPLE" onClick={() => onAction('collect')} color="#4ade80" />
            )}
            {state.currentLocation !== 'habitat' && (
              <ActionButton icon={Eye} label="OBSERVE" onClick={() => onAction('observe')} color="#5b8def" />
            )}
            <ActionButton icon={Coffee} label="REST" onClick={() => onAction('rest')} color="#e88c4a" />
            {state.currentLocation !== 'habitat' && (
              <ActionButton icon={HomeIcon} label="RETURN TO HABITAT" onClick={() => onAction('return')} color="#5b8def" />
            )}
          </div>

          {/* Action feedback */}
          {actionMsg && (
            <div className="mt-4 p-3 rounded-lg border text-xs scale-in" style={{
              borderColor: actionMsg.type === 'success' ? 'rgba(74,222,128,0.3)' : actionMsg.type === 'warning' ? 'rgba(232,140,74,0.3)' : 'rgba(91,141,239,0.3)',
              background: actionMsg.type === 'success' ? 'rgba(74,222,128,0.08)' : actionMsg.type === 'warning' ? 'rgba(232,140,74,0.08)' : 'rgba(91,141,239,0.08)',
            }}>
              <p style={{ color: actionMsg.type === 'success' ? '#4ade80' : actionMsg.type === 'warning' ? '#e88c4a' : '#7da5f5' }}>
                {actionMsg.text}
              </p>
            </div>
          )}
        </div>

        {/* Mission log */}
        <div className="panel clip-notch p-5">
          <p className="text-[10px] font-mono-tech text-[#5a6a83] tracking-wider mb-3">MISSION LOG</p>
          <div className="space-y-2 max-h-40 overflow-y-auto">
            {state.log.length === 0 ? (
              <p className="text-xs text-[#5a6a83] italic">No actions yet. Select a destination on the map or take an action above.</p>
            ) : (
              state.log.slice(-8).reverse().map((entry, i) => (
                <div key={i} className="flex items-start gap-3 text-xs">
                  <span className={`font-mono-tech shrink-0 ${
                    entry.action === 'CRITICAL' ? 'text-[#ef6b6b]' : entry.action === 'COLLECT' ? 'text-[#4ade80]' : 'text-[#5a6a83]'
                  }`}>
                    {entry.action === 'CRITICAL' ? 'X' : entry.action === 'COLLECT' ? '+' : '>'}
                  </span>
                  <div>
                    <p className="text-[#b0bcd0]">{entry.detail}</p>
                    <p className="text-[10px] text-[#5a6a83] font-mono-tech">T+{entry.time}min</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Right: Real-time telemetry */}
      <div className="lg:sticky lg:top-20 space-y-4">
        <div className="panel panel-glow clip-notch p-5">
          <div className="flex items-center gap-2 mb-4">
            <Activity size={15} className="text-[#5b8def]" />
            <span className="text-sm font-display font-bold text-white tracking-wide">MISSION RESOURCES</span>
          </div>
          <div className="hud-line mb-4" />

          <div className="space-y-3">
            <ResourceBar icon={Wind} label="OXYGEN" value={Math.round(state.o2)} color="#4ade80" critical={state.o2 < 20} />
            <ResourceBar icon={Battery} label="ENERGY" value={Math.round(state.energy)} color="#5b8def" critical={state.energy < 20} />
            <ResourceBar icon={FlaskRound} label="CO₂ LEVEL" value={Math.round(state.co2)} color="#e88c4a" critical={state.co2 >= CO2_DANGER_THRESHOLD} inverted />
            <ResourceBar icon={HeartPulse} label="FATIGUE" value={Math.round(state.fatigue)} color="#e88c4a" critical={state.fatigue > 80} inverted />
          </div>
        </div>

        <div className="panel clip-notch p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[10px] font-mono-tech text-[#5a6a83] tracking-wider">ASTRONAUT STATUS</span>
            <span className="text-xs font-display font-bold" style={{ color: status.color }}>{status.label}</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <MiniMetric icon={Thermometer} label="THERMAL" value={`${Math.round(state.thermal)}%`} danger={state.thermal > 80 || state.thermal < 20} />
            <MiniMetric icon={Radiation} label="RADIATION" value={`${Math.round(state.radiation)}%`} danger={state.radiation > 70} />
            <MiniMetric icon={Shield} label="DUST" value={`${Math.round(state.dust)}%`} danger={state.dust > 70} />
            <MiniMetric icon={FlaskConical} label="SAMPLES" value={`${state.samples}`} danger={false} />
          </div>
        </div>

        <div className="panel clip-notch p-4">
          <div className="flex items-center gap-2 mb-2">
            <Flag size={13} className="text-[#e8704a]" />
            <span className="text-[10px] font-mono-tech text-[#5a6a83] tracking-wider">OBJECTIVE</span>
          </div>
          <p className="text-xs text-[#b0bcd0] leading-relaxed">
            Collect at least <span className="text-[#4ade80] font-semibold">3 samples</span> and return to the habitat safely. Mission performance must be <span className="text-[#4ade80] font-semibold">70% or higher</span> for success.
          </p>
          <p className="text-xs text-[#5a6a83] mt-1">
            Current: {state.samples} samples · {state.currentLocation === 'habitat' ? 'At habitat' : 'Away from habitat'}
          </p>
        </div>
      </div>
    </div>
  );
}

// --- Debrief Phase ---
function DebriefPhase({
  state,
  score,
  outcome,
  config,
  onTryAgain,
}: {
  state: MissionState;
  score: ScoreBreakdown;
  outcome: MissionOutcome;
  config: ReturnType<typeof useSuit>['config'];
  onTryAgain: () => void;
}) {
  const debriefText = generateDebrief(state, outcome, config);

  const headerConfig = {
    success: { icon: CheckCircle2, color: '#4ade80', title: 'MISSION SUCCESS', desc: 'The astronaut completed the mission and returned safely with a performance score of 70% or higher.' },
    safe_abort: { icon: Shield, color: '#5b8def', title: 'SAFE ABORT', desc: 'A responsible safety decision. The astronaut returned before conditions became critical.' },
    failure: { icon: XCircle, color: '#ef6b6b', title: 'MISSION FAILED', desc: 'A critical condition was reached. The astronaut did not complete the mission safely.' },
    ongoing: { icon: Shield, color: '#5b8def', title: 'MISSION IN PROGRESS', desc: '' },
  }[outcome];

  const Icon = headerConfig.icon;

  return (
    <div className="fade-in max-w-3xl mx-auto space-y-4">
      {/* Header */}
      <div className="panel panel-glow clip-notch p-6 sm:p-8 text-center border-l-4" style={{ borderLeftColor: headerConfig.color }}>
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full border-2 mb-4 scale-in" style={{ borderColor: headerConfig.color, background: `${headerConfig.color}1a` }}>
          <Icon size={32} style={{ color: headerConfig.color }} />
        </div>
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-wide mb-2">{headerConfig.title}</h2>
        <p className="text-sm text-[#b0bcd0]">{headerConfig.desc}</p>
        <div className="mt-6">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Trophy size={18} className="text-[#e8c04a]" />
            <span className="text-[10px] font-mono-tech text-[#5a6a83] tracking-widest">MISSION PERFORMANCE</span>
          </div>
          <p className="font-display text-5xl font-bold" style={{ color: headerConfig.color }}>{score.total}%</p>
          {outcome === 'success' && (
            <p className="text-[10px] font-mono-tech text-[#5a6a83] mt-1">SUCCESS THRESHOLD: 70%</p>
          )}
        </div>
      </div>

      {/* Debrief text */}
      <div className="panel clip-notch p-6 border-l-4" style={{ borderLeftColor: headerConfig.color }}>
        <div className="flex items-center gap-2 mb-3">
          <Award size={15} style={{ color: headerConfig.color }} />
          <h3 className="font-display text-sm font-bold text-white tracking-wide">MISSION DEBRIEF</h3>
        </div>
        <p className="text-sm text-[#b0bcd0] leading-relaxed">{debriefText}</p>
      </div>

      {/* Final resources */}
      <div className="panel clip-notch p-6">
        <h3 className="font-display text-sm font-bold text-white tracking-wide mb-4">FINAL RESOURCES</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          <StatusCard icon={Wind} label="OXYGEN" value={`${Math.round(state.o2)}%`} color={state.o2 > 30 ? '#4ade80' : '#ef6b6b'} />
          <StatusCard icon={Battery} label="ENERGY" value={`${Math.round(state.energy)}%`} color={state.energy > 30 ? '#4ade80' : '#ef6b6b'} />
          <StatusCard icon={FlaskRound} label="CO₂" value={`${Math.round(state.co2)}%`} color={state.co2 < 50 ? '#4ade80' : state.co2 < CO2_DANGER_THRESHOLD ? '#e88c4a' : '#ef6b6b'} />
          <StatusCard icon={HeartPulse} label="FATIGUE" value={`${Math.round(state.fatigue)}%`} color={state.fatigue < 60 ? '#4ade80' : '#ef6b6b'} />
          <StatusCard icon={Thermometer} label="THERMAL" value={`${Math.round(state.thermal)}%`} color={state.thermal > 30 && state.thermal < 70 ? '#4ade80' : '#ef6b6b'} />
          <StatusCard icon={FlaskConical} label="SAMPLES" value={`${state.samples}`} color="#5b8def" />
        </div>
      </div>

      {/* Score breakdown */}
      <div className="panel clip-notch p-6">
        <h3 className="font-display text-sm font-bold text-white tracking-wide mb-4">PERFORMANCE BREAKDOWN</h3>
        <div className="space-y-3">
          <ScoreBar label="Safety (Life Support)" value={score.lifeSupport} icon={Wind} />
          <ScoreBar label="Energy Efficiency" value={score.energyEfficiency} icon={Battery} />
          <ScoreBar label="Thermal Management" value={score.thermalManagement} icon={Thermometer} />
          <ScoreBar label="Pressure Management" value={score.pressureManagement} icon={Gauge} />
          <ScoreBar label="Environmental Protection" value={score.environmentalProtection} icon={Shield} />
          <ScoreBar label="Resource Management" value={score.overallBalance} icon={Activity} />
        </div>
      </div>

      {/* Mission log */}
      <div className="panel clip-notch p-6">
        <p className="text-[10px] font-mono-tech text-[#5a6a83] tracking-wider mb-3">MISSION LOG</p>
        <div className="space-y-2 max-h-48 overflow-y-auto">
          {state.log.map((entry, i) => (
            <div key={i} className="flex items-start gap-3 text-xs">
              <span className={`font-mono-tech shrink-0 ${
                entry.action === 'CRITICAL' ? 'text-[#ef6b6b]' : entry.action === 'COLLECT' ? 'text-[#4ade80]' : 'text-[#5a6a83]'
              }`}>
                {entry.action === 'CRITICAL' ? 'X' : entry.action === 'COLLECT' ? '+' : '>'}
              </span>
              <div>
                <p className="text-[#b0bcd0]">{entry.detail}</p>
                <p className="text-[10px] text-[#5a6a83] font-mono-tech">T+{entry.time}min</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <button
        onClick={onTryAgain}
        className="w-full py-4 bg-gradient-to-r from-[#3b6cb7] to-[#5b8def] rounded-lg font-display font-bold text-white tracking-wider text-sm hover:shadow-[0_0_30px_rgba(91,141,239,0.4)] transition-all clip-notch flex items-center justify-center gap-2"
      >
        <RotateCcw size={18} />
        MODIFY CONFIGURATION
      </button>
    </div>
  );
}

// --- Small components ---
function ResourceCard({ icon: Icon, label, value, color }: { icon: LucideIcon; label: string; value: string; color: string }) {
  return (
    <div className="border border-[rgba(64,96,150,0.2)] rounded-lg p-3 bg-[rgba(64,96,150,0.05)] text-center">
      <Icon size={18} className="mx-auto mb-1" style={{ color }} />
      <p className="text-[9px] font-mono-tech text-[#5a6a83] tracking-wider">{label}</p>
      <p className="text-sm font-display font-bold text-white">{value}</p>
    </div>
  );
}

function CapabilityMetric({ label, value }: { label: string; value: string }) {
  return (
    <div className="border border-[rgba(64,96,150,0.15)] rounded-md px-3 py-2 bg-[rgba(64,96,150,0.03)]">
      <p className="text-[9px] font-mono-tech text-[#5a6a83] tracking-wider">{label}</p>
      <p className="text-sm font-mono-tech font-bold text-[#7da5f5]">{value}</p>
    </div>
  );
}

function ResourceBar({ icon: Icon, label, value, color, critical, inverted }: { icon: LucideIcon; label: string; value: number; color: string; critical: boolean; inverted?: boolean }) {
  const v = Math.max(0, Math.min(100, value));
  const displayColor = critical ? '#ef6b6b' : inverted && v > 60 ? '#e88c4a' : color;
  return (
    <div className="border border-[rgba(64,96,150,0.2)] rounded-lg p-3 bg-[rgba(64,96,150,0.05)]">
      <div className="flex items-center gap-2 mb-2">
        <Icon size={14} style={{ color: displayColor }} />
        <span className="text-[9px] font-mono-tech text-[#5a6a83] tracking-wider">{label}</span>
        <span className="text-xs font-mono-tech font-bold text-white ml-auto">{v}%</span>
      </div>
      <div className="h-1.5 bg-[rgba(64,96,150,0.15)] rounded-full overflow-hidden">
        <div className="h-full rounded-full transition-all duration-500" style={{ width: `${v}%`, background: displayColor }} />
      </div>
    </div>
  );
}

function MiniMetric({ icon: Icon, label, value, danger }: { icon: LucideIcon; label: string; value: string; danger: boolean }) {
  return (
    <div className="border border-[rgba(64,96,150,0.15)] rounded-md px-2 py-2 bg-[rgba(64,96,150,0.03)] text-center">
      <Icon size={12} className="mx-auto mb-0.5" style={{ color: danger ? '#ef6b6b' : '#5a6a83' }} />
      <p className="text-[8px] font-mono-tech text-[#5a6a83] tracking-wider">{label}</p>
      <p className="text-[10px] font-mono-tech font-bold" style={{ color: danger ? '#ef6b6b' : '#b0bcd0' }}>{value}</p>
    </div>
  );
}

function ActionButton({ icon: Icon, label, onClick, color }: { icon: LucideIcon; label: string; onClick: () => void; color: string }) {
  return (
    <button
      onClick={onClick}
      className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg text-[11px] font-display font-semibold tracking-wide transition-all border hover:scale-[1.02] active:scale-[0.98]"
      style={{
        borderColor: `${color}40`,
        background: `${color}15`,
        color,
      }}
    >
      <Icon size={13} />
      {label}
    </button>
  );
}

function ScoreBar({ label, value, icon: Icon }: { label: string; value: number; icon: LucideIcon }) {
  const color = value >= 70 ? '#4ade80' : value >= 40 ? '#e88c4a' : '#ef6b6b';
  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <div className="flex items-center gap-2">
          <Icon size={14} style={{ color }} />
          <span className="text-xs text-[#b0bcd0]">{label}</span>
        </div>
        <span className="text-xs font-mono-tech font-bold" style={{ color }}>{value}%</span>
      </div>
      <div className="h-2 bg-[rgba(64,96,150,0.15)] rounded-full overflow-hidden">
        <div className="h-full rounded-full transition-all duration-700" style={{ width: `${Math.max(0, Math.min(100, value))}%`, background: color }} />
      </div>
    </div>
  );
}

function StatusCard({ icon: Icon, label, value, color }: { icon: LucideIcon; label: string; value: string; color: string }) {
  return (
    <div className="border border-[rgba(64,96,150,0.2)] rounded-lg p-3 bg-[rgba(64,96,150,0.05)] text-center">
      <Icon size={18} className="mx-auto mb-1" style={{ color }} />
      <p className="text-[9px] font-mono-tech text-[#5a6a83] tracking-wider">{label}</p>
      <p className="text-xs font-display font-bold" style={{ color }}>{value}</p>
    </div>
  );
}
