import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import type { ScoreBreakdown } from '@/data/missionData';

export interface SuitConfig {
  pressure: number;
  cooling: number;
  co2Removal: number;
  powerAllocation: { cooling: number; co2: number; protection: number };
  material: 'standard' | 'reinforced' | 'lightweight';
  envProtection: number;
}

export interface MissionResources {
  energy: number;
  energyMax: number;
  oxygen: number;
  water: number;
  systemCapacity: number;
}

export interface MissionLogEntry {
  event: string;
  message: string;
  type: 'info' | 'warning' | 'danger';
}

export interface EventSnapshot {
  energy: number;
  water: number;
  oxygen: number;
  co2: number;
  thermal: number;
  pressureIntegrity: number;
  radiationDose: number;
  dustAccumulation: number;
  astronautStatus: 'STABLE' | 'CAUTION' | 'CRITICAL';
}

export interface SimState {
  oxygen: number;
  co2: number;
  thermal: number;
  battery: number;
  water: number;
  radiationDose: number;
  dustAccumulation: number;
  pressureIntegrity: number;
  log: MissionLogEntry[];
  failureReason: string;
  failureSubsystem: string;
  eventSnapshots: EventSnapshot[];
}

interface SuitContextType {
  config: SuitConfig;
  setConfig: (c: Partial<SuitConfig>) => void;
  resources: MissionResources;
  setResources: (r: Partial<MissionResources>) => void;
  simState: SimState | null;
  simScore: ScoreBreakdown | null;
  simSurvived: boolean;
  setSimResult: (state: SimState, score: ScoreBreakdown, survived: boolean) => void;
  clearSimResult: () => void;
  resetAll: () => void;
  progress: number;
  setProgress: (p: number) => void;
}

const defaultConfig: SuitConfig = {
  pressure: 0,
  cooling: 0,
  co2Removal: 0,
  powerAllocation: { cooling: 0, co2: 0, protection: 0 },
  material: 'standard',
  envProtection: 0,
};

const defaultResources: MissionResources = {
  energy: 100,
  energyMax: 100,
  oxygen: 100,
  water: 100,
  systemCapacity: 300,
};

const SuitContext = createContext<SuitContextType | null>(null);

export function SuitProvider({ children }: { children: ReactNode }) {
  const [config, setConfigState] = useState<SuitConfig>(defaultConfig);
  const [resources, setResourcesState] = useState<MissionResources>(defaultResources);
  const [simState, setSimState] = useState<SimState | null>(null);
  const [simScore, setSimScore] = useState<ScoreBreakdown | null>(null);
  const [simSurvived, setSimSurvived] = useState<boolean>(false);
  const [progress, setProgress] = useState(0);

  const setConfig = useCallback((c: Partial<SuitConfig>) => {
    setConfigState((prev) => ({ ...prev, ...c }));
  }, []);

  const setResources = useCallback((r: Partial<MissionResources>) => {
    setResourcesState((prev) => ({ ...prev, ...r }));
  }, []);

  const setSimResult = useCallback((state: SimState, score: ScoreBreakdown, survived: boolean) => {
    setSimState(state);
    setSimScore(score);
    setSimSurvived(survived);
  }, []);

  const clearSimResult = useCallback(() => {
    setSimState(null);
    setSimScore(null);
    setSimSurvived(false);
  }, []);

  const resetAll = useCallback(() => {
    setConfigState(defaultConfig);
    setResourcesState(defaultResources);
    setSimState(null);
    setSimScore(null);
    setSimSurvived(false);
    setProgress(0);
  }, []);

  return (
    <SuitContext.Provider
      value={{
        config,
        setConfig,
        resources,
        setResources,
        simState,
        simScore,
        simSurvived,
        setSimResult,
        clearSimResult,
        resetAll,
        progress,
        setProgress,
      }}
    >
      {children}
    </SuitContext.Provider>
  );
}

export function useSuit() {
  const ctx = useContext(SuitContext);
  if (!ctx) throw new Error('useSuit must be used within SuitProvider');
  return ctx;
}
