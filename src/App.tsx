import { useCallback, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { CinematicIntro } from './components/CinematicIntro';
import { PortfolioView } from './components/PortfolioView';

const INTRO_SESSION_KEY = 'harsh_rathore_intro_seen_v1';

function hasSeenIntroThisSession(): boolean {
  try {
    return window.sessionStorage.getItem(INTRO_SESSION_KEY) === '1';
  } catch {
    return false;
  }
}

function markIntroSeenThisSession(): void {
  try {
    window.sessionStorage.setItem(INTRO_SESSION_KEY, '1');
  } catch {
    // Ignore storage errors in restricted browsing modes
  }
}

export function App() {
  const [alreadySeen] = useState<boolean>(() =>
    typeof window !== 'undefined' ? hasSeenIntroThisSession() : false,
  );
  const [showIntro, setShowIntro] = useState<boolean>(!alreadySeen);
  const [portfolioRevealed, setPortfolioRevealed] = useState<boolean>(alreadySeen);

  const handleTransitionStart = useCallback(() => {
    markIntroSeenThisSession();
    setPortfolioRevealed(true);
  }, []);

  const handleIntroFinished = useCallback(() => {
    setShowIntro(false);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      {/* Main portfolio is always mounted & preloaded underneath the intro */}
      <PortfolioView
        revealed={portfolioRevealed}
        skipEntranceDelay={alreadySeen}
      />

      {/* Fullscreen 100dvh cinematic video intro — plays once per session */}
      {showIntro && (
        <CinematicIntro
          onTransitionStart={handleTransitionStart}
          onFinished={handleIntroFinished}
        />
      )}
    </MotionConfig>
  );
}

export default App;
