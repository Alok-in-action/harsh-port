import {
  useCallback,
  useState,
  type PointerEvent,
  type ReactNode,
} from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { triggerHaptic } from '../utils/vcard';

interface Ripple {
  id: number;
  x: number;
  y: number;
  size: number;
}

interface CommonProps {
  className?: string;
  children: ReactNode;
  ariaLabel: string;
  title?: string;
  rippleColor?: string;
}

interface TactileLinkProps extends CommonProps {
  href: string;
  external?: boolean;
}

interface TactileButtonProps extends CommonProps {
  onClick: () => void;
}

function useSaffronRipple() {
  const prefersReducedMotion = useReducedMotion();
  const [ripples, setRipples] = useState<Ripple[]>([]);

  const spawnRipple = useCallback(
    (e: PointerEvent<HTMLElement>) => {
      triggerHaptic(10);
      if (prefersReducedMotion) return;

      const rect = e.currentTarget.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height) * 1.4;
      const x = e.clientX > 0 ? e.clientX - rect.left : rect.width / 2;
      const y = e.clientY > 0 ? e.clientY - rect.top : rect.height / 2;
      const id = Date.now() + Math.random();

      setRipples((prev) => [...prev.slice(-2), { id, x, y, size }]);
      window.setTimeout(() => {
        setRipples((prev) => prev.filter((item) => item.id !== id));
      }, 620);
    },
    [prefersReducedMotion],
  );

  return { ripples, spawnRipple, prefersReducedMotion };
}

function RippleLayer({
  ripples,
  color,
}: {
  ripples: Ripple[];
  color: string;
}) {
  return (
    <span
      className="pointer-events-none absolute inset-0 overflow-hidden rounded-full"
      aria-hidden="true"
    >
      {ripples.map((r) => (
        <span
          key={r.id}
          className="saffron-tap-ripple"
          style={{
            left: r.x,
            top: r.y,
            width: r.size,
            height: r.size,
            backgroundColor: color,
          }}
        />
      ))}
    </span>
  );
}

export function TactileLink({
  href,
  external = false,
  className = '',
  children,
  ariaLabel,
  title,
  rippleColor = 'rgba(255, 117, 0, 0.28)',
}: TactileLinkProps) {
  const { ripples, spawnRipple, prefersReducedMotion } = useSaffronRipple();

  return (
    <motion.a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      aria-label={ariaLabel}
      title={title}
      onPointerDown={spawnRipple}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.945 }}
      whileHover={prefersReducedMotion ? undefined : { y: -1.5 }}
      transition={{ type: 'spring', stiffness: 420, damping: 28 }}
      className={className}
    >
      <RippleLayer ripples={ripples} color={rippleColor} />
      {children}
    </motion.a>
  );
}

export function TactileButton({
  onClick,
  className = '',
  children,
  ariaLabel,
  title,
  rippleColor = 'rgba(255, 117, 0, 0.24)',
}: TactileButtonProps) {
  const { ripples, spawnRipple, prefersReducedMotion } = useSaffronRipple();

  return (
    <motion.button
      type="button"
      aria-label={ariaLabel}
      title={title}
      onPointerDown={spawnRipple}
      onClick={onClick}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.95 }}
      whileHover={prefersReducedMotion ? undefined : { y: -1.5 }}
      transition={{ type: 'spring', stiffness: 420, damping: 28 }}
      className={className}
    >
      <RippleLayer ripples={ripples} color={rippleColor} />
      {children}
    </motion.button>
  );
}
