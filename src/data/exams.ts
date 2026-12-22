export interface DiagnosticExamItem {
  id: string;
  name: string;
  purpose: string;
  whenUsed: string;
}

export const DIAGNOSTIC_EXAMS: readonly DiagnosticExamItem[] = [
  {
    id: 'exame-neurologico',
    name: 'Exame neurológico clínico',
    purpose: 'Etapa inicial obrigatória que avalia postura, marcha, nervos cranianos, reflexos e sensibilidade.',
    whenUsed: 'Realizado em todas as consultas para localizar a lesão antes de solicitar imagem.',
  },
  {
    id: 'ressonancia-magnetica',
    name: 'Ressonância magnética (RM)',
    purpose: 'Detalha tecidos moles do encéfalo, medula espinhal, discos intervertebrais e raízes nervosas.',
    whenUsed: 'Indicação orientada caso a caso, realizada em centro de imagem parceiro quando necessário.',
  },
  {
    id: 'tomografia',
    name: 'Tomografia computadorizada (TC)',
    purpose: 'Excelente visualização óssea e de traumas vertebrais ou cranianos, com exame rápido.',
    whenUsed: 'Solicitada em casos específicos de coluna, fraturas ou investigação complementar.',
  },
  {
    id: 'liquor',
    name: 'Análise de líquor e laboratoriais',
    purpose: 'Auxilia na identificação de inflamações, infecções e alterações metabólicas ligadas ao sistema nervoso.',
    whenUsed: 'Definida após o exame clínico e de imagem, sempre avaliando risco e benefício.',
  },
] as const;
