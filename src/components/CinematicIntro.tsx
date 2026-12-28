import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { PlayIcon } from './SocialIcons';

interface CinematicIntroProps {
  /** Called immediately when exit transition begins (t = 0.0s) so portfolio reveals in sync */
  onTransitionStart: () => void;
  /** Called after exit blur/fade finishes so intro node unmounts cleanly */
  onFinished: () => void;
}

const EXIT_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const EXIT_DURATION = 0.68;
const MAX_INTRO_DURATION_SECONDS = 5;

export function CinematicIntro({
  onTransitionStart,
  onFinished,
}: CinematicIntroProps) {
  const prefersReducedMotion = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const hasTriggeredExitRef = useRef(false);

  const [isExiting, setIsExiting] = useState(false);
  const [needsUserTap, setNeedsUserTap] = useState(false);

  const stopProgressLoop = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const triggerExit = useCallback(() => {
    if (hasTriggeredExitRef.current) return;
    hasTriggeredExitRef.current = true;
    stopProgressLoop();

    // Fill progress bar cleanly on skip/end
    if (progressBarRef.current) {
      progressBarRef.current.style.transform = 'scaleX(1)';
    }

    setNeedsUserTap(false);
    setIsExiting(true);
    onTransitionStart();

    // Pause video softly after exit starts to free decoder on mobile devices
    const video = videoRef.current;
    if (video) {
      window.setTimeout(() => {
        try {
          video.pause();
        } catch {
          // Ignore pause errors on detached elements
        }
      }, prefersReducedMotion ? 100 : 720);
    }
  }, [onTransitionStart, prefersReducedMotion, stopProgressLoop]);

  const startProgressLoop = useCallback(() => {
    stopProgressLoop();
    const tick = () => {
      const video = videoRef.current;
      if (!video || hasTriggeredExitRef.current) return;

      const rawDuration = video.duration;
      const effectiveDuration =
        Number.isFinite(rawDuration) && rawDuration > 0
          ? Math.min(rawDuration, MAX_INTRO_DURATION_SECONDS)
          : MAX_INTRO_DURATION_SECONDS;

      const ratio = Math.min(1, Math.max(0, video.currentTime / effectiveDuration));
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${ratio})`;
      }
      // Trigger smooth crossfade slightly before 5s mark so the waving flag blends seamlessly
      if (video.currentTime >= effectiveDuration - 0.14) {
        triggerExit();
        return;
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
  }, [stopProgressLoop, triggerExit]);

  const attemptPlay = useCallback(async () => {
    const video = videoRef.current;
    if (!video || hasTriggeredExitRef.current) return;

    // Reinforce muted flags directly on DOM node for iPhone Safari autoplay policy
    video.defaultMuted = true;
    video.muted = true;
    video.playsInline = true;

    try {
      await video.play();
      setNeedsUserTap(false);
      startProgressLoop();
    } catch {
      // Autoplay blocked (e.g. Low Power Mode on iOS Safari) — offer clean tap-to-play or Skip
      if (!hasTriggeredExitRef.current) {
        setNeedsUserTap(true);
      }
    }
  }, [startProgressLoop]);

  useEffect(() => {
    void attemptPlay();
    return () => stopProgressLoop();
  }, [attemptPlay, stopProgressLoop]);

  // Safety fallback: if video fails to load entirely, smoothly reveal the portfolio
  const handleVideoError = useCallback(() => {
    triggerExit();
  }, [triggerExit]);

  const handleVideoPlay = useCallback(() => {
    setNeedsUserTap(false);
    startProgressLoop();
  }, [startProgressLoop]);

  const handleVideoEnded = useCallback(() => {
    triggerExit();
  }, [triggerExit]);

  return (
    <motion.div
      role="region"
      aria-label="परिचय वीडियो"
      className="fixed inset-0 z-50 flex h-dvh w-full items-center justify-center overflow-hidden select-none"
      style={{
        background:
          'radial-gradient(circle at 50% 45%, #3d1b06 0%, #1d0d04 58%, #140902 100%)',
        willChange: 'opacity, transform, filter',
      }}
      initial={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
      animate={
        isExiting
          ? prefersReducedMotion
            ? { opacity: 0 }
            : { opacity: 0, scale: 1.08, filter: 'blur(18px)' }
          : { opacity: 1, scale: 1, filter: 'blur(0px)' }
      }
      transition={{
        duration: prefersReducedMotion ? 0.25 : EXIT_DURATION,
        ease: EXIT_EASE,
      }}
      onAnimationComplete={() => {
        if (isExiting) {
          onFinished();
        }
      }}
    >
      {/* Ambient blurred flag backdrop on ALL screen sizes so tall narrow phones
          and wide desktops never show black bars or clip the flag text */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
      >
        <img
          src="/intro-poster.jpg"
          alt=""
          className="h-full w-full scale-115 object-cover opacity-55 blur-3xl saturate-125"
        />
        <div className="absolute inset-0 bg-[#1a0b03]/32" />
      </div>

      {/* Main vertical full-screen intro video — preserves full flag + text without clipping */}
      <div className="relative flex h-full w-full items-center justify-center md:max-w-[calc(100dvh*9/16)] md:shadow-[0_0_90px_rgba(0,0,0,0.65)]">
        <video
          ref={videoRef}
          src="/intro.mp4"
          poster="/intro-poster.jpg"
          autoPlay
          muted
          playsInline
          preload="auto"
          disablePictureInPicture
          controlsList="nodownload noplaybackrate nofullscreen"
          onPlay={handleVideoPlay}
          onEnded={handleVideoEnded}
          onError={handleVideoError}
          className="h-full w-full object-contain object-center md:object-cover"
        />

        {/* Subtle top & bottom gradient scrims for crisp Skip button & saffron bar contrast */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/45 via-black/15 to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/50 via-black/15 to-transparent"
          aria-hidden="true"
        />
      </div>

      {/* Transparent top-right Skip button with >= 48px accessible hit target */}
      <button
        type="button"
        onClick={triggerExit}
        aria-label="परिचय वीडियो छोड़ें"
        className="safe-skip-pos focus-saffron fixed z-20 inline-flex min-h-[48px] min-w-[48px] cursor-pointer items-center justify-end px-1 active:scale-95 transition-transform duration-150"
      >
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/28 bg-black/28 px-3.5 py-2 font-[var(--font-sans)] text-[13px] font-medium tracking-[0.02em] text-white/95 shadow-[0_6px_18px_rgba(0,0,0,0.22)] backdrop-blur-md">
          <span>Skip</span>
          <span aria-hidden="true" className="text-[14px] leading-none">
            →
          </span>
        </span>
      </button>

      {/* Graceful tap-to-play overlay only shown if browser strictly blocks autoplay */}
      {needsUserTap && !isExiting && (
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.35, ease: EXIT_EASE }}
          className="fixed inset-0 z-10 flex flex-col items-center justify-center bg-black/25 backdrop-blur-[2px]"
        >
          <button
            type="button"
            onClick={() => void attemptPlay()}
            aria-label="परिचय वीडियो चलाएँ"
            className="focus-saffron inline-flex min-h-[64px] cursor-pointer items-center gap-3 rounded-full border border-white/35 bg-black/45 px-7 py-4 text-white shadow-[0_14px_40px_rgba(0,0,0,0.42)] backdrop-blur-md active:scale-95 transition-transform duration-150"
          >
            <PlayIcon className="h-5 w-5 text-[#FF7500]" />
            <span className="font-[var(--font-hindi)] text-[15px] font-medium tracking-wide">
              वीडियो देखें
            </span>
          </button>
        </motion.div>
      )}

      {/* Thin saffron progress bar along bottom edge */}
      <div
        className="safe-bar-bottom pointer-events-none fixed inset-x-0 z-20 h-[3px] w-full bg-white/18"
        aria-hidden="true"
      >
        <div
          ref={progressBarRef}
          className="h-full w-full origin-left"
          style={{
            transform: 'scaleX(0)',
            background:
              'linear-gradient(90deg, #E65C00 0%, #FF7500 62%, #FF9F43 100%)',
            boxShadow: '0 0 10px rgba(255, 117, 0, 0.72)',
            willChange: 'transform',
          }}
        />
      </div>
    </motion.div>
  );
}
