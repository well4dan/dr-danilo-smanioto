'use client';

import React, { useRef, useState } from 'react';
import { ALERT_SIGNS } from '@/data/signs';
import { Icon } from '@/components/ui/Icon';

export function SignsSection() {
  const listRef = useRef<HTMLOListElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = () => {
    const el = listRef.current;
    if (!el) return;
    const firstCard = el.querySelector<HTMLElement>('.signs__card');
    if (!firstCard) return;
    const step = firstCard.offsetWidth + 16;
    const idx = Math.round(el.scrollLeft / step);
    const bounded = Math.max(0, Math.min(ALERT_SIGNS.length - 1, idx));
    if (bounded !== activeIndex) setActiveIndex(bounded);
  };

  const scrollToIndex = (index: number) => {
    const el = listRef.current;
    if (!el) return;
    const target = Math.max(0, Math.min(ALERT_SIGNS.length - 1, index));
    const cards = el.querySelectorAll<HTMLElement>('.signs__card');
    const card = cards[target];
    if (card) {
      el.scrollTo({ left: card.offsetLeft - el.offsetLeft, behavior: 'smooth' });
      setActiveIndex(target);
    }
  };

  return (
    <section className="section signs" id="sinais" aria-labelledby="sinais-title">
      <div className="container signs__grid">
        <div className="signs__intro">
          <div className="section-head" data-reveal="fade-up">
            <h2 id="sinais-title">Sinais que pedem uma avaliação neurológica</h2>
            <p>
              Alguns sintomas surgem de repente e mudam de hora em hora. Se você reconhecer o seu pet
              aqui, vale não esperar passar.
            </p>
          </div>

          <div className="signs__controls" aria-label="Navegar pelos sinais de alerta">
            <span className="signs__counter" aria-live="polite">
              {activeIndex + 1} / {ALERT_SIGNS.length}
            </span>
            <div className="signs__btns">
              <button
                type="button"
                className="signs__navBtn"
                onClick={() => scrollToIndex(activeIndex - 1)}
                disabled={activeIndex === 0}
                aria-label="Sinal anterior"
              >
                <Icon name="arrow-right" className="icon--flip" />
              </button>
              <button
                type="button"
                className="signs__navBtn"
                onClick={() => scrollToIndex(activeIndex + 1)}
                disabled={activeIndex === ALERT_SIGNS.length - 1}
                aria-label="Próximo sinal"
              >
                <Icon name="arrow-right" />
              </button>
            </div>
          </div>
        </div>

        <ol ref={listRef} className="signs__stack" onScroll={handleScroll}>
          {ALERT_SIGNS.map((sign, index) => {
            const isLast = index === ALERT_SIGNS.length - 1;
            return (
              <li
                key={sign.id}
                className={isLast ? 'signs__card signs__card--last' : 'signs__card'}
              >
                <picture className="signs__media">
                  <source
                    srcSet={`${sign.imageBase}-600.avif 600w, ${sign.imageBase}.avif 1200w`}
                    sizes="(min-width: 64rem) 42rem, (min-width: 36rem) 22rem, 84vw"
                    type="image/avif"
                  />
                  <source
                    srcSet={`${sign.imageBase}-600.webp 600w, ${sign.imageBase}.webp 1200w`}
                    sizes="(min-width: 64rem) 42rem, (min-width: 36rem) 22rem, 84vw"
                    type="image/webp"
                  />
                  <img
                    className="signs__image"
                    src={`${sign.imageBase}.jpg`}
                    width={1200}
                    height={900}
                    loading="lazy"
                    decoding="async"
                    alt={sign.alt}
                  />
                </picture>
                <div className="signs__body">
                  <Icon name={sign.icon} className="signs__icon" />
                  <h3>{sign.title}</h3>
                  <p>{sign.description}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
