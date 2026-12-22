import type { Metadata } from 'next';
import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { EmailLink } from '@/components/layout/EmailLink';
import { Icon } from '@/components/ui/Icon';
import { getCrmvLabel, SITE_CONFIG, whatsappUrl } from '@/lib/site-config';

export const metadata: Metadata = {
  title: 'Política de privacidade e LGPD',
  description:
    'Como dados técnicos e informações de contato são tratados neste site, em conformidade com a LGPD (Lei 13.709/2018).',
  alternates: { canonical: '/politica-de-privacidade' },
};

export default function PoliticaDePrivacidadePage() {
  const crmvLabel = getCrmvLabel();

  return (
    <>
      <Header />
      <main id="main">
        <article className="section page-hero">
          <div className="container">
            <Breadcrumb
              items={[
                { label: 'Início', href: '/' },
                { label: 'Política de privacidade' },
              ]}
            />
            <div className="section-head">
              <h1>Política de privacidade</h1>
              <p>Atualizada em 22 de dezembro de 2026. Em linguagem clara e objetiva.</p>
            </div>

            <div className="legal__body">
              <h2>1. Resumo direto</h2>
              <p>
                Este site não exibe formulários públicos de coleta de dados, não utiliza cookies de
                publicidade e não realiza rastreamento comportamental de visitantes. O contato
                ocorre voluntariamente por WhatsApp, telefone ou e-mail.
              </p>

              <h2>2. Controlador dos dados</h2>
              <p>
                <strong>{SITE_CONFIG.fullName}</strong>, {SITE_CONFIG.roleTitle.toLowerCase()}
                {crmvLabel ? `, ${crmvLabel}` : ''}
                {SITE_CONFIG.legalDoc ? `, ${SITE_CONFIG.legalDoc}` : ''}, com atendimento em{' '}
                {SITE_CONFIG.address.street}, {SITE_CONFIG.address.district},{' '}
                {SITE_CONFIG.address.city}, {SITE_CONFIG.address.region}, CEP{' '}
                {SITE_CONFIG.address.postalCode}.
              </p>
              <p>
                Para exercer direitos relacionados à proteção de dados (canal de atendimento LGPD,
                conforme a Resolução CD/ANPD nº 2/2022 para agente de pequeno porte), utilize o
                WhatsApp {SITE_CONFIG.contact.mobileLabel} ou o{' '}
                <EmailLink
                  user={SITE_CONFIG.contact.emailUser}
                  domain={SITE_CONFIG.contact.emailDomain}
                  fallbackLabel="e-mail de contato do site"
                />
                .
              </p>

              <h2>3. Logs técnicos de acesso e segurança</h2>
              <p>
                Assim como qualquer site na internet, o provedor de hospedagem e proteção de rede
                pode registrar logs técnicos de conexão (como endereço IP, data e hora de acesso e
                tipo de navegador) exclusivamente para estabilidade, prevenção a abusos e
                cumprimento de obrigação legal (Marco Civil da Internet).
              </p>

              <h2>4. Cookies e área editorial restrita</h2>
              <p>
                Para visitantes comuns das páginas institucionais e do blog, não são gravados
                cookies de marketing nem rastreadores de terceiros. Cookies de sessão estritamente
                necessários (<code>HttpOnly</code>, <code>Secure</code> e <code>SameSite</code>)
                são utilizados exclusivamente para autenticar o administrador autorizado no painel
                editorial restrito (<code>/admin</code>).
              </p>

              <h2>5. Contato voluntário e bases legais (LGPD art. 7º)</h2>
              <ul>
                <li>
                  <strong>Procedimentos preliminares e atendimento:</strong> os dados que você envia
                  por WhatsApp, telefone ou e-mail são usados apenas para responder à solicitação e
                  organizar a consulta.
                </li>
                <li>
                  <strong>Cumprimento de obrigação legal/regulatória:</strong> registros clínicos
                  compõem o prontuário veterinário e seguem sigilo profissional e prazos exigidos
                  pelas normas aplicáveis do CFMV.
                </li>
                <li>
                  <strong>Legítimo interesse e segurança:</strong> registros técnicos mínimos de
                  servidor para proteger o site contra indisponibilidade e ataques.
                </li>
              </ul>

              <h2>6. Serviços externos</h2>
              <p>
                Os links para WhatsApp (Meta), Instagram (Meta) e Google Maps direcionam você para
                plataformas externas com políticas de privacidade próprias, acessadas apenas quando
                você clica. O mapa exibido na seção de contato é uma imagem estática gerada com
                dados do OpenStreetMap (licença ODbL), sem carregamento de iframe externo.
              </p>

              <h2>7. Avaliações públicas reproduzidas</h2>
              <p>
                As avaliações exibidas na página inicial são públicas no Perfil de Empresa do
                Google. Qualquer autor que deseje ocultar ou remover a reprodução de sua avaliação
                neste site pode solicitar diretamente pelos canais acima para remoção imediata.
              </p>

              <h2>8. Seus direitos pela LGPD (Lei 13.709/2018, art. 18)</h2>
              <p>
                Você pode solicitar a qualquer momento: confirmação de tratamento, acesso aos seus
                dados, correção de informações incompletas ou desatualizadas, eliminação do que não
                for legalmente obrigatório manter, e oposição ao uso de dados desnecessários.
              </p>

              <h2>9. Atualizações desta política</h2>
              <p>
                Quando houver alteração relevante no site ou nos serviços utilizados, esta página
                será atualizada junto com a data no topo.
              </p>
            </div>

            <div className="button-row legal__actions">
              <Link className="button button--primary" href="/">
                Voltar para o início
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
                Falar no WhatsApp
                <span className="button__icon" aria-hidden="true">
                  <Icon name="whatsapp-logo" />
                </span>
              </a>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
