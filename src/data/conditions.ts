export type ClinicalReviewStatus = 'aguardando-revisao-tecnica' | 'validado';

export interface ConditionItem {
  slug: string;
  title: string;
  shortDescription: string;
  overview: string;
  commonSigns: readonly string[];
  approachSummary: readonly string[];
  /** Metadado interno para controle editorial do Dr. Danilo (não exibido como alerta ao público). */
  statusRevisao: ClinicalReviewStatus;
}

export const NEUROLOGICAL_CONDITIONS: readonly ConditionItem[] = [
  {
    slug: 'hernia-de-disco',
    title: 'Hérnia de disco e DDIV',
    shortDescription:
      'Compressão da medula espinhal comum em raças como dachshund, shih tzu, lhasa apso e buldogue.',
    overview:
      'A doença do disco intervertebral (DDIV) ocorre quando o disco entre as vértebras se degenera e comprime a medula ou as raízes nervosas. Pode se manifestar apenas com dor ou evoluir para perda de força e movimento.',
    commonSigns: [
      'Dor ao ser pego no colo, dorso arqueado ou pescoço rígido',
      'Fraqueza progressiva ou perda de movimento nas patas traseiras',
      'Raspar das unhas no chão e dificuldade para se equilibrar',
      'Alterações para urinar ou defecar em quadros mais graves',
    ],
    approachSummary: [
      'Exame neurológico para graduar a lesão e localizar o segmento da coluna',
      'Indicação criteriosa de exame de imagem quando necessário para o plano',
      'Discussão transparente entre manejo clínico/repouso e indicação cirúrgica',
    ],
    statusRevisao: 'aguardando-revisao-tecnica',
  },
  {
    slug: 'epilepsia-e-convulsoes',
    title: 'Epilepsia e crises convulsivas',
    shortDescription:
      'Investigação da causa das crises e acompanhamento contínuo para controle seguro a longo prazo.',
    overview:
      'Nem toda crise convulsiva tem a mesma origem. Ela pode estar ligada a causas extracranianas, alterações estruturais no cérebro ou epilepsia idiopática. A diferenciação orienta o tratamento mais adequado.',
    commonSigns: [
      'Movimentos involuntários, rigidez muscular ou pedalagem',
      'Salivação intensa, perda de consciência ou micção durante o episódio',
      'Episódios focais como tremores de face ou mastigação repetitiva',
      'Período de desorientação ou cansaço acentuado após a crise',
    ],
    approachSummary: [
      'Análise do histórico, idade de início e vídeos gravados pelo tutor',
      'Roteiro de exames laboratoriais e, quando indicado, imagem do encéfalo',
      'Acompanhamento de diário de crises e ajuste individualizado da medicação',
    ],
    statusRevisao: 'aguardando-revisao-tecnica',
  },
  {
    slug: 'sindrome-vestibular',
    title: 'Síndrome vestibular',
    shortDescription:
      'Alterações súbitas de equilíbrio, cabeça inclinada e dificuldade para caminhar em linha reta.',
    overview:
      'O sistema vestibular coordena o equilíbrio e a posição da cabeça. Lesões periféricas (como otite interna) ou centrais (tronco encefálico ou cerebelo) produzem sinais semelhantes e exigem avaliação neurológica para distinção.',
    commonSigns: [
      'Cabeça inclinada persistentemente para um dos lados',
      'Andar em círculos, cambalear ou cair para o lado afetado',
      'Movimento involuntário dos olhos (nistagmo)',
      'Enjoo, vômitos ou recusa alimentar pelo desequilíbrio',
    ],
    approachSummary: [
      'Exame de nervos cranianos e propriocepção para diferenciar origem periférica ou central',
      'Avaliação do ouvido interno e solicitação dirigida de exames complementares',
      'Suporte clínico ao conforto, hidratação e orientação de ambiente seguro em casa',
    ],
    statusRevisao: 'aguardando-revisao-tecnica',
  },
  {
    slug: 'traumas-raquimedulares',
    title: 'Traumas de coluna e crânio',
    shortDescription:
      'Avaliação neurológica após quedas, atropelamentos ou acidentes com impacto em coluna e cabeça.',
    overview:
      'Lesões traumáticas exigem estabilização clínica imediata seguida de avaliação neurológica criteriosa para identificar fraturas, luxações vertebrais ou edema medular e definir o momento seguro de cada conduta.',
    commonSigns: [
      'Incapacidade súbita de se levantar após queda ou acidente',
      'Dor intensa ao menor toque ou manipulação do tronco/pescoço',
      'Sonolência, alteração de pupilas ou desorientação após impacto',
      'Dificuldade respiratória ou instabilidade geral (emergência imediata)',
    ],
    approachSummary: [
      'Priorização da estabilização sistêmica junto à equipe clínica/hospitalar',
      'Localização da lesão e avaliação de integridade vertebral por imagem',
      'Planejamento de imobilização, manejo de dor ou cirurgia de estabilização',
    ],
    statusRevisao: 'aguardando-revisao-tecnica',
  },
  {
    slug: 'meningoencefalites',
    title: 'Doenças inflamatórias e infecciosas',
    shortDescription:
      'Investigações de quadros como meningoencefalites imunomediadas ou infecciosas em cães e gatos.',
    overview:
      'Inflamações no cérebro, meninges ou medula podem evoluir de forma aguda ou progressiva. O diagnóstico envolve integrar sinais clínicos, exames laboratoriais, imagem e, em muitos casos, análise do líquido cefalorraquidiano.',
    commonSigns: [
      'Febre, dor cervical intensa ou rigidez ao movimentar a cabeça',
      'Crises convulsivas de início agudo ou em grupo (cluster)',
      'Alterações de visão, marcha descoordenada ou desorientação',
      'Prostração associada a déficit neurológico progressivo',
    ],
    approachSummary: [
      'Investigação diagnóstica integrada para afastar causas infecciosas e sistêmicas',
      'Discussão sobre riscos e benefícios de exames como ressonância e coleta de líquor',
      'Acompanhamento rigoroso da resposta clínica e segurança do tratamento',
    ],
    statusRevisao: 'aguardando-revisao-tecnica',
  },
  {
    slug: 'neoplasias-snc',
    title: 'Neoplasias do sistema nervoso',
    shortDescription:
      'Avaliação cuidadosa de tumores cerebrais e medulares em pacientes adultos e idosos.',
    overview:
      'Alterações estruturais expansivas no crânio ou na coluna costumam causar sinais progressivos. O diagnóstico preciso ajuda o tutor a compreender o cenário real e escolher a conduta mais alinhada à qualidade de vida do animal.',
    commonSigns: [
      'Primeira convulsão surgindo em idade avançada',
      'Mudança gradual de comportamento, andar compulsivo ou apatia',
      'Perda progressiva de força em um lado do corpo ou em um membro',
      'Dor persistente na coluna que não responde ao manejo inicial',
    ],
    approachSummary: [
      'Avaliação da localização e extensão por exames avançados de imagem',
      'Conversa honesta e acolhedora sobre opções clínicas, cirúrgicas ou paliativas',
      'Foco constante no controle da dor e no bem-estar do paciente',
    ],
    statusRevisao: 'aguardando-revisao-tecnica',
  },
  {
    slug: 'neurologia-felina',
    title: 'Neurologia felina',
    shortDescription:
      'Abordagem adaptada para gatos, cujos sinais de dor e alteração neurológica costumam ser sutis.',
    overview:
      'Felinos têm particularidades metabólicas, anatômicas e comportamentais que influenciam tanto a investigação quanto o tratamento. Muitas vezes os primeiros sinais aparecem como mudanças discretas na rotina doméstica.',
    commonSigns: [
      'Parar de pular em sofás, camas ou prateleiras habituais',
      'Esconder-se com frequência ou vocalizar ao ser manuseado',
      'Andar agachado, perder equilíbrio ou apresentar pupilas desiguais',
      'Crises sutis com salivação, tremores de orelha ou rigidez',
    ],
    approachSummary: [
      'Consulta respeitosa e com baixo estresse para o gato',
      'Diferenciação entre causas infecciosas, vasculares, traumáticas e metabólicas',
      'Orientações práticas para administração segura de medicações em casa',
    ],
    statusRevisao: 'aguardando-revisao-tecnica',
  },
  {
    slug: 'pos-operatorio',
    title: 'Pós-operatório e retorno',
    shortDescription:
      'Rotina guiada de repouso, controle da dor e acompanhamento funcional após procedimentos neurológicos.',
    overview:
      'A recuperação neurológica exige paciência, orientação clara ao tutor e retornos programados. Cada caso evolui no seu próprio ritmo, conforme a gravidade e o tempo da lesão antes da intervenção.',
    commonSigns: [
      'Dúvidas sobre restrição de espaço, passeios e uso de pisos antiderrapantes',
      'Monitoramento de conforto, apetite e controle urinário no pós-operatório',
      'Sinais de alerta que exigem contato antecipado durante a recuperação',
      'Planejamento do momento adequado para fisioterapia/reabilitação veterinária',
    ],
    approachSummary: [
      'Plano escrito de cuidados domiciliares e medicações pós-operatórias',
      'Reavaliações periódicas da função motora e da sensibilidade',
      'Integração com médicos-veterinários fisiatras quando indicado',
    ],
    statusRevisao: 'aguardando-revisao-tecnica',
  },
] as const;
