import Link from 'next/link';
import { Icon } from '@/components/ui/Icon';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { SERVICES } from '@/data/services';
import { NEUROLOGICAL_CONDITIONS } from '@/data/conditions';
import { DIAGNOSTIC_EXAMS } from '@/data/exams';

export function ServicesAndConditionsSection() {
  return (
    <>
      <section className="section section--tinted" id="atendimento" aria-labelledby="atendimento-title">
        <div className="container">
          <div className="section-head" data-reveal="fade-up">
            <h2 id="atendimento-title">O que é feito no atendimento</h2>
            <p>
              Tudo começa pelo exame neurológico presencial. É ele que localiza a lesão e orienta
              cada passo seguinte com segurança.
            </p>
          </div>

          <div className="bento" data-reveal="stagger">
            {SERVICES.map((service) => (
              <SpotlightCard key={service.id}>
                <picture>
                  <source
                    srcSet={`${service.imageSmall}.avif ${service.smallWidth}w, ${service.imageBase}.avif ${service.imageWidth}w`}
                    sizes="(min-width: 68rem) 24rem, (min-width: 40rem) 46vw, 92vw"
                    type="image/avif"
                  />
                  <source
                    srcSet={`${service.imageSmall}.webp ${service.smallWidth}w, ${service.imageBase}.webp ${service.imageWidth}w`}
                    sizes="(min-width: 68rem) 24rem, (min-width: 40rem) 46vw, 92vw"
                    type="image/webp"
                  />
                  <img
                    className="card__image"
                    src={`${service.imageBase}.jpg`}
                    width={service.imageWidth}
                    height={service.imageHeight}
                    loading="lazy"
                    decoding="async"
                    alt={service.alt}
                  />
                </picture>
                <div className="card__body">
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <Link className="card__link" href={service.href}>
                    Saiba como funciona
                    <Icon name="arrow-right" />
                  </Link>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="condicoes" aria-labelledby="condicoes-title">
        <div className="container">
          <div className="section-head" data-reveal="fade-up">
            <h2 id="condicoes-title">Condições avaliadas e exames</h2>
            <p>
              Conheça as principais doenças neurológicas acompanhadas em cães e gatos e como a
              investigação diagnóstica é conduzida.
            </p>
          </div>

          <div className="conditions-grid" data-reveal="stagger">
            {NEUROLOGICAL_CONDITIONS.slice(0, 6).map((condition) => (
              <Link
                key={condition.slug}
                className="condition-tile"
                href={`/areas-de-atuacao#${condition.slug}`}
              >
                <h3>{condition.title}</h3>
                <p>{condition.shortDescription}</p>
              </Link>
            ))}
          </div>

          <div className="exams-bar" data-reveal="fade-up">
            <div className="exams-bar__head">
              <h3>Exames diagnósticos mais utilizados</h3>
              <p>
                Nem todo paciente precisa de imagem avançada. A indicação é definida somente após o
                exame clínico e, quando necessário, realizada em conjunto com centros de diagnóstico
                parceiros.
              </p>
            </div>
            <div className="exams-bar__list">
              {DIAGNOSTIC_EXAMS.map((exam) => (
                <div key={exam.id} className="exams-bar__item">
                  <h4>{exam.name}</h4>
                  <p>{exam.purpose}</p>
                </div>
              ))}
            </div>
            <div className="button-row" style={{ marginTop: '1.5rem' }}>
              <Link className="button button--ghost" href="/areas-de-atuacao">
                Ver guia completo de condições e exames
                <span className="button__icon" aria-hidden="true">
                  <Icon name="arrow-right" />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
