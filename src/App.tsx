import { useCallback, useState } from 'react';
import { parsePaintSplashQaOverride } from './animations/paintSplashBus';
import { factory } from './config/finish';
import { useStory, visitStoryPosition } from './animations/story';
import { HeroSection } from './components/hero/HeroSection';
import { Booking, type RequestKind } from './components/commercial/Booking';
import { Navbar } from './components/layout/Navbar';

export function App() {
  const [request, setRequest] = useState<RequestKind | null>(null);
  const [finish, setFinish] = useState(() => {
    const qa = parsePaintSplashQaOverride();
    return { ...factory, paint: qa?.paintIndex ?? 2 };
  });

  const experienceMode = useStory();

  const handleEnterHero = useCallback(() => {
    visitStoryPosition(0);
  }, []);

  const handleStartReveal = useCallback(() => {
    visitStoryPosition(0.23);
  }, []);

  const handleStartEngineering = useCallback(() => {
    visitStoryPosition(0.708);
  }, []);

  const handleConfigure = useCallback(() => {
    visitStoryPosition(0.945);
  }, []);

  return (
    <>
      <Navbar
        onConfigure={handleConfigure}
        experienceMode={experienceMode}
        onEnterHero={handleEnterHero}
        onStartReveal={handleStartReveal}
        onStartEngineering={handleStartEngineering}
        onBook={() => setRequest('viewing')}
      />
      <main>
        <HeroSection
          experienceMode={experienceMode}
          onStartReveal={handleStartReveal}
          onExitToHero={handleEnterHero}
          onBookViewing={() => setRequest('viewing')}
          finish={finish}
          setFinish={setFinish}
          hidden={!!request}
        />
      </main>
      {request && (
        <Booking
          initial={request}
          finish={finish}
          close={() => setRequest(null)}
        />
      )}
    </>
  );
}

export default App;
