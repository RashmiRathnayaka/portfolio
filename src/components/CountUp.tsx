import { animate, useInView } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

type Props = { to: number; delay?: number; duration?: number; suffix?: string; className?: string };

/** Counts from 0 to `to` the first time it scrolls into view. */
export function CountUp({ to, delay = 0, duration = 1.5, suffix = '', className }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration,
      delay,
      ease: [0.4, 0, 0.2, 1],
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, to, delay, duration]);

  return (
    <span ref={ref} className={className}>
      {value}
      {suffix}
    </span>
  );
}
