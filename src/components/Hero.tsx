'use client';

import { useEffect, useRef, useState } from 'react';
import type { Content } from '@/content';
import { onFrame, prefersReducedMotion } from '@/lib/motion';
import { Split } from './Split';
import { Portrait } from './Portrait';

const TZ = 'America/Sao_Paulo';

type Props = { hero: Content['hero']; ui: Content['ui'] };

export function Hero({ hero, ui }: Props) {
  const root = useRef<HTMLElement>(null);

  // scroll-out: from 100px to 100px + 55% of the viewport the hero comes apart
  useEffect(() => {
    const el = root.current!;
    const q = <T extends HTMLElement>(s: string) => el.querySelector<T>(s)!;
    const right = q('.js-right');
    const arrow = q('.js-arrow');
    const lead = q('.js-lead');
    const actions = q('.js-actions');
    const masks = [...el.querySelectorAll<HTMLElement>('h1 .split-mask')];
    const reduced = prefersReducedMotion();
    const narrow = matchMedia('(max-width: 1023px)').matches;
    const span = narrow ? 0.32 : 0.55;
    let last = -1;

    return onFrame(() => {
      const p = Math.min(1, Math.max(0, (scrollY - 100) / (innerHeight * span)));
      if (p === last) return;
      last = p;
      actions.style.visibility = p === 1 ? 'hidden' : '';
      if (reduced) {
        lead.style.opacity = String(1 - p);
        return;
      }
      const g = p * p * (3 - 2 * p);
      right.style.translate = `0 ${(scrollY * 0.3).toFixed(1)}px`;
      arrow.style.rotate = `${(g * 55).toFixed(2)}deg`;
      arrow.style.opacity = String(1 - g);
      const fade = String(Math.max(0, 1 - g * 1.6));
      const drop = `0 ${(g * 24).toFixed(1)}px`;
      lead.style.opacity = actions.style.opacity = fade;
      lead.style.translate = actions.style.translate = drop;
      const step = masks.length > 1 ? 0.45 / (masks.length - 1) : 0;
      masks.forEach((m, i) => {
        const a = Math.min(1, Math.max(0, (p - i * step) / 0.55));
        const tilt = (i % 2 ? 1 : -1) * (4 + ((i * 7) % 6));
        m.style.translate = `0 ${(a * a * 140).toFixed(1)}px`;
        m.style.rotate = `${(a * tilt).toFixed(2)}deg`;
        m.style.opacity = String(1 - a * a);
        if (!narrow) m.style.filter = a > 0.01 ? `blur(${(a * 3).toFixed(2)}px)` : '';
      });
    });
  }, []);

  return (
    <section
      ref={root}
      id="topo"
      aria-labelledby="hero-nome"
      data-theme="dark"
      className="gutter relative grid min-h-svh grid-cols-1 content-end gap-12 pt-28 pb-24 lg:grid-cols-12 lg:content-stretch lg:items-center lg:gap-x-6 lg:pb-0"
    >
      <div className="order-first h-[62svh] lg:absolute lg:top-[8.7rem] lg:left-[calc(var(--gutter)+3*var(--index-col))] lg:h-svh lg:w-[calc(5*var(--index-col)-24px)]">
        <Portrait />
      </div>

      <div className="js-right order-1 lg:order-none lg:col-span-4 lg:col-start-9 lg:row-start-1">
        <span aria-hidden="true" className="js-arrow mb-8 hidden text-[36px] leading-none lg:mb-20 lg:inline-block">
          ↘
        </span>
        <Split
          as="h1"
          id="hero-nome"
          load
          delay={250}
          text={`${hero.nameTop}\n${hero.nameBottom}`}
          className="light-display text-step-4 text-fg"
        />
        <p className="js-lead hero-lead hero-lead-in mt-4 max-w-[26rem] text-sm leading-[1.45] text-fg-muted">{hero.lead}</p>
        <div className="js-actions hero-lead-in mt-4 flex items-center gap-6 text-sm">
          <a href="#contato" data-fill className="rounded-full bg-cobalto px-4 py-2 text-white [--fill-bg:var(--fg)]">
            {ui.ctaPrimary}
          </a>
          <a href="#trabalhos" className="inline-flex items-center gap-1.5 text-fg-muted transition-colors hover:text-fg">
            {ui.ctaSecondary} <span aria-hidden="true">↘</span>
          </a>
        </div>
      </div>
    </section>
  );
}

function useNow() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 10_000);
    return () => clearInterval(t);
  }, []);
  return now;
}

/** Rio time, rendered client-side only so the server and browser markup match. */
export function RioClock() {
  const now = useNow();
  return <>{now?.toLocaleTimeString('en-GB', { timeZone: TZ, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }) ?? '--:--'} BRT</>;
}
