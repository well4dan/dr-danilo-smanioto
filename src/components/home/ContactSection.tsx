import { EmailLink } from '@/components/layout/EmailLink';
import { Icon } from '@/components/ui/Icon';
import { SITE_CONFIG, whatsappUrl } from '@/lib/site-config';

export function ContactSection() {
  const waHref = whatsappUrl();

  return (
    <section className="section" id="contato" aria-labelledby="contato-title">
      <div className="container">
        <div className="section-head" data-reveal="fade-up">
          <h2 id="contato-title">Onde fica e como falar</h2>
          <p>
            {SITE_CONFIG.openingHoursLabel}, na Avenida Santos Dumont, zona leste de Londrina.
          </p>
        </div>

        <div className="contact-grid" data-reveal="stagger">
          <div>
            <div className="notice notice--warn contact__emergency">
              <strong>Emergência neurológica fora do horário</strong>
              <span>
                Se o seu pet estiver em crise convulsiva prolongada (mais de 5 minutos), trauma
                grave ou dificuldade respiratória, procure imediatamente um hospital veterinário com
                atendimento 24 horas.
              </span>
            </div>

            <ul className="contact__list">
              <li>
                <Icon name="map-pin" />
                <span>
                  <b>Endereço</b>
                  {SITE_CONFIG.address.street}
                  <br />
                  {SITE_CONFIG.address.district}, {SITE_CONFIG.address.city},{' '}
                  {SITE_CONFIG.address.region} · CEP {SITE_CONFIG.address.postalCode}
                </span>
              </li>
              <li>
                <Icon name="clock" />
                <span>
                  <b>Atendimento</b>
                  {SITE_CONFIG.openingHoursLabel}
                </span>
              </li>
              <li>
                <Icon name="whatsapp-logo" />
                <span>
                  <b>WhatsApp</b>
                  <a href={waHref} target="_blank" rel="noopener noreferrer">
                    {SITE_CONFIG.contact.mobileLabel}
                  </a>
                </span>
              </li>
              <li>
                <Icon name="phone" />
                <span>
                  <b>Telefone fixo</b>
                  <a href={`tel:${SITE_CONFIG.contact.landlineTel}`}>
                    {SITE_CONFIG.contact.landlineLabel}
                  </a>
                </span>
              </li>
              <li>
                <Icon name="envelope" />
                <span>
                  <b>E-mail</b>
                  <EmailLink
                    user={SITE_CONFIG.contact.emailUser}
                    domain={SITE_CONFIG.contact.emailDomain}
                    mode="full"
                    fallbackLabel="Entre em contato pelo WhatsApp ou e-mail"
                  />
                </span>
              </li>
              <li>
                <Icon name="instagram-logo" />
                <span>
                  <b>Instagram</b>
                  <a
                    href={SITE_CONFIG.contact.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {SITE_CONFIG.contact.instagramHandle}
                  </a>
                </span>
              </li>
            </ul>

            <div className="button-row">
              <a
                className="button button--primary"
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                Falar no WhatsApp
                <span className="button__icon" aria-hidden="true">
                  <Icon name="whatsapp-logo" />
                </span>
              </a>
              <a
                className="button button--ghost"
                href={SITE_CONFIG.address.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Como chegar
                <span className="button__icon" aria-hidden="true">
                  <Icon name="arrow-up-right" />
                </span>
              </a>
            </div>
          </div>

          <div className="contact__visuals">
            <figure className="contact__map shell">
              <a
                className="contact__mapLink"
                href={SITE_CONFIG.address.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <picture>
                  <source srcSet="/img/mapa-londrina.webp" type="image/webp" />
                  <img
                    src="/img/mapa-londrina.jpg"
                    width={1200}
                    height={800}
                    loading="lazy"
                    decoding="async"
                    alt="Mapa com a localização do consultório na Avenida Santos Dumont, em Londrina."
                  />
                </picture>
                <span className="contact__mapBadge">
                  Abrir no Google Maps
                  <Icon name="arrow-up-right" />
                </span>
              </a>
              <figcaption>Mapa: dados do OpenStreetMap, sob licença ODbL.</figcaption>
            </figure>

            <figure className="contact__room shell">
              <picture>
                <source
                  srcSet="/img/consultorio-900.avif 900w, /img/consultorio.avif 1800w"
                  sizes="(min-width: 58rem) 38rem, 92vw"
                  type="image/avif"
                />
                <source
                  srcSet="/img/consultorio-900.webp 900w, /img/consultorio.webp 1800w"
                  sizes="(min-width: 58rem) 38rem, 92vw"
                  type="image/webp"
                />
                <img
                  src="/img/consultorio.jpg"
                  width={1800}
                  height={1200}
                  loading="lazy"
                  decoding="async"
                  alt="Sala de consulta veterinária com mesa de exame clara e luz natural."
                />
              </picture>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
