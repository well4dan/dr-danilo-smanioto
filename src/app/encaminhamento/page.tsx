import type { Metadata } from 'next';
import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { Icon } from '@/components/ui/Icon';
import { REFERRAL_WHATSAPP_MESSAGE, SITE_CONFIG, whatsappUrl } from '@/lib/site-config';

export const metadata: Metadata = {
  title: 'Encaminhamento para médicos-veterinários',
  description:
    'Fluxo ético e colaborativo para médicos-veterinários clínicos gerais encaminharem pacientes neurológicos em Londrina e Norte do Paraná.',
  alternates: { canonical: '/encaminhamento' },
};

const REFERRAL_STEPS = [
  {
    num: '01',
    title: 'Contato direto entre colegas',
    text: 'Envie uma mensagem pelo WhatsApp identificando-se como médico-veterinário e descrevendo brevemente a queixa principal e a urgência do caso.',
  },
  {
    num: '02',
    title: 'Avaliação neurológica dedicada',
    text: 'O paciente é avaliado de forma objetiva, considerando o histórico, medicações já prescritas e exames previamente realizados na sua clínica.',
  },
  {
    num: '03',
    title: 'Devolutiva técnica e retorno',
    text: 'Após a consulta ou procedimento, o clínico geral responsável recebe o resumo da conduta e o paciente retorna ao acompanhamento de origem.',
  },
] as const;

const SEND_CHECKLIST = [
  'Resumo clínico com data de início e evolução dos sinais neurológicos.',
  'Exames laboratoriais recentes (hemograma, bioquímicos ou outros já coletados).',
  'Laudos e imagens anteriores (radiografias, tomografias, ressonâncias ou ultrassonografias).',
  'Lista de fármacos em uso, com doses, horários e resposta observada até o momento.',
  'Vídeos curtos enviados pelo tutor mostrando crises, marcha ou alteração postural.',
] as const;

export default function EncaminhamentoPage() {
  const referralWaHref = whatsappUrl(REFERRAL_WHATSAPP_MESSAGE);

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Início', item: `${SITE_CONFIG.siteUrl}/` },
      { '@type': 'ListItem', position: 2, name: 'Encaminhamento para veterinários' },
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
                { label: 'Encaminhamento para veterinários' },
              ]}
            />
            <h1>Encaminhamento de pacientes para colegas</h1>
            <p className="page-hero__lead">
              Parceria ética e transparente com médicos-veterinários clínicos gerais de Londrina e
              região, com devolutiva técnica clara e respeito integral ao vínculo com o profissional
              de origem.
            </p>
          </div>
        </section>

        <section className="section section--tinted">
          <div className="container">
            <div className="section-head">
              <h2>Como funciona o fluxo de encaminhamento</h2>
            </div>

            <div className="referral-grid">
              {REFERRAL_STEPS.map((step) => (
                <article key={step.num} className="referral-step">
                  <span className="referral-step__num">{step.num}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="prep-box" style={{ marginTop: 0 }}>
              <div>
                <h2>O que ajuda enviar antes da avaliação</h2>
                <p style={{ marginTop: '0.75rem', fontSize: 'var(--fs-sm)' }}>
                  Compartilhar o histórico prévio evita repetição desnecessária de exames e agiliza
                  a discussão diagnóstica, especialmente em quadros agudos.
                </p>
              </div>
              <ul className="prep-box__list">
                {SEND_CHECKLIST.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="notice notice--info" style={{ marginTop: 'var(--sp-5)' }}>
              <strong>Compromisso ético (CFMV)</strong>
              <span>
                A atuação concentra-se exclusivamente na demanda neurológica ou neurocirúrgica
                encaminhada. Vacinas, clínica geral e demais cuidados de rotina permanecem sob
                responsabilidade do médico-veterinário de confiança do tutor.
              </span>
            </div>

            <div className="button-row" style={{ marginTop: 'var(--sp-5)' }}>
              <a
                className="button button--primary"
                href={referralWaHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                Falar no WhatsApp (colegas)
                <span className="button__icon" aria-hidden="true">
                  <Icon name="whatsapp-logo" />
                </span>
              </a>
              <Link className="button button--ghost" href="/areas-de-atuacao">
                Ver áreas de atuação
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
