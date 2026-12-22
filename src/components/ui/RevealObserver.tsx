'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Revela elementos com [data-reveal] usando IntersectionObserver.
 * O conteúdo permanece 100% visível sem JavaScript — a classe .js-reveal-armed
 * só é adicionada no cliente quando o IntersectionObserver está disponível
 * e o usuário não prefere movimento reduzido.
 */
export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const targets = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));

    if (reduced || !('IntersectionObserver' in window) || targets.length === 0) {
      targets.forEach((el) => el.classList.add('is-in'));
      return;
    }

    document.documentElement.classList.add('js-reveal-armed');

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add('is-in');
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 },
    );

    targets.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96) {
        el.classList.add('is-in');
      } else {
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
