import { Home, Globe, Shirt, Rocket, ClipboardList } from 'lucide-react';

export type View = 'home' | 'mars' | 'argonaut' | 'mission' | 'educators' | 'mk2';

interface NavBarProps {
  view: View;
  onNavigate: (v: View) => void;
  progress: number;
}

const navItems: { id: View; label: string; icon: typeof Home }[] = [
  { id: 'mars', label: 'MARS', icon: Globe },
  { id: 'argonaut', label: 'ARGONAUT', icon: Shirt },
  { id: 'mission', label: 'MISSION', icon: Rocket },
  { id: 'educators', label: 'STATUS', icon: ClipboardList },
];

export default function NavBar({ view, onNavigate, progress }: NavBarProps) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-[rgba(64,96,150,0.2)] bg-[rgba(3,5,13,0.85)] backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
        {/* Logo */}
        <button
          onClick={() => onNavigate('home')}
          className="flex items-center gap-2 shrink-0 group"
        >
          <div className="w-7 h-7 rounded border border-[rgba(91,141,239,0.4)] flex items-center justify-center bg-[rgba(91,141,239,0.1)] group-hover:bg-[rgba(91,141,239,0.2)] transition-colors">
            <Home size={14} className="text-[#5b8def]" />
          </div>
          <span className="font-display text-sm font-bold text-white hidden sm:block tracking-wider">
            ARGONAUT
          </span>
        </button>

        {/* Nav links */}
        <nav className="flex items-center gap-1 sm:gap-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = view === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`relative flex items-center gap-1.5 px-2.5 sm:px-4 py-2 rounded-md text-xs font-display font-medium tracking-wider transition-all duration-200 ${
                  active
                    ? 'text-white bg-[rgba(91,141,239,0.15)] border border-[rgba(91,141,239,0.3)]'
                    : 'text-[#7a8aa3] hover:text-white hover:bg-[rgba(91,141,239,0.08)] border border-transparent'
                }`}
              >
                <Icon size={14} />
                <span className="hidden md:block">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Progress */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="hidden sm:flex flex-col items-end">
            <span className="text-[9px] font-mono-tech text-[#5a6a83] tracking-wider">MISSION PROGRESS</span>
            <span className="text-xs font-display font-bold text-[#5b8def]">{progress}%</span>
          </div>
          <div className="w-16 sm:w-24 h-1.5 bg-[rgba(64,96,150,0.2)] rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#3b6cb7] to-[#5b8def] transition-all duration-500 rounded-full"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </header>
  );
}
