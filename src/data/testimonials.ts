export interface TestimonialItem {
  quote: string;
  author: string;
  context: string;
}

export const TESTIMONIALS: readonly TestimonialItem[] = [
  {
    quote:
      'Doutor Danilo é um profissional excepcional. Muito dedicado, atencioso, didático e competente.',
    author: 'Nathalia Marcolin',
    context: 'Tutora da Dory, dachshund · avaliação no Google',
  },
  {
    quote:
      'Dr. Danilo assumiu o atendimento e foi muito atencioso, explicando detalhadamente o que poderia ser e o porquê dos exames.',
    author: 'Ana Paula Martinho Mrtvi',
    context: 'Tutora do Sírius Black, lhasa apso · avaliação no Google',
  },
  {
    quote:
      'É difícil encontrar palavras para agradecer ao Dr. Danilo. Nosso amado Bento sofreu um grave acidente e chegamos vivendo o momento mais difícil das nossas vidas.',
    author: 'Cristiane Lima',
    context: 'Tutora do Bento · avaliação no Google',
  },
] as const;
