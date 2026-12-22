import Link from 'next/link';
import { Icon } from '@/components/ui/Icon';
import { CONSULTATION_STEPS, PREPARATION_CHECKLIST } from '@/data/consultation';
import { getCrmvLabel, REFERRAL_WHATSAPP_MESSAGE, SITE_CONFIG, whatsappUrl } from '@/lib/site-config';

export function AboutAndConsultationSection() {
  const crmvLabel = getCrmvLabel();
  const referralWaHref = whatsappUrl(REFERRAL_WHATSAPP_MESSAGE);

  return (
    <>
      <section className="section section--tinted about" id="sobre" aria-labelledby="sobre-title">
        <div className="container about__grid">
          <figure className="about__media shell" data-reveal="fade-up">
            <picture>
              <source srcSet="/img/danilo-sobre.avif" type="image/avif" />
              <source srcSet="/img/danilo-sobre.webp" type="image/webp" />
              <img
                src="/img/danilo-sobre.jpg"
                width={880}
                height={1100}
                loading="lazy"
                decoding="async"
                alt="Dr. Danilo Smanioto, médico-veterinário, de jaleco branco."
              />
            </picture>
          </figure>

          <div className="about__text" data-reveal="fade-up">
            <h2 id="sobre-title">Quem vai atender o seu pet</h2>
            <p>
              Sou o Danilo. Me formei em Medicina Veterinária na Universidade Estadual de Londrina
              e concluí na mesma instituição a residência em Clínica Cirúrgica de Animais de
              Companhia.
            </p>
            <p>
              Na sequência, fiz o mestrado em Ciência Animal com ênfase em neurologia e biomecânica
              da coluna vertebral de cães e gatos. Desde então, dedico meu trabalho à coluna e ao
              sistema nervoso, tanto na clínica quanto na cirurgia.
            </p>
            <p>
              Também sou membro da Associação Brasileira de Neurologia Veterinária (ABNV), mantendo
              atualização contínua com as práticas da área.
            </p>

            <ul className="credential__list">
              <li>
                <Icon name="graduation-cap" />
                <span>
                  <b>Mestre em Ciência Animal</b> pela UEL, com ênfase em neurologia e biomecânica
                  da coluna vertebral.
                </span>
              </li>
              <li>
                <Icon name="first-aid-kit" />
                <span>
                  <b>Residência</b> em Clínica Cirúrgica de Animais de Companhia (UEL).
                </span>
              </li>
              <li>
                <Icon name="seal-check" />
                <span>
                  <b>Membro da ABNV</b>, Associação Brasileira de Neurologia Veterinária.
                </span>
              </li>
              {crmvLabel ? (
                <li>
                  <Icon name="seal-check" />
                  <span>
                    <b>Registro profissional:</b> {crmvLabel}
                  </span>
                </li>
              ) : null}
            </ul>

            {SITE_CONFIG.academicLinks.lattesUrl ? (
              <div className="button-row" style={{ marginTop: '1.5rem' }}>
                <a
                  className="button button--ghost"
                  href={SITE_CONFIG.academicLinks.lattesUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Ver Currículo Lattes
                  <span className="button__icon" aria-hidden="true">
                    <Icon name="arrow-up-right" />
                  </span>
                </a>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      <section className="section" id="consulta" aria-labelledby="consulta-title">
        <div className="container">
          <div className="section-head" data-reveal="fade-up">
            <h2 id="consulta-title">Como é a consulta</h2>
            <p>
              Quatro etapas claras, sempre na mesma ordem. Entender o processo antes de chegar
              ajuda a reduzir a ansiedade.
            </p>
          </div>

          <div className="steps__wrap">
            <span className="steps__rule" aria-hidden="true" />
            <ol className="steps" data-reveal="stagger">
              {CONSULTATION_STEPS.map((step) => (
                <li key={step.title} className="steps__item">
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="prep-box" data-reveal="fade-up">
            <div>
              <h3>Como se preparar antes de vir</h3>
              <p style={{ marginTop: '0.5rem', fontSize: 'var(--fs-sm)' }}>
                Alguns cuidados simples tornam a avaliação mais objetiva e confortável para o seu
                animal.
              </p>
            </div>
            <ul className="prep-box__list">
              {PREPARATION_CHECKLIST.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section section--compact" aria-labelledby="parceiros-title">
        <div className="container">
          <div className="partner-banner" data-reveal="fade-up">
            <div>
              <h2 id="parceiros-title" style={{ fontSize: 'clamp(1.4rem, 2.4vw, 2rem)' }}>
                Você é médico-veterinário e deseja encaminhar um caso?
              </h2>
              <p>
                Atendimento colaborativo com envio de devolutiva técnica após a avaliação e retorno
                do paciente ao clínico geral responsável.
              </p>
            </div>
            <div className="button-row">
              <Link className="button button--primary" href="/encaminhamento">
                Como encaminhar
                <span className="button__icon" aria-hidden="true">
                  <Icon name="arrow-right" />
                </span>
              </Link>
              <a
                className="button button--ghost"
                href={referralWaHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                Canal direto
                <span className="button__icon" aria-hidden="true">
                  <Icon name="whatsapp-logo" />
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
