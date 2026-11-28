import { useState, useEffect, useRef, useCallback } from 'react';
import { AlertTriangle, X, Rocket } from 'lucide-react';
import { CO2_DANGER_THRESHOLD } from '@/data/missionData';

export interface CO2AlarmProps {
  co2Level: number;
  isActive: boolean;
  onAbort: () => void;
  onDismiss: () => void;
}

const ALARM_DURATION_MS = 10_000;

export default function CO2Alarm({ co2Level, isActive, onAbort, onDismiss }: CO2AlarmProps) {
  const [alarmTriggered, setAlarmTriggered] = useState(false);
  const [countdown, setCountdown] = useState(ALARM_DURATION_MS / 1000);
  const dangerStartRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);

  const isDangerous = isActive && co2Level >= CO2_DANGER_THRESHOLD;

  // Cancel any pending alarm and reset state
  const cancelAlarm = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    dangerStartRef.current = null;
    setAlarmTriggered(false);
    setCountdown(ALARM_DURATION_MS / 1000);
  }, []);

  useEffect(() => {
    // If mission is no longer active, cancel everything
    if (!isActive) {
      cancelAlarm();
      return;
    }

    if (!isDangerous) {
      // CO2 dropped below danger threshold — reset timer
      cancelAlarm();
      return;
    }

    // CO2 is dangerous — start timing if not already started
    if (dangerStartRef.current === null && !alarmTriggered) {
      dangerStartRef.current = performance.now();
    }

    // Animate the countdown using requestAnimationFrame for smooth real-time updates
    const tick = () => {
      if (dangerStartRef.current === null) return;

      const elapsed = performance.now() - dangerStartRef.current;
      const remaining = Math.max(0, ALARM_DURATION_MS - elapsed);
      const remainingSec = Math.ceil(remaining / 1000);

      setCountdown(remainingSec);

      if (remaining <= 0) {
        setAlarmTriggered(true);
        dangerStartRef.current = null;
        rafRef.current = null;
        return;
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    if (!alarmTriggered && dangerStartRef.current !== null) {
      rafRef.current = requestAnimationFrame(tick);
    }

    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [isDangerous, isActive, alarmTriggered, cancelAlarm]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, []);

  // Reset alarm state when mission becomes inactive
  useEffect(() => {
    if (!isActive) {
      cancelAlarm();
    }
  }, [isActive, cancelAlarm]);

  // Show countdown warning when in danger zone but alarm not yet triggered
  if (isDangerous && !alarmTriggered) {
    return (
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 w-full max-w-md px-4">
        <div className="panel clip-notch p-4 border-2 border-[#e88c4a] bg-[rgba(232,140,74,0.12)] animate-pulse">
          <div className="flex items-center gap-3">
            <AlertTriangle size={20} className="text-[#e88c4a] shrink-0" />
            <div className="flex-1">
              <p className="text-xs font-display font-bold text-[#e88c4a] tracking-wide">
                CO₂ CRITICAL — ALARM IN {countdown}s
              </p>
              <p className="text-[10px] text-[#b0bcd0] mt-0.5">
                CO₂ at {Math.round(co2Level)}% — life-support removal insufficient.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Full alarm after 10 continuous seconds
  if (alarmTriggered && isDangerous) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4">
        <div className="panel clip-notch p-6 sm:p-8 max-w-md w-full border-2 border-[#ef6b6b] bg-[rgba(239,107,107,0.08)] scale-in">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <AlertTriangle size={22} className="text-[#ef6b6b] animate-pulse" />
              <span className="text-sm font-display font-bold text-[#ef6b6b] tracking-wide">CO₂ DANGER</span>
            </div>
            <button
              onClick={() => {
                cancelAlarm();
                onDismiss();
              }}
              className="text-[#5a6a83] hover:text-white transition-colors"
            >
              <X size={18} />
            </button>
          </div>

          <div className="hud-line mb-4" />

          <p className="text-base font-display font-bold text-white tracking-wide mb-2">
            ASTRONAUT AT RISK — ABORT MISSION
          </p>

          <div className="space-y-2 mb-5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-[#7a8aa3]">CO₂ LEVEL</span>
              <span className="font-mono-tech font-bold text-[#ef6b6b]">{Math.round(co2Level)}%</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-[#7a8aa3]">DANGER STATUS</span>
              <span className="font-mono-tech font-bold text-[#ef6b6b]">CRITICAL</span>
            </div>
          </div>

          <p className="text-xs text-[#b0bcd0] leading-relaxed mb-5">
            Life-support CO₂ removal is insufficient for the current workload. The astronaut is at risk of CO₂ poisoning. The recommended action is to abort the mission and return to the habitat immediately.
          </p>

          <p className="text-[10px] font-mono-tech text-[#5a6a83] tracking-wider mb-4">
            EDUCATIONAL SIMULATION — THIS TIMER IS A GAMEPLAY RULE, NOT A REAL MEDICAL SAFETY THRESHOLD
          </p>

          <div className="space-y-2">
            <button
              onClick={() => {
                cancelAlarm();
                onAbort();
              }}
              className="w-full flex items-center justify-center gap-2 py-3.5 bg-gradient-to-r from-[#c83838] to-[#ef6b6b] rounded-lg font-display font-bold text-white tracking-wider text-sm transition-all hover:shadow-[0_0_30px_rgba(239,107,107,0.4)] hover:scale-[1.01] active:scale-[0.99] clip-notch"
            >
              <Rocket size={18} />
              ABORT MISSION
            </button>
            <button
              onClick={() => {
                cancelAlarm();
                onDismiss();
              }}
              className="w-full py-2.5 rounded-lg text-xs font-display font-semibold text-[#7a8aa3] border border-[rgba(64,96,150,0.2)] hover:text-white hover:border-[rgba(91,141,239,0.3)] transition-all"
            >
              CONTINUE AT OWN RISK
            </button>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
