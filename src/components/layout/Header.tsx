'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SITE_CONFIG, whatsappUrl } from '@/lib/site-config';
import { Icon } from '@/components/ui/Icon';

const NAV_ITEMS = [
  { href: '/#sinais', label: 'Sinais' },
  { href: '/#atendimento', label: 'Atendimento' },
  { href: '/areas-de-atuacao', label: 'Áreas' },
  { href: '/#sobre', label: 'Sobre' },
  { href: '/blog', label: 'Blog' },
  { href: '/encaminhamento', label: 'Parceiros' },
  { href: '/#contato', label: 'Contato' },
] as const;

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const burgerRef = useRef<HTMLButtonElement | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const lastYRef = useRef(0);

  useEffect(() => {
    let ticking = false;

    const update = () => {
      ticking = false;
      const y = window.scrollY;
      setScrolled(y > 32);
      if (!menuOpen && y > 120) {
        setHidden(y > lastYRef.current + 6);
      } else if (y <= 120 || menuOpen) {
        setHidden(false);
      }
      lastYRef.current = y;
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [menuOpen]);

  useEffect(() => {
    const mainEl = document.getElementById('main');
    const footerEl = document.querySelector('footer');

    if (menuOpen) {
      document.body.style.overflow = 'hidden';
      mainEl?.setAttribute('inert', '');
      footerEl?.setAttribute('inert', '');
      const firstLink = menuRef.current?.querySelector<HTMLElement>('a');
      firstLink?.focus({ preventScroll: true });
    } else {
      document.body.style.overflow = '';
      mainEl?.removeAttribute('inert');
      footerEl?.removeAttribute('inert');
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (!menuOpen) return;

      if (event.key === 'Escape') {
        event.preventDefault();
        setMenuOpen(false);
        burgerRef.current?.focus();
        return;
      }

      if (event.key === 'Tab') {
        const focusable = [
          burgerRef.current,
          ...Array.from(menuRef.current?.querySelectorAll<HTMLElement>('a, button') ?? []),
        ].filter((el): el is HTMLElement => Boolean(el && !el.hasAttribute('disabled')));

        if (focusable.length === 0) return;
        const first = focusable[0]!;
        const last = focusable[focusable.length - 1]!;
        const active = document.activeElement;

        if (event.shiftKey && active === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && active === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
      mainEl?.removeAttribute('inert');
      footerEl?.removeAttribute('inert');
    };
  }, [menuOpen]);

  const isCurrent = (href: string) => {
    if (href.startsWith('/#')) return false;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const waHref = whatsappUrl();

  return (
    <>
      <header
        className="header"
        data-scrolled={String(scrolled)}
        data-hidden={String(hidden && !menuOpen)}
        data-menu-open={String(menuOpen)}
      >
        <div className="header__inner">
          <Link
            className="brand"
            href="/"
            aria-label={`${SITE_CONFIG.brandName}, página inicial`}
            onClick={() => setMenuOpen(false)}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="brand__mark" src="/favicon.svg" width={34} height={34} alt="" aria-hidden="true" />
            <span>
              <span className="brand__name">
                Dr. Danilo<span className="brand__surname"> Smanioto</span>
              </span>
              <span className="brand__role">{SITE_CONFIG.roleShort}</span>
            </span>
          </Link>

          <nav className="nav" aria-label="Navegação principal">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                className="nav__link"
                href={item.href}
                aria-current={isCurrent(item.href) ? 'page' : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="header__actions">
            <a
              className="button button--primary header__cta"
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Falar no WhatsApp"
            >
              WhatsApp
              <span className="button__icon" aria-hidden="true">
                <Icon name="whatsapp-logo" />
              </span>
            </a>

            <button
              ref={burgerRef}
              className="burger"
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <span className="visually-hidden">{menuOpen ? 'Fechar menu' : 'Abrir menu'}</span>
              <span className="burger__box" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
            </button>
          </div>
        </div>
      </header>

      <div
        ref={menuRef}
        className="menu"
        id="mobile-menu"
        data-open={String(menuOpen)}
        aria-hidden={!menuOpen}
      >
        <nav aria-label="Menu mobile">
          <ul className="menu__list">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isCurrent(item.href) ? 'page' : undefined}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="menu__footer">
          <a
            className="button button--primary"
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
          >
            Falar no WhatsApp
            <span className="button__icon" aria-hidden="true">
              <Icon name="whatsapp-logo" />
            </span>
          </a>
          <a className="button button--ghost" href={`tel:${SITE_CONFIG.contact.landlineTel}`}>
            {SITE_CONFIG.contact.landlineLabel}
            <span className="button__icon" aria-hidden="true">
              <Icon name="phone" />
            </span>
          </a>
        </div>
      </div>
    </>
  );
}
