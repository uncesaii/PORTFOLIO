'use client';

import { useEffect, useRef, type ElementType, type ReactNode } from 'react';

type RevealMode = 'text' | 'hero' | 'image';

type RevealProps = {
  children: ReactNode;
  as?: ElementType;
  mode?: RevealMode;
  className?: string;
  delay?: number;
};

export function Reveal({
  children,
  as: Tag = 'span',
  mode = 'text',
  className = '',
  delay = 0,
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const element = ref.current;

    if (!element) {
      return;
    }

    const reveal = () => element.classList.add('is-revealed');

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      reveal();
      return;
    }

    if (mode === 'hero') {
      const timeout = window.setTimeout(reveal, 250 + delay);
      return () => window.clearTimeout(timeout);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            reveal();
            observer.disconnect();
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [delay, mode]);

  if (mode === 'hero') {
    return (
      <Tag ref={ref} className={`gsap-reveal-hero ${className}`.trim()}>
        <span className="reveal-wrap">
          <span className="cover" />
          <span className="reveal-content">{children}</span>
        </span>
      </Tag>
    );
  }

  if (mode === 'image') {
    return (
      <Tag ref={ref} className={`gsap-reveal-img ${className}`.trim()}>
        <span className="reveal-wrap">
          <span className="cover" />
          <div className="reveal-content">{children}</div>
        </span>
      </Tag>
    );
  }

  return (
    <Tag ref={ref} className={`gsap-reveal ${className}`.trim()}>
      {children}
      <span className="cover" />
    </Tag>
  );
}
