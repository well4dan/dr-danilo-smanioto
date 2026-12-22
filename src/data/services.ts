export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  href: string;
  imageBase: string;
  imageSmall: string;
  imageWidth: number;
  imageHeight: number;
  smallWidth: number;
  alt: string;
}

export const SERVICES: readonly ServiceItem[] = [
  {
    id: 'consulta-neurologica',
    title: 'Consulta neurológica',
    description:
      'Avaliação detalhada de postura, marcha, reflexos e sensibilidade para localizar a lesão antes de pedir qualquer exame.',
    href: '/areas-de-atuacao#exames',
    imageBase: '/img/atend-consulta',
    imageSmall: '/img/atend-consulta-800',
    imageWidth: 1600,
    imageHeight: 1200,
    smallWidth: 800,
    alt: 'Mão de veterinário avaliando o reflexo da pata traseira de um cão de pequeno porte.',
  },
  {
    id: 'cirurgia-de-coluna',
    title: 'Cirurgia de coluna',
    description:
      'Avaliação e planejamento cirúrgico para compressões da medula, como a doença do disco intervertebral (hérnia de disco).',
    href: '/areas-de-atuacao#hernia-de-disco',
    imageBase: '/img/atend-cirurgia',
    imageSmall: '/img/atend-cirurgia-900',
    imageWidth: 1800,
    imageHeight: 1200,
    smallWidth: 900,
    alt: 'Microscópio cirúrgico e instrumental alinhado sobre campo estéril em sala de cirurgia.',
  },
  {
    id: 'crises-convulsivas',
    title: 'Crises convulsivas',
    description:
      'Investigação clínica das possíveis causas de epilepsia e crises focais, com acompanhamento contínuo da resposta ao tratamento.',
    href: '/areas-de-atuacao#epilepsia-e-convulsoes',
    imageBase: '/img/atend-convulsao',
    imageSmall: '/img/atend-convulsao-800',
    imageWidth: 1600,
    imageHeight: 1200,
    smallWidth: 800,
    alt: 'Cão dachshund deitado tranquilamente sobre tapete claro em ambiente doméstico.',
  },
  {
    id: 'recuperacao-e-retorno',
    title: 'Recuperação e retorno',
    description:
      'Orientação pós-operatória estruturada com metas claras de repouso, manejo da dor e retomada gradual do movimento.',
    href: '/areas-de-atuacao#pos-operatorio',
    imageBase: '/img/atend-reabilitacao',
    imageSmall: '/img/atend-reabilitacao-800',
    imageWidth: 1600,
    imageHeight: 1200,
    smallWidth: 800,
    alt: 'Cão de pequeno porte apoiado em tapete antiderrapante com suporte manual no quadril.',
  },
  {
    id: 'casos-encaminhados',
    title: 'Casos encaminhados',
    description:
      'Atendimento de pacientes enviados por clínicos gerais, sempre com devolutiva técnica e retorno ao veterinário de origem.',
    href: '/encaminhamento',
    imageBase: '/img/atend-encaminhados',
    imageSmall: '/img/atend-encaminhados-800',
    imageWidth: 1600,
    imageHeight: 1200,
    smallWidth: 800,
    alt: 'Gato sem raça definida sentado atento sobre a mesa de exame ao lado da mão do veterinário.',
  },
] as const;
