import { Rocket, BookOpen, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import type { View } from '@/components/NavBar';

interface HomeScreenProps {
  onNavigate: (v: View) => void;
}

export default function HomeScreen({ onNavigate }: HomeScreenProps) {
  const [showHowItWorks, setShowHowItWorks] = useState(false);

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center px-4 py-12 sm:py-16 grid-overlay">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.pexels.com/photos/956999/milky-way-starry-sky-night-sky-star-956999.jpeg?auto=compress&cs=tinysrgb&w=1920')`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#03050d]/85 via-[#03050d]/70 to-[#03050d]/90" />

      <div className="relative w-full max-w-5xl mx-auto text-center fade-in">
        <header className="grid grid-cols-[72px_minmax(0,1fr)_72px] sm:grid-cols-[112px_minmax(0,1fr)_112px] items-center gap-3 sm:gap-6 mb-12 sm:mb-14">
          <img
            src="/image copy.png"
            alt='Logotipo oficial de la Preparatoria 7 "Dr. Oscar Vela Cantú"'
            className="w-16 h-16 sm:w-24 sm:h-24 object-contain justify-self-center"
          />
          <div className="min-w-0 space-y-1">
            <p className="text-[11px] sm:text-sm font-display text-[#a5b2c8] tracking-wide leading-tight">
              Preparatoria 7 "Dr. Oscar Vela Cantú"
            </p>
            <p className="text-[9px] sm:text-xs font-mono-tech text-[#71819b] tracking-[0.08em] leading-tight">
              Universidad Autónoma de Nuevo León
            </p>
          </div>
          <img
            src="/image.png"
            alt="Escudo oficial de la Universidad Autónoma de Nuevo León (UANL)"
            className="w-16 h-16 sm:w-24 sm:h-24 object-contain justify-self-center"
          />
        </header>

        <section>
          <h1 className="font-display text-[3.25rem] leading-none sm:text-8xl font-semibold text-white tracking-[0.12em] sm:tracking-[0.16em] mb-3 title-argonaut">
            ARGONAUT
          </h1>
          <h2 className="font-display text-sm sm:text-2xl font-semibold text-[#e8704a] tracking-[0.18em] sm:tracking-[0.28em] leading-relaxed">
            FROM SPACESUIT TO CLASSROOM
          </h2>

          <p className="text-base sm:text-lg text-[#8c9ab0] mt-7 mb-2 font-display tracking-wide">
            An interactive STEM learning mission
          </p>
          <p className="text-sm sm:text-base text-[#667791] max-w-xl mx-auto mb-10 leading-relaxed">
            Explore Mars. Understand the environment. Configure Argonaut.
            <br />
            Keep the astronaut alive.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-16">
            <button
              onClick={() => onNavigate('mars')}
              className="group relative inline-flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-[#3b6cb7] to-[#5b8def] rounded-lg font-display font-bold text-white tracking-wider text-sm transition-all duration-200 hover:shadow-[0_0_30px_rgba(91,141,239,0.4)] hover:scale-[1.02] active:scale-[0.98] clip-notch"
            >
              <Rocket size={18} />
              START MISSION
              <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => setShowHowItWorks(true)}
              className="inline-flex items-center gap-2 px-6 py-3.5 border border-[rgba(64,96,150,0.3)] rounded-lg font-display font-semibold text-[#b0bcd0] tracking-wider text-sm transition-all duration-200 hover:text-white hover:border-[rgba(91,141,239,0.4)] hover:bg-[rgba(91,141,239,0.08)]"
            >
              <BookOpen size={16} />
              HOW IT WORKS
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 text-[10px] font-mono-tech tracking-wider text-[#5a6a83]">
            {['EXPLORE', 'LEARN', 'DESIGN', 'TEST', 'FAIL', 'IMPROVE', 'SURVIVE'].map((step, i, arr) => (
              <span key={step} className="flex items-center gap-2">
                <span className="text-[#7da5f5]">{step}</span>
                {i < arr.length - 1 && <ChevronRight size={12} className="text-[#3a4a63]" />}
              </span>
            ))}
          </div>
        </section>
      </div>

      <div className="relative mt-16 pt-7 border-t border-[rgba(64,96,150,0.1)] text-center">
        <button
          onClick={() => onNavigate('mk2')}
          className="group inline-flex flex-col items-center gap-1 text-[#3a4a63] hover:text-[#5a6a83] transition-colors"
        >
          <span className="text-[10px] font-mono-tech tracking-widest">ARGONAUT PROJECT</span>
          <span className="text-[9px] tracking-wide">Conceptual Mars surface suit project</span>
          <span className="text-[10px] font-display tracking-wide flex items-center gap-1 mt-0.5 group-hover:text-[#5b8def] transition-colors">
            Explore project <ChevronRight size={10} className="group-hover:translate-x-0.5 transition-transform" />
          </span>
        </button>
      </div>

      {showHowItWorks && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm fade-in"
          onClick={() => setShowHowItWorks(false)}
        >
          <div
            className="panel panel-glow clip-notch max-w-lg p-6 sm:p-8 scale-in"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="font-display text-xl font-bold text-white tracking-wide mb-1">HOW IT WORKS</h3>
            <div className="hud-line mb-5" />
            <div className="space-y-4 text-left">
              {[
                { n: '01', t: 'Explore Mars', d: 'Click on Mars hotspots to learn about the atmosphere, pressure, temperature, radiation, dust, and more.' },
                { n: '02', t: 'Study Argonaut', d: 'Examine each spacesuit system — helmet, pressure, life support, cooling, power, materials, and safety.' },
                { n: '03', t: 'Configure the Suit', d: 'Adjust pressure, cooling, CO₂ removal, power allocation, materials, and protection using the controls.' },
                { n: '04', t: 'Run the Mission', d: 'Launch a simulated Mars surface EVA. Your configuration faces real Martian conditions — dust storms, temperature shifts, CO₂ buildup.' },
                { n: '05', t: 'Learn from Failure', d: 'If the astronaut does not survive, you will learn why and can redesign. Failure is part of the learning process.' },
                { n: '06', t: 'Improve and Survive', d: 'Iterate on your design until the astronaut completes the mission safely. Every part of a spacesuit is a science lesson.' },
              ].map((s) => (
                <div key={s.n} className="flex gap-4">
                  <span className="font-mono-tech text-sm font-bold text-[#5b8def] shrink-0">{s.n}</span>
                  <div>
                    <p className="text-sm font-display font-semibold text-white tracking-wide">{s.t}</p>
                    <p className="text-xs text-[#7a8aa3] mt-0.5 leading-relaxed">{s.d}</p>
                  </div>
                </div>
              ))}
            </div>
            <button
              onClick={() => setShowHowItWorks(false)}
              className="w-full mt-6 py-3 bg-[rgba(91,141,239,0.15)] border border-[rgba(91,141,239,0.3)] rounded-lg font-display font-semibold text-white tracking-wider text-sm hover:bg-[rgba(91,141,239,0.25)] transition-colors"
            >
              UNDERSTOOD
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
