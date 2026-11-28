import { useState, Suspense, lazy } from 'react';
import { SuitProvider, useSuit } from '@/context/SuitContext';
import Starfield from '@/components/Starfield';
import NavBar, { type View } from '@/components/NavBar';
import HomeScreen from '@/screens/HomeScreen';
import MarsScreen from '@/screens/MarsScreen';
import MissionScreen from '@/screens/MissionScreen';
import EducatorsScreen from '@/screens/EducatorsScreen';
import Mk2Screen from '@/screens/Mk2Screen';

const ArgonautScreen = lazy(() => import('@/screens/ArgonautScreen'));

function AppContent() {
  const [view, setView] = useState<View>('home');
  const { progress } = useSuit();

  const navigate = (v: View) => {
    setView(v);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen bg-[#03050d] text-[#e7ecf3]">
      <Starfield density={260} />
      {view !== 'home' && <NavBar view={view} onNavigate={navigate} progress={progress} />}

      <main>
        {view === 'home' && <HomeScreen onNavigate={navigate} />}
        {view === 'mars' && <MarsScreen />}
        {view === 'argonaut' && (
          <Suspense fallback={<div className="min-h-screen pt-20 flex items-center justify-center"><p className="text-sm text-[#7a8aa3] font-mono-tech tracking-wider">LOADING SUIT MODEL...</p></div>}>
            <ArgonautScreen />
          </Suspense>
        )}
        {view === 'mission' && <MissionScreen />}
        {view === 'educators' && <EducatorsScreen onNavigate={navigate} />}
        {view === 'mk2' && <Mk2Screen onNavigate={navigate} />}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <SuitProvider>
      <AppContent />
    </SuitProvider>
  );
}
