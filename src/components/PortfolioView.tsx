import { useCallback, useState, type CSSProperties } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { AmbientBackdrop } from './AmbientBackdrop';
import {
  CheckIcon,
  EmailIcon,
  FacebookLogoIcon,
  InstagramLogoIcon,
  PhoneIcon,
  ShareIcon,
  UserPlusIcon,
  WhatsAppIcon,
  XLogoIcon,
} from './SocialIcons';
import { TactileButton, TactileLink } from './TactileButton';
import {
  PROFILE_CONTACT,
  downloadVCard,
  shareProfile,
} from '../utils/vcard';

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
    href: PROFILE_CONTACT.socials.x,
    pillClass: 'social-pill-x',
    Icon: XLogoIcon,
    iconClass: 'h-[19px] w-[19px]',
    ringColor: 'rgba(255, 117, 0, 0.34)',
    sheenColor: 'rgba(255, 255, 255, 0.24)',
    rippleColor: 'rgba(255, 145, 48, 0.36)',
    delay: '0s',
  },
  {
    id: 'instagram',
    ariaLabel: 'Instagram पर हर्ष राठौर से जुड़ें',
    title: 'Instagram',
    href: PROFILE_CONTACT.socials.instagram,
    pillClass: 'social-pill-ig',
    Icon: InstagramLogoIcon,
    iconClass: 'h-[22px] w-[22px]',
    ringColor: 'rgba(214, 36, 159, 0.32)',
    sheenColor: 'rgba(253, 89, 73, 0.2)',
    rippleColor: 'rgba(255, 117, 0, 0.24)',
    delay: '1.4s',
  },
  {
    id: 'facebook',
    ariaLabel: 'Facebook पर हर्ष राठौर से जुड़ें',
    title: 'Facebook',
    href: PROFILE_CONTACT.socials.facebook,
    pillClass: 'social-pill-fb',
    Icon: FacebookLogoIcon,
    iconClass: 'h-[22px] w-[22px]',
    ringColor: 'rgba(24, 119, 242, 0.32)',
    sheenColor: 'rgba(24, 119, 242, 0.16)',
    rippleColor: 'rgba(255, 117, 0, 0.24)',
    delay: '2.8s',
  },
] as const;

const CONTACT_LINKS = [
  {
    id: 'call',
    ariaLabel: `कॉल करें: ${PROFILE_CONTACT.phoneDisplay}`,
    title: `कॉल: ${PROFILE_CONTACT.phoneDisplay}`,
    href: `tel:${PROFILE_CONTACT.phoneE164}`,
    external: false,
    pillClass: 'contact-pill-call',
    Icon: PhoneIcon,
    iconClass: 'h-[19px] w-[19px]',
    sheenColor: 'rgba(255, 117, 0, 0.18)',
    rippleColor: 'rgba(255, 117, 0, 0.28)',
    delay: '0.7s',
  },
  {
    id: 'whatsapp',
    ariaLabel: `WhatsApp पर संदेश भेजें: ${PROFILE_CONTACT.phoneDisplay}`,
    title: `WhatsApp: ${PROFILE_CONTACT.phoneDisplay}`,
    href: PROFILE_CONTACT.whatsappUrl,
    external: true,
    pillClass: 'contact-pill-wa',
    Icon: WhatsAppIcon,
    iconClass: 'h-[22px] w-[22px]',
    sheenColor: 'rgba(37, 211, 102, 0.18)',
    rippleColor: 'rgba(255, 117, 0, 0.24)',
    delay: '2.1s',
  },
  {
    id: 'email',
    ariaLabel: `ईमेल भेजें: ${PROFILE_CONTACT.email}`,
    title: PROFILE_CONTACT.email,
    href: `mailto:${PROFILE_CONTACT.email}`,
    external: false,
    pillClass: 'contact-pill-mail',
    Icon: EmailIcon,
    iconClass: 'h-[19px] w-[19px]',
    sheenColor: 'rgba(255, 117, 0, 0.14)',
    rippleColor: 'rgba(255, 117, 0, 0.24)',
    delay: '3.5s',
  },
] as const;

export function PortfolioView({
  revealed,
  skipEntranceDelay = false,
}: PortfolioViewProps) {
  const prefersReducedMotion = useReducedMotion();
  const instant = Boolean(prefersReducedMotion || skipEntranceDelay);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [savedFeedback, setSavedFeedback] = useState(false);

  const showToast = useCallback((message: string) => {
    setToastMsg(message);
    window.setTimeout(() => {
      setToastMsg((curr) => (curr === message ? null : curr));
    }, 2400);
  }, []);

  const handleSaveContact = useCallback(() => {
    downloadVCard();
    setSavedFeedback(true);
    showToast('संपर्क फ़ाइल (.vcf) डाउनलोड हुई');
    window.setTimeout(() => setSavedFeedback(false), 2200);
  }, [showToast]);

  const handleShare = useCallback(async () => {
    const result = await shareProfile();
    if (result === 'copied') {
      showToast('प्रोफ़ाइल लिंक कॉपी हो गया');
    } else if (result === 'failed') {
      showToast('लिंक साझा नहीं हो सका');
    }
  }, [showToast]);

  // Exact requested timeline (relative to intro finish t = 0.0s)
  const t = (seconds: number) => (instant ? 0 : seconds);
  const d = (seconds: number) => (prefersReducedMotion ? 0 : seconds);

  return (
    <main className="relative flex min-h-dvh w-full flex-col items-center justify-between overflow-x-clip bg-[#FFF9F2] text-[#181818]">
      {/* Warm ivory canvas, subtle drifting saffron/green accents, Ujjain skyline & paper grain */}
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
          {/* PORTRAIT STAGE — edge-to-edge top bleed on mobile, atmospheric fade on desktop */}
          <div className="relative flex w-screen max-w-[620px] items-end justify-center sm:w-full">
            {/* Soft breathing saffron radial glow behind portrait */}
            <motion.div
              className="pointer-events-none absolute top-1/2 left-1/2 h-[min(88vw,440px)] w-[min(88vw,440px)] -translate-x-1/2 -translate-y-[50%] rounded-full md:h-[490px] md:w-[490px]"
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
              className="relative h-[clamp(192px,37dvh,405px)] w-full max-w-[500px] overflow-visible sm:h-[clamp(285px,44dvh,420px)] md:h-[clamp(340px,46dvh,455px)] md:w-[500px]"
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
          <div className="relative z-10 -mt-3 flex w-full flex-col items-center text-center sm:-mt-7">
            {/* 0.7s — Name reveals upward with smooth fade */}
            <motion.h1
              className="hindi-name text-[clamp(2.2rem,9.8vw,3.15rem)] tracking-[-0.015em] text-[#181818] md:text-[3.45rem]"
              initial={instant ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{
                delay: t(0.7),
                duration: d(0.72),
                ease: PREMIUM_EASE,
              }}
            >
              {PROFILE_CONTACT.fullNameHindi}
            </motion.h1>

            {/* 1.0s — Decorative saffron underline expands from center */}
            <motion.div
              className="mt-1.5 flex items-center justify-center sm:mt-2 md:mt-2.5"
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
                className="h-[2.5px] w-[108px] rounded-full sm:w-[126px] md:w-[140px]"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(255,117,0,0) 0%, #FF7500 22%, #E65C00 50%, #FF7500 78%, rgba(19,136,8,0) 100%)',
                }}
              />
            </motion.div>

            {/* 1.2s — Designation and location fade into view */}
            <motion.div
              className="hindi-meta mt-2.5 flex flex-col items-center gap-0.5 sm:mt-3 md:mt-3.5"
              initial={instant ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{
                delay: t(1.2),
                duration: d(0.68),
                ease: PREMIUM_EASE,
              }}
            >
              <p className="text-[clamp(0.98rem,4.2vw,1.15rem)] font-semibold text-[#2A2522] md:text-[1.22rem]">
                {PROFILE_CONTACT.organization}
              </p>
              <p className="flex items-center gap-2 text-[clamp(0.92rem,3.9vw,1.04rem)] font-medium text-[#B84700] md:text-[1.08rem]">
                <span
                  className="inline-block h-[4px] w-[4px] rounded-full bg-[#138808]"
                  aria-hidden="true"
                />
                <span>{PROFILE_CONTACT.location}</span>
                <span
                  className="inline-block h-[4px] w-[4px] rounded-full bg-[#138808]"
                  aria-hidden="true"
                />
              </p>
            </motion.div>

            {/* 1.5s — Social & direct contact pills with subtle live aura & tactile ripples */}
            <motion.div
              className="mt-3 flex w-full flex-col items-center gap-2 sm:mt-5 sm:gap-3 md:mt-6"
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
              <h2 className="hindi-meta text-[0.9rem] font-medium tracking-[0.02em] text-[#5C534B] sm:text-[0.94rem]">
                जुड़ें मेरे साथ
              </h2>

              {/* Primary Social Row: X · Instagram · Facebook */}
              <div className="relative flex w-full max-w-[288px] flex-row items-center justify-center gap-3 sm:max-w-[330px] sm:gap-3.5">
                {/* Soft breathing ambient glow behind button cluster */}
                <div
                  className="animate-social-aura pointer-events-none absolute top-1/2 left-1/2 h-[140px] w-[114%] rounded-full blur-2xl"
                  style={{
                    background:
                      'radial-gradient(ellipse at center, rgba(255, 117, 0, 0.14) 0%, rgba(214, 36, 159, 0.07) 45%, rgba(24, 119, 242, 0.06) 70%, rgba(255, 249, 242, 0) 86%)',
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
                      <span
                        className="pill-halo-ring"
                        style={ringStyle}
                        aria-hidden="true"
                      />
                      <TactileLink
                        href={item.href}
                        external
                        ariaLabel={item.ariaLabel}
                        title={item.title}
                        rippleColor={item.rippleColor}
                        className={`social-pill focus-saffron ${item.pillClass} relative z-10 inline-flex w-full cursor-pointer items-center justify-center rounded-full px-3 py-2.5 transition-colors duration-200`}
                      >
                        <span
                          className="pill-sheen"
                          style={sheenStyle}
                          aria-hidden="true"
                        />
                        <Icon className={`${item.iconClass} relative z-10 shrink-0`} />
                      </TactileLink>
                    </div>
                  );
                })}
              </div>

              {/* Direct Contact Row: Call · WhatsApp · Email */}
              <div className="relative flex w-full max-w-[288px] flex-row items-center justify-center gap-3 sm:max-w-[330px] sm:gap-3.5">
                {CONTACT_LINKS.map((item) => {
                  const Icon = item.Icon;
                  const sheenStyle = {
                    '--sheen-color': item.sheenColor,
                    '--sheen-delay': item.delay,
                  } as CSSProperties;

                  return (
                    <div key={item.id} className="relative flex flex-1">
                      <TactileLink
                        href={item.href}
                        external={item.external}
                        ariaLabel={item.ariaLabel}
                        title={item.title}
                        rippleColor={item.rippleColor}
                        className={`social-pill focus-saffron ${item.pillClass} relative z-10 inline-flex w-full cursor-pointer items-center justify-center rounded-full px-3 py-2.5 transition-colors duration-200`}
                      >
                        <span
                          className="pill-sheen"
                          style={sheenStyle}
                          aria-hidden="true"
                        />
                        <Icon className={`${item.iconClass} relative z-10 shrink-0`} />
                      </TactileLink>
                    </div>
                  );
                })}
              </div>

              {/* Subtle Utility Actions: Save Contact (.vcf) & One-Tap Share */}
              <div className="mt-1 flex w-full max-w-[288px] flex-row items-center justify-center gap-2.5 sm:max-w-[330px] sm:gap-3">
                <TactileButton
                  onClick={handleSaveContact}
                  ariaLabel="संपर्क सहेजें (vCard डाउनलोड करें)"
                  title="Save Contact (.vcf)"
                  className="action-chip focus-saffron relative inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full px-3.5 py-2 text-[13px] font-medium transition-colors duration-200 sm:text-[13.5px]"
                >
                  {savedFeedback ? (
                    <CheckIcon className="relative z-10 h-[15px] w-[15px] shrink-0 text-[#138808]" />
                  ) : (
                    <UserPlusIcon className="relative z-10 h-[15px] w-[15px] shrink-0 text-[#C74F00]" />
                  )}
                  <span className="relative z-10 leading-none whitespace-nowrap">
                    {savedFeedback ? 'सहेजा गया' : 'Save Contact'}
                  </span>
                </TactileButton>

                <TactileButton
                  onClick={() => void handleShare()}
                  ariaLabel="प्रोफ़ाइल साझा करें"
                  title="Share Profile"
                  className="action-chip focus-saffron relative inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full px-3.5 py-2 text-[13px] font-medium transition-colors duration-200 sm:text-[13.5px]"
                >
                  <ShareIcon className="relative z-10 h-[15px] w-[15px] shrink-0 text-[#C74F00]" />
                  <span className="relative z-10 leading-none whitespace-nowrap">
                    Share
                  </span>
                </TactileButton>
              </div>
            </motion.div>
          </div>
        </div>

        {/* 1.8s — Footer fades in */}
        <motion.footer
          className="hindi-meta w-full pt-2.5 pb-0.5 text-center sm:pt-4 sm:pb-1"
          initial={instant ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: revealed ? 1 : 0 }}
          transition={{
            delay: t(1.8),
            duration: d(0.65),
            ease: PREMIUM_EASE,
          }}
        >
          <p className="text-[12px] font-medium tracking-[0.01em] text-[#5C534B] sm:text-[12.5px]">
            © 2026 {PROFILE_CONTACT.fullNameHindi}
          </p>
        </motion.footer>
      </section>

      {/* Subtle floating saffron toast notification */}
      <AnimatePresence>
        {toastMsg && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.24, ease: PREMIUM_EASE }}
            className="safe-bar-bottom pointer-events-none fixed left-1/2 z-40 mb-5 -translate-x-1/2 rounded-full border border-[#E65C00]/25 bg-[#181818]/92 px-4 py-2.5 text-[13px] font-medium whitespace-nowrap text-[#FFF9F2] shadow-[0_12px_30px_rgba(24,24,24,0.28)] backdrop-blur-md"
          >
            {toastMsg}
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
