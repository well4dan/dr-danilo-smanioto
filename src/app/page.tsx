import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { HeroSection } from '@/components/home/HeroSection';
import { SignsSection } from '@/components/home/SignsSection';
import { ServicesAndConditionsSection } from '@/components/home/ServicesAndConditionsSection';
import { AboutAndConsultationSection } from '@/components/home/AboutAndConsultationSection';
import { ContactSection } from '@/components/home/ContactSection';
import { Icon } from '@/components/ui/Icon';
import { ALERT_SIGNS } from '@/data/signs';
import { SERVICES } from '@/data/services';
import { TESTIMONIALS } from '@/data/testimonials';
import { FAQ_ITEMS } from '@/data/faq';
import { getPublicBlogPosts } from '@/services/blog.service';
import { getCrmvLabel, SITE_CONFIG } from '@/lib/site-config';

function formatPtDate(iso: string | null): string {
  if (!iso) return 'Artigo educativo';
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(new Date(iso));
}

export default async function HomePage() {
  const { items: latestPosts } = await getPublicBlogPosts({ pagina: 1, limite: 3 });
  const crmvLabel = getCrmvLabel();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE_CONFIG.siteUrl}/#website`,
        url: `${SITE_CONFIG.siteUrl}/`,
        name: `${SITE_CONFIG.brandName}, ${SITE_CONFIG.roleShort}`,
        inLanguage: 'pt-BR',
        publisher: { '@id': `${SITE_CONFIG.siteUrl}/#business` },
      },
      {
        '@type': 'Person',
        '@id': `${SITE_CONFIG.siteUrl}/#danilo`,
        name: SITE_CONFIG.fullName,
        jobTitle: SITE_CONFIG.roleTitle,
        ...(crmvLabel ? { identifier: crmvLabel } : {}),
        image: `${SITE_CONFIG.siteUrl}/img/danilo-sobre.jpg`,
        url: `${SITE_CONFIG.siteUrl}/`,
        knowsAbout: [
          'Neurologia veterinária',
          'Neurocirurgia veterinária',
          'Biomecânica da coluna vertebral de cães e gatos',
        ],
        alumniOf: {
          '@type': 'CollegeOrUniversity',
          name: SITE_CONFIG.credentials.university,
          url: SITE_CONFIG.credentials.universityUrl,
        },
        memberOf: {
          '@type': 'Organization',
          name: SITE_CONFIG.credentials.association,
        },
        sameAs: [SITE_CONFIG.contact.instagramUrl],
        worksFor: { '@id': `${SITE_CONFIG.siteUrl}/#business` },
      },
      {
        '@type': 'VeterinaryCare',
        '@id': `${SITE_CONFIG.siteUrl}/#business`,
        name: SITE_CONFIG.businessName,
        url: `${SITE_CONFIG.siteUrl}/`,
        logo: `${SITE_CONFIG.siteUrl}/icon-512.png`,
        image: `${SITE_CONFIG.siteUrl}/og-image.jpg`,
        description: 'Atendimento em neurologia e neurocirurgia de cães e gatos em Londrina, Paraná.',
        telephone: SITE_CONFIG.contact.mobileTel,
        email: `${SITE_CONFIG.contact.emailUser}@${SITE_CONFIG.contact.emailDomain}`,
        priceRange: '$$',
        currenciesAccepted: 'BRL',
        employee: { '@id': `${SITE_CONFIG.siteUrl}/#danilo` },
        address: {
          '@type': 'PostalAddress',
          streetAddress: SITE_CONFIG.address.street,
          addressLocality: SITE_CONFIG.address.city,
          addressRegion: SITE_CONFIG.address.region,
          postalCode: SITE_CONFIG.address.postalCode,
          addressCountry: SITE_CONFIG.address.country,
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: SITE_CONFIG.address.geo.latitude,
          longitude: SITE_CONFIG.address.geo.longitude,
        },
        areaServed: [
          { '@type': 'City', name: 'Londrina' },
          { '@type': 'AdministrativeArea', name: 'Norte do Paraná' },
        ],
        availableService: SERVICES.map((service) => ({
          '@type': 'Service',
          name: service.title,
          description: service.description,
        })),
        sameAs: [SITE_CONFIG.contact.instagramUrl],
      },
      {
        '@type': 'FAQPage',
        '@id': `${SITE_CONFIG.siteUrl}/#faq`,
        mainEntity: FAQ_ITEMS.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: { '@type': 'Answer', text: item.answer },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />

      <main id="main">
        <HeroSection />
        <SignsSection />
        <p className="visually-hidden">{ALERT_SIGNS.length} sinais de alerta neurológico listados.</p>
        <ServicesAndConditionsSection />
        <AboutAndConsultationSection />

        <section className="section section--tinted" id="depoimentos" aria-labelledby="depoimentos-title">
          <div className="container">
            <div className="section-head" data-reveal="fade-up">
              <h2 id="depoimentos-title">O que os tutores escreveram</h2>
              <p>
                Avaliações publicadas no Perfil de Empresa do Google, reproduzidas sem alterar o
                sentido.{' '}
                <a href={SITE_CONFIG.googleRating.url} target="_blank" rel="noopener noreferrer">
                  Ver todas no Google
                </a>
              </p>
            </div>

            <ul className="quotes" data-reveal="stagger" aria-label="Avaliações de tutores">
              {TESTIMONIALS.map((item) => (
                <li key={item.author} className="quotes__item">
                  <p className="quotes__stars" role="img" aria-label="5 de 5 estrelas">
                    {[0, 1, 2, 3, 4].map((star) => (
                      <Icon key={star} name="star-fill" />
                    ))}
                  </p>
                  <blockquote>“{item.quote}”</blockquote>
                  <p className="quotes__who">
                    {item.author}
                    <span>{item.context}</span>
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section" id="blog" aria-labelledby="blog-title">
          <div className="container">
            <div className="section-head" data-reveal="fade-up">
              <h2 id="blog-title">Artigos e orientações para tutores</h2>
              <p>
                Textos informativos para ajudar você a observar sinais de alerta, preparar a consulta
                e cuidar do seu pet com mais tranquilidade.
              </p>
            </div>

            <div className="blog-grid" data-reveal="stagger">
              {latestPosts.map((post) => (
                <Link key={post.slug} className="post-card" href={`/blog/${post.slug}`}>
                  {post.coverImageUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      className="post-card__media"
                      src={post.coverImageUrl}
                      width={1200}
                      height={750}
                      loading="lazy"
                      decoding="async"
                      alt={post.coverImageAlt || post.title}
                    />
                  ) : null}
                  <div className="post-card__body">
                    <div className="post-card__meta">
                      <span className="pill">{post.categoryName}</span>
                      <span>{post.readingTimeMin} min de leitura</span>
                      <span>{formatPtDate(post.publishedAt)}</span>
                    </div>
                    <h3>{post.title}</h3>
                    <p>{post.excerpt}</p>
                    <span className="post-card__cta">Ler artigo →</span>
                  </div>
                </Link>
              ))}
            </div>

            <div className="button-row" style={{ marginTop: '2rem' }}>
              <Link className="button button--ghost" href="/blog">
                Ver todos os artigos
                <span className="button__icon" aria-hidden="true">
                  <Icon name="arrow-right" />
                </span>
              </Link>
            </div>
          </div>
        </section>

        <section className="section section--tinted" id="faq" aria-labelledby="faq-title">
          <div className="container">
            <div className="section-head" data-reveal="fade-up">
              <h2 id="faq-title">Perguntas que chegam antes da consulta</h2>
            </div>

            <div className="faq__list" data-reveal="stagger">
              {FAQ_ITEMS.map((item) => (
                <details key={item.question} className="faq__item">
                  <summary>
                    {item.question}
                    <Icon name="caret-down" />
                  </summary>
                  <div className="faq__answer">
                    <p>{item.answer}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        <ContactSection />
      </main>

      <Footer />
    </>
  );
}
