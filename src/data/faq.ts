export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    question: 'Preciso de encaminhamento do meu veterinário?',
    answer:
      'Não. Você pode entrar em contato direto para marcar a avaliação. Se o seu pet já é acompanhado por outro veterinário, leve os exames e o histórico: isso encurta bastante a investigação.',
  },
  {
    question: 'Quando devo procurar atendimento neurológico veterinário?',
    answer:
      'Quando aparecem sinais como dificuldade para andar, dor na coluna ou no pescoço, convulsão, perda de equilíbrio, cabeça inclinada, arrastar das patas ou mudança de comportamento sem causa aparente.',
  },
  {
    question: 'O que devo levar para a primeira consulta?',
    answer:
      'Exames anteriores, lista de medicações e doses atuais e, se possível, vídeos curtos gravados em casa mostrando a crise ou a forma de andar do pet.',
  },
  {
    question: 'Meu pet vai precisar de ressonância magnética?',
    answer:
      'Nem sempre. O exame neurológico vem primeiro e é ele que indica se um exame de imagem é necessário e qual modalidade responde melhor à dúvida clínica do caso.',
  },
  {
    question: 'Atende gatos?',
    answer:
      'Sim, cães e gatos. Em felinos os sinais neurológicos costumam ser mais discretos, por isso vale relatar mudanças sutis como evitar pular no sofá ou alterar a postura.',
  },
  {
    question: 'Como funciona o valor da consulta e dos exames?',
    answer:
      'O valor da consulta e o que está incluído são informados pelo WhatsApp antes do agendamento. Exames complementares e eventuais procedimentos são orçados à parte, após a avaliação presencial.',
  },
  {
    question: 'É urgente. Consigo atendimento no mesmo dia?',
    answer:
      'Casos agudos recebem atenção prioritária na agenda. Envie uma mensagem descrevendo os sinais e o horário em que começaram para avaliarmos a disponibilidade. Em situações de emergência, procure atendimento veterinário imediato.',
  },
  {
    question: 'Como funciona o acesso com pet que não está andando?',
    answer:
      'Ao agendar pelo WhatsApp, avise que o pet está com mobilidade reduzida ou porte grande. Nossa equipe orienta a forma mais segura de chegada e transporte no local.',
  },
] as const;
