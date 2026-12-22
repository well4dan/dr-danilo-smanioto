import { getPublicEnv, getSiteUrl } from '@/lib/env';

const publicEnv = getPublicEnv();

export const CFMV_DISCLAIMER =
  'Conteúdo exclusivamente informativo; não substitui avaliação presencial por médico-veterinário. Em caso de emergência, procure atendimento veterinário imediato.';

export const SITE_CONFIG = {
  siteUrl: getSiteUrl(),
  brandName: 'Dr. Danilo Smanioto',
  fullName: 'Danilo Smanioto',
  businessName: 'Danilo Smanioto Neurologia Veterinária',
  roleTitle: 'Médico-veterinário',
  roleShort: 'Neurologia veterinária',
  locale: 'pt-BR',
  ogLocale: 'pt_BR',
  /* Registro profissional CFMV/CRMV-PR (ex.: "12345"). Renderizado estaticamente no HTML. */
  crmv: publicEnv.NEXT_PUBLIC_CRMV_PR,
  legalDoc: publicEnv.NEXT_PUBLIC_LEGAL_DOC,
  openingHoursLabel: publicEnv.NEXT_PUBLIC_OPENING_HOURS || 'Atendimento com hora marcada',
  googleRating: {
    score: '4,8',
    count: 26,
    url: 'https://www.google.com/maps/search/?api=1&query=Danilo+Smanioto+Neurologia+Veterin%C3%A1ria+Londrina',
  },
  address: {
    street: 'Av. Santos Dumont, 1211',
    district: 'Jardim Boa Vista',
    city: 'Londrina',
    region: 'PR',
    regionFull: 'Paraná',
    postalCode: '86039-090',
    country: 'BR',
    plusCode: 'MVG4+RX Londrina',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Av.+Santos+Dumont%2C+1211%2C+Londrina%2C+PR%2C+86039-090',
    geo: {
      latitude: -23.322937,
      longitude: -51.142563,
    },
  },
  contact: {
    whatsappDigits: '5543999346705',
    mobileTel: '+5543999346705',
    mobileLabel: '(43) 99934-6705',
    landlineTel: '+554333518889',
    landlineLabel: '(43) 3351-8889',
    emailUser: 'daniloneurosmanioto',
    emailDomain: 'gmail.com',
    instagramHandle: '@danilosmaniotovet',
    instagramUrl: 'https://www.instagram.com/danilosmaniotovet/',
  },
  credentials: {
    university: 'Universidade Estadual de Londrina',
    universityUrl: 'https://www.uel.br/',
    association: 'Associação Brasileira de Neurologia Veterinária',
    associationShort: 'ABNV',
  },
  /* Espaço preparado para o Dr. Danilo preencher quando enviar os dados oficiais. */
  academicLinks: {
    lattesUrl: '' as string,
    orcidUrl: '' as string,
  },
} as const;

export const DEFAULT_WHATSAPP_MESSAGE =
  'Olá, Dr. Danilo. Vim pelo site e gostaria de informações para agendar uma avaliação para o meu pet.';

export const REFERRAL_WHATSAPP_MESSAGE =
  'Olá, Dr. Danilo. Sou médico-veterinário e gostaria de alinhar o encaminhamento de um paciente neurológico.';

export function whatsappUrl(message: string = DEFAULT_WHATSAPP_MESSAGE): string {
  return `https://wa.me/${SITE_CONFIG.contact.whatsappDigits}?text=${encodeURIComponent(message)}`;
}

export function getCrmvLabel(): string {
  return SITE_CONFIG.crmv ? `CRMV-PR ${SITE_CONFIG.crmv}` : '';
}

export function getFullEmail(): string {
  return `${SITE_CONFIG.contact.emailUser}@${SITE_CONFIG.contact.emailDomain}`;
}
