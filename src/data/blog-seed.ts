export interface BlogCategory {
  slug: string;
  name: string;
  description: string;
}

export interface BlogPostDTO {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  contentMd: string;
  categorySlug: string;
  categoryName: string;
  coverImageUrl: string;
  coverImageAlt: string;
  seoTitle: string;
  seoDescription: string;
  authorName: string;
  authorCrmv: string;
  status: 'draft' | 'review' | 'published' | 'archived';
  readingTimeMin: number;
  publishedAt: string | null;
  updatedAt: string;
}

export const BLOG_CATEGORIES_SEED: readonly BlogCategory[] = [
  {
    slug: 'coluna-e-hernia-de-disco',
    name: 'Coluna e Hérnia de Disco',
    description: 'Orientações sobre dor na coluna, dificuldade para andar e cuidados com a medula.',
  },
  {
    slug: 'convulsoes-e-epilepsia',
    name: 'Convulsões e Epilepsia',
    description: 'Como reconhecer crises, o que observar em casa e como funciona a investigação.',
  },
  {
    slug: 'neurologia-felina',
    name: 'Neurologia Felina',
    description: 'Sinais sutis de dor e alterações neurológicas em gatos.',
  },
  {
    slug: 'pos-operatorio-e-cuidados',
    name: 'Pós-operatório e Cuidados',
    description: 'Rotina de repouso, acompanhamento e manejo da dor após procedimentos.',
  },
  {
    slug: 'sinais-de-alerta',
    name: 'Sinais de Alerta',
    description: 'Quando procurar avaliação neurológica e o que observar antes da consulta.',
  },
] as const;

export const BLOG_POSTS_SEED: readonly BlogPostDTO[] = [
  {
    id: 'seed-hernia-de-disco',
    slug: 'hernia-de-disco-em-caes-sinais-iniciais',
    title: 'Hérnia de disco em cães: sinais iniciais e por que o tempo importa',
    excerpt:
      'Entenda como reconhecer dor na coluna e perda de força nas patas logo no começo, e quais cuidados tomar no transporte até a avaliação.',
    categorySlug: 'coluna-e-hernia-de-disco',
    categoryName: 'Coluna e Hérnia de Disco',
    coverImageUrl: '/img/sinal-andar.webp',
    coverImageAlt: 'Cão dachshund apoiado nas patas dianteiras sobre tapete claro.',
    seoTitle: 'Hérnia de disco em cães: sinais iniciais e cuidados',
    seoDescription:
      'Saiba identificar sinais iniciais de hérnia de disco em cães, como evitar agravar a lesão em casa e quando buscar avaliação neurológica.',
    authorName: 'Dr. Danilo Smanioto',
    authorCrmv: '',
    status: 'published',
    readingTimeMin: 4,
    publishedAt: '2026-12-10T12:00:00.000Z',
    updatedAt: '2026-12-10T12:00:00.000Z',
    contentMd: `A doença do disco intervertebral (DDIV), popularmente chamada de hérnia de disco, está entre os motivos mais comuns de dor na coluna e dificuldade para andar em cães — especialmente em raças de dorso alongado como dachshund, shih tzu, lhasa apso e buldogue francês.

## Os primeiros sinais costumam ser discretos

Nem sempre o quadro começa com o cão deixando de andar de uma hora para outra. Em muitos casos, os tutores notam primeiro mudanças simples na rotina:

- Hesitação para subir no sofá, na cama ou descer escadas
- Dorso arqueado ou pescoço mais rígido ao caminhar
- Tremores musculares ou vocalização (grito de dor) ao ser pego no colo
- Perda de coordenação leve, raspando as unhas das patas traseiras no chão

Observar esses sinais cedo ajuda a buscar avaliação antes que uma eventual compressão medular progrida.

## O que fazer em casa antes da consulta

Se o seu cão demonstrou dor súbita na coluna ou dificuldade para sustentar as patas traseiras, algumas medidas práticas evitam piora mecânica até o atendimento presencial:

1. **Restrinja o espaço:** mantenha o pet em local pequeno, sobre superfície firme e antiderrapante, sem acesso a sofás, camas ou escadas.
2. **Evite manipular em excesso:** ao transportar, apoie simultaneamente tórax e quadril para manter a coluna alinhada.
3. **Não ofereça medicação por conta própria:** analgésicos de uso humano podem ser tóxicos para cães e anti-inflamatórios sem prescrição mascaram sinais importantes do exame neurológico.

## Por que o exame neurológico vem antes do exame de imagem

Na consulta neurológica, avaliamos postura, marcha, reflexos e sensibilidade para localizar com precisão o segmento da coluna envolvido. A partir dessa avaliação é que se define se há indicação de tomografia, ressonância magnética ou outro exame — e se a melhor conduta é o manejo clínico rigoroso ou o planejamento cirúrgico.

Cada paciente responde de forma individual e o prognóstico depende de múltiplos fatores, incluindo o grau da lesão no momento da avaliação.

## Quando é urgência

Se o seu cão perdeu abruptamente o movimento das patas traseiras ou apresentou dor intensa e incontrolável, procure atendimento veterinário o quanto antes.`,
  },
  {
    id: 'seed-convulsao-pets',
    slug: 'o-que-observar-quando-o-pet-tem-convulsao',
    title: 'O que fazer e o que observar quando o pet tem uma convulsão',
    excerpt:
      'Um guia direto para manter a calma durante a crise, proteger o animal de quedas e registrar as informações que mais ajudam na consulta.',
    categorySlug: 'convulsoes-e-epilepsia',
    categoryName: 'Convulsões e Epilepsia',
    coverImageUrl: '/img/sinal-convulsao.webp',
    coverImageAlt: 'Cão beagle deitado em repouso sobre manta clara durante acompanhamento.',
    seoTitle: 'Convulsão em cães e gatos: o que fazer e observar',
    seoDescription:
      'Orientações práticas para agir com segurança durante uma crise convulsiva do seu pet e quais detalhes gravar para levar ao veterinário.',
    authorName: 'Dr. Danilo Smanioto',
    authorCrmv: '',
    status: 'published',
    readingTimeMin: 4,
    publishedAt: '2026-12-14T12:00:00.000Z',
    updatedAt: '2026-12-14T12:00:00.000Z',
    contentMd: `Presenciar uma crise convulsiva em um cão ou gato assusta muito. Ainda assim, a maior parte das crises isoladas dura poucos minutos — e saber como agir nesse momento protege o animal e fornece informações decisivas para o diagnóstico.

## Durante a crise: o que fazer

- **Mantenha a calma e afaste objetos duros:** proteja a cabeça do pet para evitar que bata em móveis, quinas ou degraus.
- **Observe o relógio:** anotar o início e o fim da crise é essencial para avaliar a gravidade do episódio.
- **Grave um vídeo se houver outra pessoa ajudando:** imagens do episódio permitem diferenciar convulsão verdadeira de síncopes, tremores ou alterações vestibulares.
- **Reduza estímulos:** diminua luz forte e ruídos enquanto o pet retorna ao estado normal.

## O que evitar

- **Nunca coloque a mão dentro da boca do animal:** cães e gatos não engolem a própria língua durante uma crise, mas podem morder involuntariamente por contração muscular.
- **Não ofereça água ou comida imediatamente:** aguarde o pet recuperar totalmente a consciência e a coordenação para evitar engasgos.

## Depois da primeira crise

Mesmo que o animal volte a parecer normal poucos minutos depois, uma primeira convulsão justifica avaliação veterinária. As causas possíveis variam desde alterações metabólicas e intoxicações até doenças inflamatórias, estruturais ou epilepsia idiopática.

Na consulta, leve um pequeno diário anotando: data, horário, duração aproximada, comportamento antes e depois da crise e qualquer medicação ou mudança recente no ambiente.

## Quando é emergência imediata

Procure pronto-atendimento veterinário **sem esperar** se:

- A crise durar mais de 5 minutos contínuos
- Ocorrerem duas ou mais crises em intervalo menor que 24 horas (ou sem recuperação completa entre elas)
- Houver suspeita de ingestão de toxina, trauma na cabeça ou dificuldade para respirar.`,
  },
  {
    id: 'seed-neurologia-felina',
    slug: 'neurologia-felina-sinais-sutis-em-gatos',
    title: 'Neurologia felina: sinais sutis de dor e alteração neurológica em gatos',
    excerpt:
      'Gatos costumam esconder desconforto com muita eficiência. Veja quais mudanças discretas na rotina merecem atenção.',
    categorySlug: 'neurologia-felina',
    categoryName: 'Neurologia Felina',
    coverImageUrl: '/img/sinal-gato.webp',
    coverImageAlt: 'Gato laranja e branco sentado diante de um sofá, hesitando em pular.',
    seoTitle: 'Neurologia felina: sinais sutis para observar em gatos',
    seoDescription:
      'Descubra como identificar mudanças discretas de comportamento, dor e equilíbrio que podem indicar alterações neurológicas em gatos.',
    authorName: 'Dr. Danilo Smanioto',
    authorCrmv: '',
    status: 'published',
    readingTimeMin: 3,
    publishedAt: '2026-12-18T12:00:00.000Z',
    updatedAt: '2026-12-18T12:00:00.000Z',
    contentMd: `Diferentemente dos cães, que costumam expressar dor ou desconforto de forma mais evidente, os gatos tendem a disfarçar sintomas. Em neurologia felina, pequenas mudanças na rotina diária costumam ser o primeiro indício de que algo precisa ser investigado.

## Sinais comportamentais que merecem atenção

- **Parar de pular:** evitar o sofá, a cama ou as prateleiras onde antes subia com facilidade
- **Isolamento repentino:** passar muito mais tempo escondido ou reagir com irritação ao toque na região lombar ou cervical
- **Mudança na caixa de areia:** dificuldade para entrar na caixa ou perda de controle ao urinar/defecar
- **Redução da higiene:** deixar de se lamber em partes do corpo por desconforto ao dobrar a coluna

## Sinais motores e vestibulares

Além das mudanças discretas de comportamento, observe se surgem sinais mais objetivos:

- Cabeça inclinada, desequilíbrio ou quedas para um dos lados
- Andar mais agachado ou arrastar discretamente uma das patas
- Diferença repentina no tamanho das pupilas
- Tremores faciais repetitivos, salivação súbita ou episódios breves de olhar fixo

## Por que registrar vídeos ajuda ainda mais nos gatos

No ambiente da clínica, muitos felinos ficam tensos e congelam a postura, escondendo alterações leves de marcha ou tremores. Vídeos curtos gravados em casa, no ambiente em que o gato se sente seguro, tornam a avaliação neurológica muito mais precisa.

A investigação clínica leva em conta particularidades próprias da espécie, diferenciando causas infecciosas, metabólicas, traumáticas, vasculares e inflamatórias antes de definir o acompanhamento.`,
  },
] as const;
