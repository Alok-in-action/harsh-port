import type { CSSProperties } from 'react';

const MOTES: Array<{
  left: string;
  top: string;
  size: string;
  color: string;
  peak: string;
  dur: string;
  delay: string;
  drift: string;
}> = [
  { left: '12%', top: '34%', size: '4px', color: '#FF7500', peak: '0.32', dur: '11.5s', delay: '0s', drift: '14px' },
  { left: '84%', top: '28%', size: '3.5px', color: '#E65C00', peak: '0.28', dur: '13s', delay: '1.8s', drift: '-16px' },
  { left: '24%', top: '62%', size: '3px', color: '#FF9A3C', peak: '0.34', dur: '10.5s', delay: '3.2s', drift: '18px' },
  { left: '76%', top: '68%', size: '4px', color: '#138808', peak: '0.22', dur: '14s', delay: '0.9s', drift: '-12px' },
  { left: '8%', top: '78%', size: '3.5px', color: '#FF7500', peak: '0.26', dur: '12.2s', delay: '4.5s', drift: '12px' },
  { left: '91%', top: '56%', size: '3px', color: '#FF8E2B', peak: '0.3', dur: '11.8s', delay: '2.6s', drift: '-18px' },
  { left: '34%', top: '86%', size: '3px', color: '#138808', peak: '0.2', dur: '13.5s', delay: '5.4s', drift: '10px' },
  { left: '66%', top: '84%', size: '3.5px', color: '#FF7500', peak: '0.28', dur: '12.6s', delay: '6.1s', drift: '-14px' },
  { left: '18%', top: '18%', size: '2.5px', color: '#E65C00', peak: '0.25', dur: '10.8s', delay: '7.0s', drift: '15px' },
  { left: '80%', top: '88%', size: '3px', color: '#FF9A3C', peak: '0.3', dur: '11.2s', delay: '3.9s', drift: '-10px' },
];

export function AmbientBackdrop() {
  return (
    <div
      className="pointer-events-none fixed inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Warm ivory base with ultra-soft tonal gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 90% 60% at 50% 18%, rgba(255, 117, 0, 0.085) 0%, rgba(255, 249, 242, 0) 68%), radial-gradient(ellipse 80% 45% at 50% 100%, rgba(19, 136, 8, 0.055) 0%, rgba(255, 249, 242, 0) 70%), linear-gradient(180deg, #fffaf4 0%, #fff9f2 52%, #fcf3e8 100%)',
        }}
      />

      {/* Slowly drifting ambient warm orbs */}
      <div
        className="animate-orb-a absolute -top-24 -left-24 h-[340px] w-[340px] rounded-full blur-3xl md:h-[480px] md:w-[480px]"
        style={{
          background:
            'radial-gradient(circle, rgba(255, 117, 0, 0.14) 0%, rgba(255, 154, 60, 0.05) 45%, rgba(255, 249, 242, 0) 75%)',
        }}
      />
      <div
        className="animate-orb-b absolute -right-24 -bottom-24 h-[320px] w-[320px] rounded-full blur-3xl md:h-[460px] md:w-[460px]"
        style={{
          background:
            'radial-gradient(circle, rgba(19, 136, 8, 0.11) 0%, rgba(255, 117, 0, 0.04) 48%, rgba(255, 249, 242, 0) 76%)',
        }}
      />

      {/* Flowing delicate saffron silk arc — top/left with subtle light pulse */}
      <svg
        className="animate-ribbon-saffron absolute -top-12 -left-[18%] h-[58dvh] w-[136%] max-w-[1100px] md:left-1/2 md:-translate-x-1/2"
        viewBox="0 0 900 500"
        fill="none"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="saffronRibbon" x1="0%" y1="0%" x2="100%" y2="25%">
            <stop offset="0%" stopColor="#FF7500" stopOpacity="0" />
            <stop offset="45%" stopColor="#FF7500" stopOpacity="0.18" />
            <stop offset="78%" stopColor="#E65C00" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#E65C00" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="saffronShimmer" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FF7500" stopOpacity="0" />
            <stop offset="50%" stopColor="#FF7500" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#FFA94D" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M-60 220 C 160 80, 380 340, 620 140 C 760 25, 860 110, 960 60"
          stroke="url(#saffronRibbon)"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M-60 220 C 160 80, 380 340, 620 140 C 760 25, 860 110, 960 60"
          stroke="url(#saffronShimmer)"
          strokeWidth="2.1"
          strokeLinecap="round"
          className="animate-ribbon-flow-saffron"
        />
        <path
          d="M-40 285 C 210 155, 420 390, 670 190 C 800 90, 880 150, 960 115"
          stroke="url(#saffronRibbon)"
          strokeWidth="0.9"
          strokeLinecap="round"
          opacity="0.7"
        />
      </svg>

      {/* Flowing delicate Indian green silk arc — bottom with subtle light pulse */}
      <svg
        className="animate-ribbon-green absolute -right-[14%] -bottom-8 h-[40dvh] w-[132%] max-w-[1100px] md:right-auto md:left-1/2 md:-translate-x-1/2"
        viewBox="0 0 900 360"
        fill="none"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="greenRibbon" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#138808" stopOpacity="0" />
            <stop offset="48%" stopColor="#138808" stopOpacity="0.16" />
            <stop offset="82%" stopColor="#138808" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#138808" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="greenShimmer" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#138808" stopOpacity="0" />
            <stop offset="50%" stopColor="#138808" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#43A047" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M-40 270 C 200 330, 410 120, 690 250 C 810 305, 890 245, 960 210"
          stroke="url(#greenRibbon)"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M-40 270 C 200 330, 410 120, 690 250 C 810 305, 890 245, 960 210"
          stroke="url(#greenShimmer)"
          strokeWidth="2"
          strokeLinecap="round"
          className="animate-ribbon-flow-green"
        />
        <path
          d="M-40 310 C 230 350, 460 175, 720 285 C 830 330, 900 280, 960 255"
          stroke="url(#greenRibbon)"
          strokeWidth="0.85"
          strokeLinecap="round"
          opacity="0.65"
        />
      </svg>

      {/* Whisper-faint rising sunlit saffron & green motes */}
      {MOTES.map((m, idx) => {
        const style = {
          left: m.left,
          top: m.top,
          width: m.size,
          height: m.size,
          backgroundColor: m.color,
          boxShadow: `0 0 8px ${m.color}`,
          '--mote-peak': m.peak,
          '--mote-dur': m.dur,
          '--mote-delay': m.delay,
          '--mote-drift': m.drift,
        } as CSSProperties;
        return (
          <span
            key={idx}
            className="animate-mote absolute rounded-full opacity-0"
            style={style}
          />
        );
      })}

      {/* Subtle warm top tricolor hairline glow */}
      <div
        className="absolute inset-x-0 top-0 h-[2px]"
        style={{
          background:
            'linear-gradient(90deg, rgba(255,117,0,0) 0%, rgba(255,117,0,0.45) 35%, rgba(230,92,0,0.5) 50%, rgba(19,136,8,0.32) 68%, rgba(19,136,8,0) 100%)',
        }}
      />

      {/* Tactile cotton-paper grain texture */}
      <div className="paper-grain absolute inset-0 opacity-[0.042] mix-blend-multiply" />
    </div>
  );
}
