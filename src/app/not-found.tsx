import type { Metadata } from 'next';
import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Icon } from '@/components/ui/Icon';
import { whatsappUrl } from '@/lib/site-config';

export const metadata: Metadata = {
  title: 'Página não encontrada',
  description: 'O endereço acessado não existe mais neste site. Volte para o início ou acesse o blog.',
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main" className="notfound">
        <div className="container notfound__grid">
          <div>
            <p className="label notfound__code">Erro 404</p>
            <h1>Essa página saiu do lugar.</h1>
            <p className="notfound__text">
              O endereço pode conter um erro de digitação ou ter sido movido. O caminho mais curto é
              voltar para o início ou consultar os artigos do blog.
            </p>
            <div className="button-row">
              <Link className="button button--primary" href="/">
                Voltar para o início
                <span className="button__icon" aria-hidden="true">
                  <Icon name="arrow-right" />
                </span>
              </Link>
              <Link className="button button--ghost" href="/blog">
                Ir para o blog
                <span className="button__icon" aria-hidden="true">
                  <Icon name="arrow-right" />
                </span>
              </Link>
              <a
                className="button button--ghost"
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp
                <span className="button__icon" aria-hidden="true">
                  <Icon name="whatsapp-logo" />
                </span>
              </a>
            </div>
          </div>

          <figure className="notfound__media shell">
            <picture>
              <source srcSet="/img/404.webp" type="image/webp" />
              <img
                src="/img/404.jpg"
                width={1200}
                height={1200}
                decoding="async"
                alt="Cão de pequeno porte sentado sobre piso claro, olhando para o lado."
              />
            </picture>
          </figure>
        </div>
      </main>
      <Footer />
    </>
  );
}
