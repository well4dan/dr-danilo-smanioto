import Link from 'next/link';
import { CFMV_DISCLAIMER, SITE_CONFIG, getCrmvLabel, whatsappUrl } from '@/lib/site-config';
import { Icon } from '@/components/ui/Icon';
import { EmailLink } from '@/components/layout/EmailLink';

export function Footer() {
  const crmvLabel = getCrmvLabel();
  const waHref = whatsappUrl();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__cta" data-reveal="fade-up">
          <h2>Conte o que está acontecendo com o seu pet.</h2>
          <p>
            Descreva os sinais pelo WhatsApp. Se o caso for agudo, avise logo no início da mensagem para
            avaliarmos a prioridade na agenda.
          </p>
          <div className="button-row">
            <a className="button button--onDark" href={waHref} target="_blank" rel="noopener noreferrer">
              Falar no WhatsApp
              <span className="button__icon" aria-hidden="true">
                <Icon name="whatsapp-logo" />
              </span>
            </a>
            <a className="button button--quiet" href={`tel:${SITE_CONFIG.contact.mobileTel}`}>
              {SITE_CONFIG.contact.mobileLabel}
              <span className="button__icon" aria-hidden="true">
                <Icon name="phone" />
              </span>
            </a>
          </div>
        </div>

        <div className="footer-grid">
          <div>
            <p className="footer__title">Onde fica</p>
            <p className="footer__list">
              <span>{SITE_CONFIG.address.street}</span>
              <span>
                {SITE_CONFIG.address.district}, {SITE_CONFIG.address.city}, {SITE_CONFIG.address.region}
              </span>
              <span>CEP {SITE_CONFIG.address.postalCode}</span>
              <span>{SITE_CONFIG.openingHoursLabel}</span>
            </p>
          </div>

          <div>
            <p className="footer__title">Contato</p>
            <ul className="footer__list">
              <li>
                <a href={waHref} target="_blank" rel="noopener noreferrer">
                  WhatsApp {SITE_CONFIG.contact.mobileLabel}
                </a>
              </li>
              <li>
                <a href={`tel:${SITE_CONFIG.contact.landlineTel}`}>
                  Telefone {SITE_CONFIG.contact.landlineLabel}
                </a>
              </li>
              <li>
                <EmailLink
                  user={SITE_CONFIG.contact.emailUser}
                  domain={SITE_CONFIG.contact.emailDomain}
                  fallbackLabel="E-mail de contato"
                />
              </li>
              <li>
                <a href={SITE_CONFIG.contact.instagramUrl} target="_blank" rel="noopener noreferrer">
                  Instagram {SITE_CONFIG.contact.instagramHandle}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="footer__title">Navegar</p>
            <ul className="footer__list">
              <li>
                <Link href="/#sinais">Sinais de alerta</Link>
              </li>
              <li>
                <Link href="/areas-de-atuacao">Áreas de atuação e exames</Link>
              </li>
              <li>
                <Link href="/blog">Blog e artigos</Link>
              </li>
              <li>
                <Link href="/encaminhamento">Encaminhamento para veterinários</Link>
              </li>
              <li>
                <Link href="/#contato">Contato e localização</Link>
              </li>
            </ul>
          </div>
        </div>

        <p className="footer__disclaimer">
          <strong>Aviso informativo (CFMV):</strong> {CFMV_DISCLAIMER}
        </p>

        <div className="footer__bottom">
          <p>
            © {currentYear} {SITE_CONFIG.fullName}, {SITE_CONFIG.roleTitle.toLowerCase()}
            {crmvLabel ? `, ${crmvLabel}` : ''}. {SITE_CONFIG.address.city}, {SITE_CONFIG.address.regionFull}.
          </p>
          <div className="footer__legalLinks">
            <Link href="/politica-de-privacidade">Política de privacidade</Link>
            <Link href="/termos-de-uso">Termos de uso</Link>
            <Link href="/rss.xml">RSS</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
