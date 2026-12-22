export interface ConsultationStep {
  title: string;
  description: string;
}

export const CONSULTATION_STEPS: readonly ConsultationStep[] = [
  {
    title: 'Conversa sobre o histórico',
    description:
      'Quando os sinais começaram, como evoluíram de um dia para o outro e o que mudou na rotina. Esse relato direciona o exame.',
  },
  {
    title: 'Exame neurológico completo',
    description:
      'Avaliação de postura, marcha, nervos cranianos, reflexos e sensibilidade, parte por parte, para localizar a região afetada.',
  },
  {
    title: 'Definição do que investigar',
    description:
      'Com a suspeita localizada, define-se se um exame de imagem ou laboratorial é necessário e qual deles responde melhor à pergunta do caso.',
  },
  {
    title: 'Plano de conduta claro',
    description:
      'Tratamento clínico, indicação cirúrgica ou acompanhamento periódico, explicado em linguagem acessível para você decidir com segurança.',
  },
] as const;

export const PREPARATION_CHECKLIST: readonly string[] = [
  'Grave vídeos curtos no celular caso o pet tenha crises, tremores ou alterações na marcha — muitas vezes o sinal não aparece no consultório.',
  'Leve exames anteriores (laudos, imagens em link/CD ou exames de sangue recentes) e receitas de todas as medicações em uso.',
  'Anote a data em que os sintomas começaram, a frequência dos episódios e se houve alguma queda ou trauma recente.',
  'Em casos de dor na coluna ou dificuldade para andar, transporte o pet em superfície firme e evite movimentos bruscos ou escadas.',
] as const;
