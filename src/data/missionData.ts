export interface ScoreBreakdown {
  lifeSupport: number;
  energyEfficiency: number;
  thermalManagement: number;
  pressureManagement: number;
  environmentalProtection: number;
  overallBalance: number;
  total: number;
}

export interface MissionLocation {
  id: string;
  name: string;
  x: number;
  y: number;
  description: string;
  scienceValue: number;
  baseO2Cost: number;
  baseEnergyCost: number;
  baseTimeCost: number;
  thermalMod: number;
  dustMod: number;
  radiationMod: number;
}

export const missionLocations: MissionLocation[] = [
  {
    id: 'habitat',
    name: 'Habitat Base',
    x: 50,
    y: 80,
    description: 'The pressurized habitat — your starting point and safe return destination.',
    scienceValue: 0,
    baseO2Cost: 0,
    baseEnergyCost: 0,
    baseTimeCost: 0,
    thermalMod: 1.0,
    dustMod: 0.5,
    radiationMod: 0.5,
  },
  {
    id: 'sampling',
    name: 'Scientific Sampling Site',
    x: 25,
    y: 35,
    description: 'A rocky outcrop with exposed mineral layers — high scientific value for sample collection.',
    scienceValue: 3,
    baseO2Cost: 8,
    baseEnergyCost: 10,
    baseTimeCost: 15,
    thermalMod: 1.2,
    dustMod: 0.8,
    radiationMod: 1.1,
  },
  {
    id: 'geological',
    name: 'Geological Observation Site',
    x: 75,
    y: 30,
    description: 'A crater rim with layered sediments — ideal for geological study and observation.',
    scienceValue: 2,
    baseO2Cost: 6,
    baseEnergyCost: 8,
    baseTimeCost: 12,
    thermalMod: 0.8,
    dustMod: 1.0,
    radiationMod: 1.3,
  },
];

export type MissionAction = 'move' | 'collect' | 'observe' | 'rest' | 'return';

export interface MissionActionResult {
  o2Cost: number;
  energyCost: number;
  co2Change: number;
  fatigueChange: number;
  timeCost: number;
  samplesGained: number;
  thermalChange: number;
  radiationGained: number;
  dustGained: number;
  message: string;
  type: 'info' | 'warning' | 'success';
}

export type MissionOutcome = 'success' | 'safe_abort' | 'failure' | 'ongoing';

export interface MissionState {
  o2: number;
  energy: number;
  co2: number;
  fatigue: number;
  thermal: number;
  radiation: number;
  dust: number;
  samples: number;
  time: number;
  currentLocation: string;
  outcome: MissionOutcome;
  log: { action: string; detail: string; time: number }[];
}

// Scale documentation (0-100 unless noted):
//   o2:       100 = full supply, 0 = depleted
//   energy:   100 = full battery, 0 = depleted
//   co2:      0 = clean air, 100 = lethal accumulation
//   fatigue:  0 = rested, 100 = exhausted
//   thermal:  50 = ideal, 0 = hypothermia, 100 = overheating
//   radiation: 0 = none, 100 = lethal dose
//   dust:     0 = clean, 100 = hazardous accumulation

export const CO2_DANGER_THRESHOLD = 70;

export function createInitialMissionState(): MissionState {
  return {
    o2: 100,
    energy: 100,
    co2: 0,
    fatigue: 0,
    thermal: 50,
    radiation: 0,
    dust: 0,
    samples: 0,
    time: 0,
    currentLocation: 'habitat',
    outcome: 'ongoing',
    log: [],
  };
}

export interface MissionConfig {
  pressure: number;
  cooling: number;
  co2Removal: number;
  powerAllocation: { cooling: number; co2: number; protection: number };
  material: 'standard' | 'reinforced' | 'lightweight';
  envProtection: number;
}

// Centralized suit-capability model derived from configuration.
// All values are relative educational estimates, not engineering specs.
export interface SuitCapabilities {
  coolingEff: number;
  co2Eff: number;
  protEff: number;
  pressureSafety: number;
  effectiveMass: number;
  coolingEnergyPerMin: number;
  co2EnergyPerMin: number;
}

export function computeSuitCapabilities(config: MissionConfig): SuitCapabilities {
  const materialMod = {
    lightweight: { protection: 0.8, powerEff: 1.15, mass: 0.8 },
    standard: { protection: 1.0, powerEff: 1.0, mass: 1.0 },
    reinforced: { protection: 1.25, powerEff: 0.85, mass: 1.3 },
  }[config.material];

  const pCool = config.powerAllocation.cooling / 100;
  const pCo2 = config.powerAllocation.co2 / 100;
  const pProt = config.powerAllocation.protection / 100;

  // Cooling effectiveness: slider setting * power allocation fraction
  const coolingEff = (config.cooling / 100) * (0.3 + pCool * 0.7);

  // CO2 removal effectiveness: slider * power allocation
  const co2Eff = (config.co2Removal / 100) * (0.3 + pCo2 * 0.7);

  // Environmental protection effectiveness
  const protEff = (config.envProtection / 100) * (0.3 + pProt * 0.7) * materialMod.protection;

  // Pressure safety: ideal around 55-65, drops off at extremes
  const pressureDist = Math.abs(config.pressure - 60);
  const pressureSafety = Math.max(0, 100 - pressureDist * 2.5);

  // Effective suit mass: base + proportional to protection level + material
  // 40 = baseline, up to ~90 at max protection + reinforced
  const effectiveMass = 40 + (config.envProtection * 0.35) + (materialMod.mass - 1.0) * 20;

  // Energy consumption rates per minute of operation
  // Higher cooling and co2 settings consume more energy
  const coolingEnergyPerMin = (config.cooling / 100) * 0.4 + pCool * 0.3;
  const co2EnergyPerMin = (config.co2Removal / 100) * 0.35 + pCo2 * 0.25;

  return { coolingEff, co2Eff, protEff, pressureSafety, effectiveMass, coolingEnergyPerMin, co2EnergyPerMin };
}

export function performAction(
  action: MissionAction,
  state: MissionState,
  config: MissionConfig,
  targetLocation?: string
): { result: MissionActionResult; newState: MissionState } {
  const caps = computeSuitCapabilities(config);
  const currentLoc = missionLocations.find((l) => l.id === state.currentLocation)!;
  const targetLoc = targetLocation ? missionLocations.find((l) => l.id === targetLocation)! : currentLoc;

  // Mass-based effort multiplier: heavier suit = more physical effort
  const massEffort = caps.effectiveMass / 60; // normalized so ~60 = 1.0

  let o2Cost = 0;
  let energyCost = 0;
  let co2Change = 0;
  let fatigueChange = 0;
  let timeCost = 0;
  let samplesGained = 0;
  let thermalChange = 0;
  let radiationGained = 0;
  let dustGained = 0;
  let message = '';
  let type: MissionActionResult['type'] = 'info';

  switch (action) {
    case 'move': {
      o2Cost = targetLoc.baseO2Cost * massEffort;
      energyCost = (targetLoc.baseEnergyCost + (caps.coolingEnergyPerMin + caps.co2EnergyPerMin) * targetLoc.baseTimeCost) / 1.0;
      // CO2 accumulates during movement based on exertion minus removal
      const moveCO2Gen = 6 * massEffort * targetLoc.thermalMod;
      co2Change = moveCO2Gen * (1 - caps.co2Eff * 0.8);
      fatigueChange = 8 * massEffort;
      timeCost = targetLoc.baseTimeCost;
      thermalChange = (targetLoc.thermalMod - caps.coolingEff) * 8;
      radiationGained = targetLoc.radiationMod * (1 - caps.protEff * 0.5) * 5;
      dustGained = targetLoc.dustMod * (1 - caps.protEff * 0.4) * 4;
      message = `Moved to ${targetLoc.name}. Time +${timeCost}min, O₂ −${o2Cost.toFixed(1)}, Energy −${energyCost.toFixed(1)}.`;
      type = 'info';
      break;
    }
    case 'collect': {
      o2Cost = currentLoc.baseO2Cost * 0.6 * massEffort;
      energyCost = (currentLoc.baseEnergyCost * 0.7 + (caps.coolingEnergyPerMin + caps.co2EnergyPerMin) * 10) / 1.0;
      const collectCO2Gen = 5 * massEffort * currentLoc.thermalMod;
      co2Change = collectCO2Gen * (1 - caps.co2Eff * 0.8);
      fatigueChange = 12 * massEffort;
      timeCost = 10;
      samplesGained = Math.max(1, Math.round(currentLoc.scienceValue * (1 - state.fatigue / 200)));
      thermalChange = (currentLoc.thermalMod - caps.coolingEff) * 5;
      radiationGained = currentLoc.radiationMod * (1 - caps.protEff * 0.5) * 3;
      dustGained = currentLoc.dustMod * (1 - caps.protEff * 0.4) * 2;
      message = `Collected ${samplesGained} sample${samplesGained > 1 ? 's' : ''}. Time +${timeCost}min, O₂ −${o2Cost.toFixed(1)}, Fatigue +${fatigueChange.toFixed(0)}.`;
      type = 'success';
      break;
    }
    case 'observe': {
      o2Cost = currentLoc.baseO2Cost * 0.3 * massEffort;
      energyCost = (currentLoc.baseEnergyCost * 0.3 + (caps.coolingEnergyPerMin + caps.co2EnergyPerMin) * 5) / 1.0;
      const obsCO2Gen = 2 * massEffort;
      co2Change = obsCO2Gen * (1 - caps.co2Eff * 0.8);
      fatigueChange = 4 * massEffort;
      timeCost = 5;
      samplesGained = 1;
      thermalChange = (currentLoc.thermalMod - caps.coolingEff) * 3;
      radiationGained = currentLoc.radiationMod * (1 - caps.protEff * 0.5) * 2;
      dustGained = currentLoc.dustMod * (1 - caps.protEff * 0.4) * 1;
      message = `Observed and documented. +1 sample. Time +${timeCost}min, O₂ −${o2Cost.toFixed(1)}.`;
      type = 'info';
      break;
    }
    case 'rest': {
      o2Cost = 2.5;
      energyCost = 2 + (caps.coolingEnergyPerMin + caps.co2EnergyPerMin) * 8;
      // Rest generates minimal CO2, removal still active
      const restCO2Gen = 1.5;
      co2Change = restCO2Gen * (1 - caps.co2Eff * 0.8);
      // Rest reduces fatigue but does not clear CO2 or thermal stress instantly
      fatigueChange = -18;
      timeCost = 8;
      thermalChange = -2;
      message = `Rested. Fatigue −18, Time +${timeCost}min. CO₂ and thermal conditions persist.`;
      type = 'info';
      break;
    }
    case 'return': {
      const habitat = missionLocations[0];
      o2Cost = (habitat.baseO2Cost + 5) * massEffort;
      energyCost = (habitat.baseEnergyCost + 5 + (caps.coolingEnergyPerMin + caps.co2EnergyPerMin) * 10) / 1.0;
      const returnCO2Gen = 5 * massEffort;
      co2Change = returnCO2Gen * (1 - caps.co2Eff * 0.8);
      fatigueChange = 6 * massEffort;
      timeCost = 10;
      message = `Returning to habitat. Time +${timeCost}min, O₂ −${o2Cost.toFixed(1)}.`;
      type = 'info';
      break;
    }
  }

  // High fatigue increases O2 and energy cost of demanding actions
  if (state.fatigue > 60 && (action === 'move' || action === 'collect')) {
    const fatiguePenalty = (state.fatigue - 60) / 100;
    o2Cost *= 1 + fatiguePenalty * 0.3;
    fatigueChange += fatiguePenalty * 5;
  }

  // Insufficient CO2 removal increases physiological fatigue
  if (caps.co2Eff < 0.3 && (action === 'move' || action === 'collect' || action === 'observe')) {
    fatigueChange += (0.3 - caps.co2Eff) * 10;
  }

  // Low pressure safety increases risk
  if (caps.pressureSafety < 40 && action !== 'rest') {
    o2Cost *= 1.1;
  }

  const newState: MissionState = {
    o2: Math.max(0, state.o2 - o2Cost),
    energy: Math.max(0, state.energy - energyCost),
    co2: Math.max(0, Math.min(100, state.co2 + co2Change)),
    fatigue: Math.max(0, Math.min(100, state.fatigue + fatigueChange)),
    thermal: Math.max(0, Math.min(100, state.thermal + thermalChange)),
    radiation: Math.max(0, state.radiation + radiationGained),
    dust: Math.max(0, Math.min(100, state.dust + dustGained)),
    samples: state.samples + samplesGained,
    time: state.time + timeCost,
    currentLocation: action === 'move' ? targetLoc.id : action === 'return' ? 'habitat' : state.currentLocation,
    outcome: state.outcome,
    log: [...state.log, { action: action.toUpperCase(), detail: message, time: state.time + timeCost }],
  };

  // Check for critical failures
  if (newState.o2 <= 0) {
    newState.outcome = 'failure';
    newState.log.push({ action: 'CRITICAL', detail: 'Oxygen depleted. Life support failure.', time: newState.time });
  } else if (newState.energy <= 0) {
    newState.outcome = 'failure';
    newState.log.push({ action: 'CRITICAL', detail: 'Energy depleted. All systems offline.', time: newState.time });
  } else if (newState.thermal >= 100) {
    newState.outcome = 'failure';
    newState.log.push({ action: 'CRITICAL', detail: 'Critical overheating. Thermal runaway.', time: newState.time });
  } else if (newState.thermal <= 0) {
    newState.outcome = 'failure';
    newState.log.push({ action: 'CRITICAL', detail: 'Critical hypothermia. Thermal failure.', time: newState.time });
  } else if (newState.fatigue >= 100) {
    newState.outcome = 'failure';
    newState.log.push({ action: 'CRITICAL', detail: 'Exhaustion. Astronaut can no longer operate.', time: newState.time });
  } else if (newState.radiation >= 100) {
    newState.outcome = 'failure';
    newState.log.push({ action: 'CRITICAL', detail: 'Radiation exposure exceeded safe limits.', time: newState.time });
  } else if (newState.co2 >= 100) {
    newState.outcome = 'failure';
    newState.log.push({ action: 'CRITICAL', detail: 'CO₂ reached lethal levels. Life support failure.', time: newState.time });
  }

  return {
    result: { o2Cost, energyCost, co2Change, fatigueChange, timeCost, samplesGained, thermalChange, radiationGained, dustGained, message, type },
    newState,
  };
}

export function checkSafeAbort(state: MissionState): boolean {
  return state.currentLocation === 'habitat' && state.outcome === 'ongoing';
}

// SUCCESS requires score >= 70 AND all safety conditions met AND samples >= 3 AND at habitat
export function determineOutcome(
  state: MissionState,
  score: number,
  action: MissionAction,
): MissionOutcome {
  if (state.outcome === 'failure') return 'failure';

  // Safe abort: returned to habitat voluntarily with ongoing status
  if (action === 'return' && checkSafeAbort(state)) {
    return 'safe_abort';
  }

  // Success: at habitat, has 3+ samples, score >= 70, all safety conditions met
  if (
    state.currentLocation === 'habitat' &&
    state.samples >= 3 &&
    score >= 70 &&
    state.o2 > 0 &&
    state.energy > 0 &&
    state.co2 < CO2_DANGER_THRESHOLD &&
    state.fatigue < 100 &&
    state.thermal > 0 &&
    state.thermal < 100 &&
    state.radiation < 100
  ) {
    return 'success';
  }

  return 'ongoing';
}

export function calculateMissionScore(
  state: MissionState,
  config: MissionConfig,
  outcome: MissionOutcome
): ScoreBreakdown {
  // Base survival multiplier — lower than before so 70% requires good play
  const survivalMult = outcome === 'success' ? 1.0 : outcome === 'safe_abort' ? 0.75 : 0.3;

  // Life support: O2 remaining + CO2 management + fatigue management
  const lifeSupport = Math.round(
    Math.min(100, (state.o2 * 0.4 + (100 - state.co2) * 0.35 + (100 - state.fatigue) * 0.25)) * survivalMult
  );

  // Energy efficiency: energy remaining (water removed)
  const energyEfficiency = Math.round(state.energy * survivalMult);

  // Thermal: thermal near 50 is ideal
  const thermalDist = Math.abs(state.thermal - 50);
  const thermalManagement = Math.round(Math.max(0, 100 - thermalDist * 2) * survivalMult);

  // Pressure: config near ideal (55-65)
  const pressureDist = Math.abs(config.pressure - 60);
  const pressureManagement = Math.round(Math.max(0, 100 - pressureDist * 3) * survivalMult);

  // Environmental: low radiation + low dust
  const environmentalProtection = Math.round(
    Math.max(0, (100 - state.radiation) * 0.5 + (100 - state.dust) * 0.5) * survivalMult
  );

  // Overall balance: penalize extreme configs
  const avgSetting = (config.cooling + config.co2Removal + config.envProtection) / 3;
  const resourceWaste = Math.max(0, avgSetting - 60);
  const powerImbalance =
    Math.abs(config.powerAllocation.cooling - 33.3) +
    Math.abs(config.powerAllocation.co2 - 33.3) +
    Math.abs(config.powerAllocation.protection - 33.3);
  const overallBalance = Math.round(Math.max(0, 100 - resourceWaste * 2 - powerImbalance * 0.5) * survivalMult);

  // Scientific return bonus
  const scienceBonus = Math.min(12, state.samples * 2);

  const total = Math.round(
    Math.min(100,
      lifeSupport * 0.22 +
      energyEfficiency * 0.15 +
      thermalManagement * 0.13 +
      pressureManagement * 0.08 +
      environmentalProtection * 0.12 +
      overallBalance * 0.1 +
      scienceBonus
    )
  );

  return {
    lifeSupport,
    energyEfficiency,
    thermalManagement,
    pressureManagement,
    environmentalProtection,
    overallBalance,
    total,
  };
}

export function generateDebrief(state: MissionState, outcome: MissionOutcome, config: MissionConfig): string {
  const caps = computeSuitCapabilities(config);
  const parts: string[] = [];

  if (outcome === 'success') {
    parts.push(`Mission completed successfully. The astronaut returned to the habitat with ${state.samples} samples collected over ${state.time} minutes of surface operations.`);

    if (state.o2 > 50) parts.push('Oxygen management was efficient — significant reserves remained at mission end.');
    else parts.push('Oxygen reserves were low at mission end. A longer mission would have risked depletion.');

    if (state.energy > 40) parts.push('Energy management was effective, with adequate reserves remaining.');
    else parts.push('Energy was nearly depleted. Lower system demands or a shorter mission would be safer.');

    if (state.co2 < 30) parts.push('CO₂ removal performed well — the atmosphere inside the suit stayed clean throughout.');
    else if (state.co2 < CO2_DANGER_THRESHOLD) parts.push(`CO₂ reached ${Math.round(state.co2)}% — elevated but within safe limits. Higher CO₂ removal would provide more margin.`);
    else parts.push(`CO₂ reached ${Math.round(state.co2)}% — dangerously close to the alarm threshold.`);

    if (state.fatigue < 50) parts.push('Fatigue was well managed through rest cycles.');
    else parts.push('Fatigue was elevated — more rest periods would improve astronaut performance.');

    if (caps.effectiveMass > 70) parts.push(`The suit's higher effective mass (${Math.round(caps.effectiveMass)} relative units) increased physical effort during movement and sample collection.`);
    else if (caps.effectiveMass < 55) parts.push(`The suit's lower effective mass (${Math.round(caps.effectiveMass)} relative units) allowed easier movement but offered less protection.`);

    parts.push(`Thermal ended at ${Math.round(state.thermal)}% — ${state.thermal > 60 ? 'slightly warm' : state.thermal < 40 ? 'slightly cool' : 'well balanced'}.`);
    parts.push('Educational simulation — these values are simplified models, not validated engineering specifications.');
    return parts.join(' ');
  }

  if (outcome === 'safe_abort') {
    parts.push(`Safe abort completed. The astronaut detected growing risk and returned to the habitat before a critical condition developed.`);
    parts.push(`${state.samples} samples were collected over ${state.time} minutes before the decision to return.`);
    parts.push('This was a responsible safety decision. The mission objectives were not fully completed, but the astronaut returned safely.');

    if (state.co2 > 50) parts.push(`CO₂ had reached ${Math.round(state.co2)}% — the CO₂ removal setting (${config.co2Removal}%) was insufficient for the astronaut's workload, causing the simulated CO₂ level to enter the danger range.`);
    if (state.fatigue > 60) parts.push(`Fatigue was elevated at ${Math.round(state.fatigue)}%. The suit's effective mass of ${Math.round(caps.effectiveMass)} relative units contributed to physical exertion during movement.`);
    if (state.energy < 30) parts.push('Energy was running low — the cooling and CO₂ removal systems were drawing significant power.');
    if (state.thermal > 70) parts.push(`Thermal reached ${Math.round(state.thermal)}% — the cooling setting (${config.cooling}%) was not sufficient for the environmental conditions.`);
    parts.push('On the next attempt, consider adjusting CO₂ removal, cooling, or environmental protection to better match the mission demands.');
    parts.push('Educational simulation — these values are simplified models, not validated engineering specifications.');
    return parts.join(' ');
  }

  // Failure
  const lastCritical = [...state.log].reverse().find((l) => l.action === 'CRITICAL');
  if (lastCritical) {
    parts.push(`Mission failed: ${lastCritical.detail}`);
  }
  parts.push(`The astronaut was at ${missionLocations.find((l) => l.id === state.currentLocation)?.name ?? 'unknown location'} when the failure occurred.`);
  parts.push(`${state.samples} samples were collected over ${state.time} minutes.`);

  if (state.o2 <= 0) parts.push('Oxygen was depleted. The mission consumed too much O₂ — consider shorter traverses, lighter suit configuration, or fewer sample collections.');
  if (state.energy <= 0) {
    parts.push('Energy was depleted. ');
    if (config.cooling > 60) parts.push('The high cooling setting drew significant power. ');
    if (config.co2Removal > 60) parts.push('The high CO₂ removal setting also contributed to energy drain. ');
    parts.push('Reduce system demands or balance power allocation better.');
  }
  if (state.co2 >= 100) {
    parts.push(`CO₂ reached lethal levels. The CO₂ removal setting (${config.co2Removal}%) was insufficient for the astronaut's workload, causing CO₂ to accumulate beyond safe limits.`);
  } else if (state.co2 > CO2_DANGER_THRESHOLD) {
    parts.push(`CO₂ reached ${Math.round(state.co2)}% — the CO₂ removal setting (${config.co2Removal}%) was insufficient. Higher CO₂ removal or lower exertion would prevent dangerous accumulation.`);
  }
  if (state.thermal >= 100) parts.push(`Thermal reached ${Math.round(state.thermal)}%. The cooling setting (${config.cooling}%) was insufficient for the environmental conditions — increase cooling or allocate more power to it.`);
  if (state.thermal <= 0) parts.push('The suit over-cooled. Reduce cooling intensity in cold conditions.');
  if (state.fatigue >= 100) {
    parts.push('Astronaut exhaustion. ');
    if (caps.effectiveMass > 70) parts.push(`The suit's higher effective mass (${Math.round(caps.effectiveMass)} relative units) increased movement effort and contributed to fatigue. `);
    if (config.co2Removal < 40) parts.push('Low CO₂ removal may also have increased physiological fatigue. ');
    parts.push('Schedule rest periods and consider a lighter suit configuration.');
  }
  if (state.radiation >= 100) parts.push('Radiation exposure was too high. Increase environmental protection or use reinforced materials.');

  // Add causal explanation if config contributed
  if (caps.effectiveMass > 75 && (state.fatigue > 70 || state.o2 < 20)) {
    parts.push(`The higher effective suit mass (${Math.round(caps.effectiveMass)} relative units) from environmental protection setting ${config.envProtection}% increased movement effort and contributed to faster fatigue and oxygen consumption.`);
  }
  if (config.cooling > 60 && state.energy < 30) {
    parts.push(`The cooling setting (${config.cooling}%) maintained better thermal control but increased energy demand, contributing to the energy shortfall.`);
  }

  parts.push('Educational simulation — these values are simplified models, not validated engineering specifications.');
  return parts.join(' ');
}
