import type { Metadata } from 'next';
import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { Icon } from '@/components/ui/Icon';
import { CFMV_DISCLAIMER, SITE_CONFIG } from '@/lib/site-config';

export const metadata: Metadata = {
  title: 'Termos de uso',
  description:
    'Condições de uso das informações institucionais e artigos educativos publicados no site do Dr. Danilo Smanioto.',
  alternates: { canonical: '/termos-de-uso' },
};

export default function TermosDeUsoPage() {
  return (
    <>
      <Header />
      <main id="main">
        <article className="section page-hero">
          <div className="container">
            <Breadcrumb
              items={[
                { label: 'Início', href: '/' },
                { label: 'Termos de uso' },
              ]}
            />
            <div className="section-head">
              <h1>Termos de uso</h1>
              <p>Atualizados em 22 de dezembro de 2026.</p>
            </div>

            <div className="legal__body">
              <h2>1. Caráter informativo do conteúdo</h2>
              <p>{CFMV_DISCLAIMER}</p>
              <p>
                Nenhum texto publicado neste site ou no blog constitui diagnóstico, prescrição
                medicamentosa ou promessa de resultado clínico ou cirúrgico. Cada paciente exige
                avaliação presencial individualizada.
              </p>

              <h2>2. Situações de emergência veterinária</h2>
              <p>
                O contato pelo site, e-mail ou redes sociais não substitui atendimento hospitalar
                de urgência. Diante de convulsões prolongadas, trauma grave, perda súbita de
                consciência ou dificuldade respiratória, dirija-se imediatamente a um hospital
                veterinário 24 horas.
              </p>

              <h2>3. Propriedade intelectual</h2>
              <p>
                Os textos, artigos, estrutura visual e identidade do site pertencem ao{' '}
                {SITE_CONFIG.brandName} ou são utilizados sob licença apropriada. A reprodução
                parcial ou integral para fins comerciais sem autorização prévia é vedada.
              </p>

              <h2>4. Links para serviços de terceiros</h2>
              <p>
                Este site contém links de conveniência para plataformas externas (como WhatsApp,
                Google Maps e Instagram). Não temos controle sobre o conteúdo, disponibilidade ou
                práticas de privacidade desses serviços.
              </p>

              <h2>5. Área editorial restrita</h2>
              <p>
                A área administrativa do blog é de uso exclusivo do profissional autorizado. É
                proibida qualquer tentativa de acesso não autorizado, varredura automatizada ou
                interferência no funcionamento do site.
              </p>

              <h2>6. Contato</h2>
              <p>
                Dúvidas sobre estes termos podem ser encaminhadas pelo WhatsApp{' '}
                {SITE_CONFIG.contact.mobileLabel} ou pelo endereço {SITE_CONFIG.address.street},{' '}
                {SITE_CONFIG.address.city}/{SITE_CONFIG.address.region}.
              </p>
            </div>

            <div className="button-row legal__actions">
              <Link className="button button--primary" href="/">
                Voltar para o início
                <span className="button__icon" aria-hidden="true">
                  <Icon name="arrow-right" />
                </span>
              </Link>
              <Link className="button button--ghost" href="/politica-de-privacidade">
                Política de privacidade
                <span className="button__icon" aria-hidden="true">
                  <Icon name="arrow-right" />
                </span>
              </Link>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
