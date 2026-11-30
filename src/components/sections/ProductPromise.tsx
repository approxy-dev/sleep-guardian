'use client';

import { useEffect, useRef } from 'react';

const promise = ['Set the rule while you are clear.', 'Let your PC hold it through the night.'];

export function ProductPromise() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    if (!('IntersectionObserver' in window)) {
      section.dataset.promiseState = 'visible';
      return;
    }

    section.dataset.promiseState = 'waiting';
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          section.dataset.promiseState = 'visible';
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="The SleepGuardian promise"
      className="py-24 sm:py-32"
      data-product-promise
    >
      <div className="sg-shell">
        <p className="mb-6 text-xs font-semibold uppercase tracking-[0.16em] text-sg-accent">
          A decision you do not have to remake at midnight
        </p>
        <h2 className="max-w-4xl text-4xl font-semibold leading-tight tracking-tight text-sg-platinum sm:text-5xl lg:text-6xl">
          {promise.map((line) => (
            <span key={line} className="block">
              {line.split(' ').map((word, index) => (
                <span
                  key={`${line}-${word}-${index}`}
                  className="sg-promise-word inline-block"
                  style={{ transitionDelay: `${index * 55}ms` }}
                >
                  {word}{' '}
                </span>
              ))}
            </span>
          ))}
        </h2>
      </div>
    </section>
  );
}
