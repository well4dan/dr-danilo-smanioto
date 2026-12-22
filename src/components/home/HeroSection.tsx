import { Icon } from '@/components/ui/Icon';
import { getCrmvLabel, SITE_CONFIG, whatsappUrl } from '@/lib/site-config';

export function HeroSection() {
  const crmvLabel = getCrmvLabel();
  const waHref = whatsappUrl();

  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="container hero__grid">
          <div className="hero__copy">
            <p className="hero__eyebrow hero__fadeIn">
              <Icon name="map-pin" />
              <span className="label">Londrina, Paraná</span>
            </p>

            <h1 id="hero-title" className="hero__fadeIn">
              Neurologia veterinária para cães e gatos.
            </h1>

            <p className="hero__lead hero__fadeIn">
              Consulta, cirurgia de coluna e acompanhamento para dificuldade ao andar, dor cervical
              ou convulsões.
            </p>

            <div className="button-row hero__fadeIn">
              <a className="button button--primary" href={waHref} target="_blank" rel="noopener noreferrer">
                Falar no WhatsApp
                <span className="button__icon" aria-hidden="true">
                  <Icon name="whatsapp-logo" />
                </span>
              </a>
              <a className="button button--ghost" href="#sinais">
                Ver sinais de alerta
                <span className="button__icon" aria-hidden="true">
                  <Icon name="arrow-right" />
                </span>
              </a>
            </div>
          </div>

          <figure className="hero__media shell hero__mediaScale">
            <picture>
              <source
                media="(max-width: 47.99rem)"
                srcSet="/img/hero-mobile-720.avif 720w, /img/hero-mobile.avif 1080w"
                sizes="92vw"
                type="image/avif"
              />
              <source
                media="(max-width: 47.99rem)"
                srcSet="/img/hero-mobile-720.webp 720w, /img/hero-mobile.webp 1080w"
                sizes="92vw"
                type="image/webp"
              />
              <source
                srcSet="/img/hero-desktop-1280.avif 1280w, /img/hero-desktop-1920.avif 1920w"
                sizes="(min-width: 62rem) 46vw, 92vw"
                type="image/avif"
              />
              <source
                srcSet="/img/hero-desktop-1280.webp 1280w, /img/hero-desktop-1920.webp 1920w"
                sizes="(min-width: 62rem) 46vw, 92vw"
                type="image/webp"
              />
              <img
                src="/img/hero-desktop.jpg"
                width={2400}
                height={1350}
                fetchPriority="high"
                decoding="async"
                alt="Cão dachshund deitado sobre a mesa de exame, com a mão de um veterinário apoiando o dorso."
              />
            </picture>
          </figure>
        </div>
      </section>

      <section className="proof" aria-labelledby="proof-title">
        <h2 id="proof-title" className="visually-hidden">
          Formação, avaliações e atendimento
        </h2>
        <div className="container proof__grid" data-reveal="stagger">
          <div className="proof__item">
            <p className="proof__value">
              {SITE_CONFIG.googleRating.score}
              <span>no Google</span>
            </p>
            <p className="proof__label">
              Média de {SITE_CONFIG.googleRating.count} avaliações de tutores.{' '}
              <a href={SITE_CONFIG.googleRating.url} target="_blank" rel="noopener noreferrer">
                Ver no Google
              </a>
            </p>
          </div>

          <div className="proof__item">
            <p className="proof__value">UEL</p>
            <p className="proof__label">
              Graduação, residência em clínica cirúrgica e mestrado em neurologia e biomecânica.
            </p>
          </div>

          <div className="proof__item">
            <p className="proof__value">{SITE_CONFIG.credentials.associationShort}</p>
            <p className="proof__label">Membro da {SITE_CONFIG.credentials.association}.</p>
          </div>

          <div className="proof__item">
            <p className="proof__value">{SITE_CONFIG.address.city}</p>
            <p className="proof__label">
              {SITE_CONFIG.address.street}
              {crmvLabel ? ` · ${crmvLabel}` : ' · Com hora marcada.'}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
