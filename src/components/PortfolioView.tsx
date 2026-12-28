import type { CSSProperties } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { AmbientBackdrop } from './AmbientBackdrop';
import { FacebookLogoIcon, InstagramLogoIcon, XLogoIcon } from './SocialIcons';

interface PortfolioViewProps {
  /** Becomes true at t = 0.0s when intro finishes or is skipped */
  revealed: boolean;
  /** When intro was already seen this session, render immediately with a quick gentle settle */
  skipEntranceDelay?: boolean;
}

const PREMIUM_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const SOCIAL_LINKS = [
  {
    id: 'x',
    ariaLabel: 'X (Twitter) पर हर्ष राठौर से जुड़ें',
    title: 'X',
    href: 'https://x.com/harshrathoreujn?s=11',
    pillClass: 'social-pill-x',
    Icon: XLogoIcon,
    iconClass: 'h-[20px] w-[20px]',
    ringColor: 'rgba(255, 117, 0, 0.34)',
    sheenColor: 'rgba(255, 255, 255, 0.24)',
    delay: '0s',
  },
  {
    id: 'instagram',
    ariaLabel: 'Instagram पर हर्ष राठौर से जुड़ें',
    title: 'Instagram',
    href: 'https://www.instagram.com/harshrathoremp?avpt=MWxjcXpzcHBoZmI2NA%3D%3D&utm_source=qr',
    pillClass: 'social-pill-ig',
    Icon: InstagramLogoIcon,
    iconClass: 'h-[23px] w-[23px]',
    ringColor: 'rgba(214, 36, 159, 0.32)',
    sheenColor: 'rgba(253, 89, 73, 0.2)',
    delay: '1.4s',
  },
  {
    id: 'facebook',
    ariaLabel: 'Facebook पर हर्ष राठौर से जुड़ें',
    title: 'Facebook',
    href: 'https://www.facebook.com/share/1AG6xpRRzG/?mibextid=wwXIfr',
    pillClass: 'social-pill-fb',
    Icon: FacebookLogoIcon,
    iconClass: 'h-[23px] w-[23px]',
    ringColor: 'rgba(24, 119, 242, 0.32)',
    sheenColor: 'rgba(24, 119, 242, 0.16)',
    delay: '2.8s',
  },
] as const;

export function PortfolioView({
  revealed,
  skipEntranceDelay = false,
}: PortfolioViewProps) {
  const prefersReducedMotion = useReducedMotion();
  const instant = Boolean(prefersReducedMotion || skipEntranceDelay);

  // Exact requested timeline (relative to intro finish t = 0.0s)
  const t = (seconds: number) => (instant ? 0 : seconds);
  const d = (seconds: number) => (prefersReducedMotion ? 0 : seconds);

  return (
    <main className="relative flex min-h-dvh w-full flex-col items-center justify-between overflow-x-clip bg-[#FFF9F2] text-[#181818]">
      {/* Warm ivory canvas, subtle saffron/green flowing accents & paper grain */}
      <motion.div
        className="fixed inset-0"
        initial={instant ? { opacity: 1 } : { opacity: 0.7 }}
        animate={{ opacity: revealed ? 1 : 0.7 }}
        transition={{
          delay: t(0.2),
          duration: d(0.7),
          ease: PREMIUM_EASE,
        }}
      >
        <AmbientBackdrop />
      </motion.div>

      {/* Single-screen centered digital visiting card */}
      <section
        aria-label="हर्ष राठौर परिचय"
        className="safe-pad-page relative z-10 flex min-h-dvh w-full max-w-[520px] flex-col items-center justify-between md:max-w-[680px]"
      >
        <div className="flex w-full flex-1 flex-col items-center justify-center">
          {/* PORTRAIT STAGE — ~48–52% viewport height, edge-to-edge top bleed on mobile,
              elliptical feather on desktop, subtle breathing saffron glow */}
          <div className="relative flex w-screen max-w-[620px] items-end justify-center sm:w-full">
            {/* Soft breathing saffron radial glow behind portrait */}
            <motion.div
              className="pointer-events-none absolute top-1/2 left-1/2 h-[min(92vw,470px)] w-[min(92vw,470px)] -translate-x-1/2 -translate-y-[50%] rounded-full md:h-[520px] md:w-[520px]"
              initial={instant ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.86 }}
              animate={
                revealed
                  ? { opacity: 1, scale: 1 }
                  : { opacity: 0, scale: 0.86 }
              }
              transition={{
                delay: t(0.25),
                duration: d(1.1),
                ease: PREMIUM_EASE,
              }}
              aria-hidden="true"
            >
              <div className="saffron-aura animate-glow-breathe h-full w-full rounded-full" />
            </motion.div>

            {/* Portrait image blended seamlessly (no card, no circle, no boxy corners) */}
            <motion.div
              className="relative h-[clamp(260px,50dvh,475px)] w-full max-w-[540px] overflow-visible md:h-[clamp(390px,54dvh,550px)] md:w-[580px] md:max-w-[600px]"
              initial={
                instant
                  ? { opacity: 1, y: 0, scale: 1 }
                  : { opacity: 0, y: 28, scale: 1.06 }
              }
              animate={
                revealed
                  ? { opacity: 1, y: 0, scale: 1 }
                  : { opacity: 0, y: 28, scale: 1.06 }
              }
              transition={{
                delay: t(0.4),
                duration: d(0.95),
                ease: PREMIUM_EASE,
              }}
              style={{ willChange: 'transform, opacity' }}
            >
              <picture className="block h-full w-full">
                <source srcSet="/portrait.webp" type="image/webp" />
                <img
                  src="/portrait.png"
                  alt="हर्ष राठौर"
                  width={1080}
                  height={1440}
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                  draggable={false}
                  className="portrait-mask-mobile h-full w-full object-cover object-[50%_18%] select-none"
                />
              </picture>

              {/* Soft ivory veil merging bottom edge seamlessly behind name */}
              <div
                className="portrait-bottom-veil pointer-events-none absolute inset-x-0 -bottom-[2px] h-[44%]"
                aria-hidden="true"
              />
            </motion.div>
          </div>

          {/* TYPOGRAPHY BLOCK — overlaps slightly into the silky bottom fade */}
          <div className="relative z-10 -mt-7 flex w-full flex-col items-center text-center sm:-mt-8">
            {/* 0.7s — Name reveals upward with smooth fade */}
            <motion.h1
              className="hindi-name text-[clamp(2.35rem,10.5vw,3.35rem)] tracking-[-0.015em] text-[#181818] md:text-[3.75rem]"
              initial={instant ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{
                delay: t(0.7),
                duration: d(0.72),
                ease: PREMIUM_EASE,
              }}
            >
              हर्ष राठौर
            </motion.h1>

            {/* 1.0s — Decorative saffron underline expands from center */}
            <motion.div
              className="mt-2 flex items-center justify-center sm:mt-2.5 md:mt-3"
              initial={instant ? { opacity: 1, scaleX: 1 } : { opacity: 0, scaleX: 0 }}
              animate={
                revealed
                  ? { opacity: 1, scaleX: 1 }
                  : { opacity: 0, scaleX: 0 }
              }
              transition={{
                delay: t(1.0),
                duration: d(0.65),
                ease: PREMIUM_EASE,
              }}
              style={{ transformOrigin: 'center center' }}
              aria-hidden="true"
            >
              <span
                className="h-[2.5px] w-[112px] rounded-full sm:w-[128px] md:w-[144px]"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(255,117,0,0) 0%, #FF7500 22%, #E65C00 50%, #FF7500 78%, rgba(19,136,8,0) 100%)',
                }}
              />
            </motion.div>

            {/* 1.2s — Designation and location fade into view */}
            <motion.div
              className="hindi-meta mt-3 flex flex-col items-center gap-0.5 sm:mt-3.5 sm:gap-1 md:mt-4"
              initial={instant ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{
                delay: t(1.2),
                duration: d(0.68),
                ease: PREMIUM_EASE,
              }}
            >
              <p className="text-[clamp(1.02rem,4.4vw,1.18rem)] font-semibold text-[#2A2522] md:text-[1.28rem]">
                भारतीय जनता पार्टी, युवा मोर्चा
              </p>
              <p className="flex items-center gap-2 text-[clamp(0.95rem,4vw,1.06rem)] font-medium text-[#B84700] md:text-[1.12rem]">
                <span
                  className="inline-block h-[4px] w-[4px] rounded-full bg-[#138808]"
                  aria-hidden="true"
                />
                <span>उज्जैन महानगर</span>
                <span
                  className="inline-block h-[4px] w-[4px] rounded-full bg-[#138808]"
                  aria-hidden="true"
                />
              </p>
            </motion.div>

            {/* 1.5s — Social section heading & pill buttons with subtle spring */}
            <motion.div
              className="mt-5 flex w-full flex-col items-center gap-3 sm:mt-7 sm:gap-3.5 md:mt-8"
              initial={instant ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 16, scale: 0.96 }}
              animate={
                revealed
                  ? { opacity: 1, y: 0, scale: 1 }
                  : { opacity: 0, y: 16, scale: 0.96 }
              }
              transition={
                instant
                  ? { duration: 0 }
                  : {
                      delay: 1.5,
                      type: 'spring',
                      stiffness: 260,
                      damping: 24,
                      mass: 0.85,
                    }
              }
            >
              <h2 className="hindi-meta text-[0.95rem] font-medium tracking-[0.02em] text-[#5C534B] md:text-[1rem]">
                जुड़ें मेरे साथ
              </h2>

              <div className="relative flex w-full max-w-[288px] flex-row items-center justify-center gap-3 sm:max-w-[330px] sm:gap-3.5">
                {/* Soft breathing saffron ambient glow behind the button row */}
                <div
                  className="animate-social-aura pointer-events-none absolute top-1/2 left-1/2 h-[110px] w-[112%] rounded-full blur-2xl"
                  style={{
                    background:
                      'radial-gradient(ellipse at center, rgba(255, 117, 0, 0.16) 0%, rgba(214, 36, 159, 0.08) 42%, rgba(24, 119, 242, 0.07) 68%, rgba(255, 249, 242, 0) 85%)',
                  }}
                  aria-hidden="true"
                />

                {SOCIAL_LINKS.map((item) => {
                  const Icon = item.Icon;
                  const ringStyle = {
                    border: `1.5px solid ${item.ringColor}`,
                    '--ring-delay': item.delay,
                  } as CSSProperties;
                  const sheenStyle = {
                    '--sheen-color': item.sheenColor,
                    '--sheen-delay': item.delay,
                  } as CSSProperties;

                  return (
                    <div key={item.id} className="relative flex flex-1">
                      {/* Soft expanding halo ring around each pill */}
                      <span
                        className="pill-halo-ring"
                        style={ringStyle}
                        aria-hidden="true"
                      />

                      <motion.a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={item.ariaLabel}
                        title={item.title}
                        whileTap={prefersReducedMotion ? undefined : { scale: 0.945 }}
                        whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                        transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                        className={`social-pill focus-saffron ${item.pillClass} relative z-10 inline-flex w-full cursor-pointer items-center justify-center rounded-full px-4 py-3 transition-colors duration-200`}
                      >
                        {/* Subtle periodic diagonal glass sheen */}
                        <span
                          className="pill-sheen"
                          style={sheenStyle}
                          aria-hidden="true"
                        />
                        <Icon className={`${item.iconClass} relative z-10 shrink-0`} />
                      </motion.a>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>

        {/* 1.8s — Footer fades in */}
        <motion.footer
          className="hindi-meta w-full pt-3 pb-0.5 text-center sm:pt-5 sm:pb-1"
          initial={instant ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: revealed ? 1 : 0 }}
          transition={{
            delay: t(1.8),
            duration: d(0.65),
            ease: PREMIUM_EASE,
          }}
        >
          <p className="text-[12.5px] font-medium tracking-[0.01em] text-[#5C534B]">
            © 2026 हर्ष राठौर
          </p>
        </motion.footer>
      </section>
    </main>
  );
}
