'use client';

import React, { useRef } from 'react';

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
}

export function SpotlightCard({ children, className }: SpotlightCardProps) {
  const ref = useRef<HTMLElement | null>(null);
  const frameRef = useRef<number>(0);

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (event.pointerType !== 'mouse' || frameRef.current) return;
    const el = ref.current;
    if (!el) return;

    const clientX = event.clientX;
    const clientY = event.clientY;
    frameRef.current = window.requestAnimationFrame(() => {
      const rect = el.getBoundingClientRect();
      const x = (((clientX - rect.left) / rect.width) * 100).toFixed(1);
      const y = (((clientY - rect.top) / rect.height) * 100).toFixed(1);
      el.style.setProperty('--mx', `${x}%`);
      el.style.setProperty('--my', `${y}%`);
      frameRef.current = 0;
    });
  };

  return (
    <article
      ref={ref}
      className={className ? `card ${className}` : 'card'}
      onPointerMove={handlePointerMove}
    >
      {children}
    </article>
  );
}
