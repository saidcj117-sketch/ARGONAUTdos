import { marsHotspots, type MarsHotspot } from '@/data/marsData';
import {
  ArrowDownToLine,
  Circle,
  Cloud,
  Droplets,
  Gauge,
  Radiation,
  Sun,
  Thermometer,
  Wind,
  type LucideIcon,
} from 'lucide-react';
import { useState } from 'react';

const iconMap: Record<string, LucideIcon> = {
  ArrowDownToLine,
  Cloud,
  Gauge,
  Radiation,
  Sun,
  Thermometer,
  Wind,
  Circle,
};

interface MarsVisualProps {
  onSelect: (hotspot: MarsHotspot) => void;
  selectedId: string | null;
}

export default function MarsVisual({ onSelect, selectedId }: MarsVisualProps) {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <div className="relative w-full max-w-[520px] aspect-square mx-auto select-none">
      {/* Orbital ring */}
      <div className="absolute inset-[-6%] rounded-full border border-[rgba(91,141,239,0.1)] animate-spin-slow" />
      <div className="absolute inset-[-12%] rounded-full border border-[rgba(91,141,239,0.06)]" />

      {/* Mars body */}
      <div
        className="absolute inset-0 rounded-full overflow-hidden"
        style={{
          boxShadow:
            'inset -30px -30px 80px rgba(0,0,0,0.65), inset 15px 15px 50px rgba(255,190,130,0.1), 0 0 60px rgba(180,70,50,0.18)',
        }}
      >
        <img
          src="/assets/images/image.png"
          alt="Mars surface"
          className="h-full w-full object-cover"
        />
      </div>

      {/* atmospheric glow */}
      <div
        className="absolute inset-[-2%] rounded-full opacity-30 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, transparent 48%, rgba(200,100,70,0.3) 51%, transparent 56%)',
        }}
      />

      {/* Hotspots */}
      {marsHotspots.map((spot) => {
        const isHovered = hovered === spot.id;
        const isSelected = selectedId === spot.id;
        const IconComp = iconMap[spot.icon] ?? Circle;
        return (
          <button
            key={spot.id}
            onClick={() => onSelect(spot)}
            onMouseEnter={() => setHovered(spot.id)}
            onMouseLeave={() => setHovered(null)}
            className="absolute -translate-x-1/2 -translate-y-1/2 z-10 group"
            style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
            aria-label={spot.label}
          >
            {/* pulse ring */}
            <span
              className={`absolute inset-0 rounded-full border-2 ${
                isSelected ? 'border-[#5b8def]' : 'border-[#e8704a]'
              } animate-pulse-ring`}
            />
            {/* dot */}
            <span
              className={`relative flex items-center justify-center w-7 h-7 rounded-full border-2 transition-all duration-200 ${
                isSelected || isHovered
                  ? 'bg-[#5b8def] border-[#7da5f5] scale-110'
                  : 'bg-[rgba(232,112,74,0.8)] border-[#e8704a] hover:bg-[#e8704a]'
              }`}
              style={{ boxShadow: '0 0 12px rgba(91,141,239,0.4)' }}
            >
              <IconComp size={13} className="text-white" />
            </span>
            {/* label */}
            <span
              className={`absolute top-9 left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] font-display font-semibold tracking-wider transition-all duration-200 ${
                isHovered || isSelected
                  ? 'opacity-100 text-white'
                  : 'opacity-0 text-[#7a8aa3] group-hover:opacity-100'
              }`}
            >
              {spot.label.toUpperCase()}
            </span>
          </button>
        );
      })}
    </div>
  );
}
