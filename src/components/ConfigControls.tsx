import { useSuit } from '@/context/SuitContext';
import { Thermometer, Gauge, Filter, BatteryCharging, ShieldCheck, Layers, Info } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface LevelInfo {
  label: string;
  risk: string;
  color: string;
}

function getPressureLevel(v: number): LevelInfo {
  if (v < 30) return { label: 'BAJO', risk: 'Presión insuficiente — riesgo para la supervivencia del astronauta.', color: '#ef6b6b' };
  if (v < 45) return { label: 'SUBÓPTIMO', risk: 'Presión baja — seguridad reducida, posible necesidad de pre-respiración.', color: '#e88c4a' };
  if (v <= 75) return { label: 'EQUILIBRADO', risk: 'Presión adecuada para operaciones de superficie.', color: '#4ade80' };
  if (v <= 90) return { label: 'ALTO', risk: 'Presión alta — traje rígido, mayor fatiga y demanda de recursos.', color: '#e88c4a' };
  return { label: 'CRÍTICO', risk: 'Presión excesiva — rigidez extrema, alta demanda del sistema.', color: '#ef6b6b' };
}

function getCoolingLevel(v: number): LevelInfo {
  if (v < 30) return { label: 'BAJO', risk: 'Riesgo de sobrecalentamiento durante actividad física.', color: '#ef6b6b' };
  if (v < 45) return { label: 'SUBÓPTIMO', risk: 'Refrigeración marginal — riesgo durante eventos térmicos.', color: '#e88c4a' };
  if (v <= 80) return { label: 'EQUILIBRADO', risk: 'Control térmico adecuado para la mayoría de condiciones.', color: '#4ade80' };
  if (v <= 92) return { label: 'ALTO', risk: 'Refrigeración excesiva — mayor consumo de agua y energía.', color: '#e88c4a' };
  return { label: 'CRÍTICO', risk: 'Refrigeración extrema — desperdicio crítico de agua y energía.', color: '#ef6b6b' };
}

function getCo2Level(v: number): LevelInfo {
  if (v < 30) return { label: 'BAJO', risk: 'Riesgo de acumulación de CO₂ durante actividad sostenida.', color: '#ef6b6b' };
  if (v < 45) return { label: 'SUBÓPTIMO', risk: 'Capacidad marginal — riesgo durante alta actividad metabólica.', color: '#e88c4a' };
  if (v <= 80) return { label: 'EQUILIBRADO', risk: 'Eliminación de CO₂ adecuada para la misión.', color: '#4ade80' };
  if (v <= 92) return { label: 'ALTO', risk: 'Capacidad excesiva — mayor demanda energética del sistema.', color: '#e88c4a' };
  return { label: 'CRÍTICO', risk: 'Sobredimensionamiento — consumo innecesario de energía.', color: '#ef6b6b' };
}

function getProtectionLevel(v: number): LevelInfo {
  if (v < 30) return { label: 'BAJO', risk: 'Exposición incrementada a radiación y polvo marciano.', color: '#ef6b6b' };
  if (v < 45) return { label: 'SUBÓPTIMO', risk: 'Protección marginal — riesgo durante tormentas de polvo.', color: '#e88c4a' };
  if (v <= 80) return { label: 'EQUILIBRADO', risk: 'Protección ambiental adecuada para la misión.', color: '#4ade80' };
  if (v <= 92) return { label: 'ALTO', risk: 'Protección adicional — mayor costo de masa y recursos.', color: '#e88c4a' };
  return { label: 'CRÍTICO', risk: 'Protección extrema — masa y costo excesivos para la misión.', color: '#ef6b6b' };
}

function getPowerLevel(v: number): LevelInfo {
  if (v < 15) return { label: 'INSUFICIENTE', risk: 'Energía insuficiente para este subsistema.', color: '#ef6b6b' };
  if (v < 30) return { label: 'BAJO', risk: 'Asignación baja — el subsistema puede no funcionar adecuadamente.', color: '#e88c4a' };
  if (v <= 50) return { label: 'EQUILIBRADO', risk: 'Asignación adecuada para operación normal.', color: '#4ade80' };
  if (v <= 70) return { label: 'ALTO', risk: 'Asignación alta — menos energía disponible para otros sistemas.', color: '#e88c4a' };
  return { label: 'DESEQUILIBRADO', risk: 'Asignación excesiva — otros sistemas críticos pueden fallar.', color: '#ef6b6b' };
}

const materialInfo: Record<string, { desc: string }> = {
  lightweight: { desc: 'Baja masa, movimiento más fácil, menor protección.' },
  standard: { desc: 'Masa, protección y movilidad equilibradas.' },
  reinforced: { desc: 'Alta durabilidad y protección, más pesado y rígido.' },
};

export default function ConfigControls() {
  const { config, setConfig } = useSuit();

  return (
    <div className="panel panel-glow clip-notch p-5 sm:p-6 space-y-6">
      <div className="flex items-center gap-2">
        <Layers size={18} className="text-[#5b8def]" />
        <h3 className="font-display text-base font-bold text-white tracking-wide">SUIT CONFIGURATION</h3>
        <span className="text-[10px] font-mono-tech text-[#5a6a83] ml-auto">SIMULATION VALUES</span>
      </div>
      <div className="hud-line" />

      <SliderControl
        icon={Gauge}
        label="PRESSURE"
        value={config.pressure}
        min={0}
        max={100}
        onChange={(v) => setConfig({ pressure: v })}
        level={getPressureLevel(config.pressure)}
      />

      <SliderControl
        icon={Thermometer}
        label="COOLING"
        value={config.cooling}
        min={0}
        max={100}
        onChange={(v) => setConfig({ cooling: v })}
        level={getCoolingLevel(config.cooling)}
      />

      <SliderControl
        icon={Filter}
        label="CO₂ REMOVAL"
        value={config.co2Removal}
        min={0}
        max={100}
        onChange={(v) => setConfig({ co2Removal: v })}
        level={getCo2Level(config.co2Removal)}
      />

      <SliderControl
        icon={ShieldCheck}
        label="ENV. PROTECTION"
        value={config.envProtection}
        min={0}
        max={100}
        onChange={(v) => setConfig({ envProtection: v })}
        level={getProtectionLevel(config.envProtection)}
      />

      {/* Power Allocation */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <BatteryCharging size={15} className="text-[#5b8def]" />
          <label className="text-sm font-display font-semibold text-white tracking-wide">POWER ALLOCATION</label>
        </div>
        <p className="text-[11px] text-[#5a6a83] mb-3">Distribute 100% of available energy across systems. The total must stay at 100%.</p>
        <div className="space-y-3">
          {([
            { key: 'cooling' as const, label: 'Cooling' },
            { key: 'co2' as const, label: 'CO₂ Removal' },
            { key: 'protection' as const, label: 'Protection' },
          ]).map((item) => {
            const lvl = getPowerLevel(config.powerAllocation[item.key]);
            return (
              <div key={item.key}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs text-[#b0bcd0]">{item.label}</span>
                  <span className="text-xs font-mono-tech font-semibold" style={{ color: lvl.color }}>
                    {config.powerAllocation[item.key]}% · {lvl.label}
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={80}
                  value={config.powerAllocation[item.key]}
                  onChange={(e) => {
                    const newVal = Number(e.target.value);
                    const others = (['cooling', 'co2', 'protection'] as const).filter((k) => k !== item.key);
                    const remaining = 100 - newVal;
                    const otherTotal = others.reduce((s, k) => s + config.powerAllocation[k], 0);
                    const adjusted = { ...config.powerAllocation, [item.key]: newVal };
                    if (otherTotal > 0) {
                      others.forEach((k) => {
                        adjusted[k] = Math.round((config.powerAllocation[k] / otherTotal) * remaining);
                      });
                    } else {
                      others.forEach((k) => {
                        adjusted[k] = Math.round(remaining / 2);
                      });
                    }
                    const sum = adjusted.cooling + adjusted.co2 + adjusted.protection;
                    if (sum !== 100) {
                      adjusted[others[0]] += 100 - sum;
                    }
                    setConfig({ powerAllocation: adjusted });
                  }}
                  className="w-full"
                />
                <p className="text-[11px] mt-1 leading-relaxed flex items-start gap-1" style={{ color: '#7a8aa3' }}>
                  <Info size={11} className="shrink-0 mt-0.5 text-[#5a6a83]" />
                  {lvl.risk}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Material */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <Layers size={15} className="text-[#5b8def]" />
          <label className="text-sm font-display font-semibold text-white tracking-wide">MATERIAL</label>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {(['lightweight', 'standard', 'reinforced'] as const).map((m) => (
            <button
              key={m}
              onClick={() => setConfig({ material: m })}
              className={`px-3 py-2.5 rounded-lg text-xs font-display font-semibold tracking-wide capitalize transition-all border ${
                config.material === m
                  ? 'bg-[rgba(91,141,239,0.2)] border-[#5b8def] text-white'
                  : 'bg-[rgba(64,96,150,0.08)] border-[rgba(64,96,150,0.2)] text-[#7a8aa3] hover:text-white hover:border-[rgba(91,141,239,0.3)]'
              }`}
            >
              {m}
            </button>
          ))}
        </div>
        <p className="text-[11px] text-[#7a8aa3] mt-2 flex items-start gap-1">
          <Info size={12} className="shrink-0 mt-0.5 text-[#5a6a83]" />
          {materialInfo[config.material].desc}
        </p>
      </div>

      <div className="hud-line" />
      <p className="text-[10px] font-mono-tech text-[#5a6a83] text-center tracking-wider">
        VALORES EDUCATIVOS DE SIMULACIÓN — NO SON DATOS DE INGENIERÍA CERTIFICADOS
      </p>
    </div>
  );
}

function SliderControl({
  icon: Icon,
  label,
  value,
  min,
  max,
  onChange,
  level,
}: {
  icon: LucideIcon;
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (v: number) => void;
  level: LevelInfo;
}) {
  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <Icon size={15} className="text-[#5b8def]" />
          <label className="text-sm font-display font-semibold text-white tracking-wide">{label}</label>
        </div>
        <span className="text-xs font-mono-tech font-semibold" style={{ color: level.color }}>
          {value}% · {level.label}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full"
      />
      <p className="text-[11px] text-[#7a8aa3] mt-2 leading-relaxed flex items-start gap-1">
        <Info size={11} className="shrink-0 mt-0.5 text-[#5a6a83]" />
        {level.risk}
      </p>
    </div>
  );
}
