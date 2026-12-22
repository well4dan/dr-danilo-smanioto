import type { Metadata } from 'next';
import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { Icon } from '@/components/ui/Icon';
import { NEUROLOGICAL_CONDITIONS } from '@/data/conditions';
import { DIAGNOSTIC_EXAMS } from '@/data/exams';
import { CFMV_DISCLAIMER, SITE_CONFIG, whatsappUrl } from '@/lib/site-config';

export const metadata: Metadata = {
  title: 'Áreas de atuação e exames neurológicos',
  description:
    'Guia explicativo sobre hérnia de disco, epilepsia, síndrome vestibular, traumas, neurologia felina e exames utilizados em Londrina.',
  alternates: { canonical: '/areas-de-atuacao' },
};

export default function AreasDeAtuacaoPage() {
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Início', item: `${SITE_CONFIG.siteUrl}/` },
      { '@type': 'ListItem', position: 2, name: 'Áreas de atuação e exames' },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <Header />

      <main id="main">
        <section className="page-hero">
          <div className="container">
            <Breadcrumb
              items={[
                { label: 'Início', href: '/' },
                { label: 'Áreas de atuação e exames' },
              ]}
            />
            <h1>Áreas de atuação em neurologia veterinária</h1>
            <p className="page-hero__lead">
              Conteúdo explicativo sobre as principais condições avaliadas em cães e gatos e sobre o
              papel de cada exame na definição da conduta clínica ou cirúrgica.
            </p>

            <nav className="anchor-nav" aria-label="Ir direto para uma condição">
              {NEUROLOGICAL_CONDITIONS.map((condition) => (
                <a key={condition.slug} href={`#${condition.slug}`}>
                  {condition.title}
                </a>
              ))}
              <a href="#exames">Exames diagnósticos</a>
            </nav>
          </div>
        </section>

        <section className="section section--tinted">
          <div className="container">
            <div className="condition-detail-list">
              {NEUROLOGICAL_CONDITIONS.map((condition) => (
                <article
                  key={condition.slug}
                  id={condition.slug}
                  className="condition-detail"
                  aria-labelledby={`title-${condition.slug}`}
                >
                  <div className="condition-detail__head">
                    <h2 id={`title-${condition.slug}`}>{condition.title}</h2>
                  </div>
                  <p className="measure">{condition.overview}</p>

                  <div className="condition-detail__grid">
                    <div className="condition-detail__col">
                      <h3>Sinais mais comuns</h3>
                      <ul>
                        {condition.commonSigns.map((sign) => (
                          <li key={sign}>{sign}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="condition-detail__col">
                      <h3>Como a avaliação é conduzida</h3>
                      <ul>
                        {condition.approachSummary.map((step) => (
                          <li key={step}>{step}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="exames" aria-labelledby="exames-title">
          <div className="container">
            <div className="section-head">
              <h2 id="exames-title">Exames diagnósticos</h2>
              <p>
                A escolha do exame complementar depende sempre do que é identificado no exame
                neurológico presencial. Quando há indicação de imagem avançada (ressonância ou
                tomografia), o procedimento é alinhado junto a centros de diagnóstico parceiros.
              </p>
            </div>

            <div className="conditions-grid">
              {DIAGNOSTIC_EXAMS.map((exam) => (
                <article key={exam.id} className="condition-tile">
                  <h3>{exam.name}</h3>
                  <p>{exam.purpose}</p>
                  <p style={{ fontSize: 'var(--fs-xs)', color: 'var(--ink-400)', marginTop: '0.25rem' }}>
                    {exam.whenUsed}
                  </p>
                </article>
              ))}
            </div>

            <div className="notice notice--info" style={{ marginTop: 'var(--sp-5)' }}>
              <strong>Aviso informativo (CFMV)</strong>
              <span>{CFMV_DISCLAIMER}</span>
            </div>

            <div className="button-row" style={{ marginTop: 'var(--sp-5)' }}>
              <a
                className="button button--primary"
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
              >
                Falar no WhatsApp
                <span className="button__icon" aria-hidden="true">
                  <Icon name="whatsapp-logo" />
                </span>
              </a>
              <Link className="button button--ghost" href="/blog">
                Ler artigos no blog
                <span className="button__icon" aria-hidden="true">
                  <Icon name="arrow-right" />
                </span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
