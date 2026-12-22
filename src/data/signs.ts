export interface SignItem {
  id: string;
  icon: string;
  title: string;
  description: string;
  imageBase: string;
  alt: string;
}

export const ALERT_SIGNS: readonly SignItem[] = [
  {
    id: 'parou-de-andar',
    icon: 'dog',
    title: 'Para de andar ou arrasta as patas',
    description:
      'A fraqueza costuma começar nas patas traseiras. Em alguns casos ela avança em poucas horas.',
    imageBase: '/img/sinal-andar',
    alt: 'Cão dachshund caramelo apoiado nas patas dianteiras sobre tapete claro, com as patas traseiras sem apoio.',
  },
  {
    id: 'dor-no-colo',
    icon: 'warning-circle',
    title: 'Grita de dor ao ser pego no colo',
    description:
      'Dor na coluna ou no pescoço costuma aparecer antes da perda de movimento em boa parte dos casos.',
    imageBase: '/img/sinal-dor',
    alt: 'Cão shih tzu branco e caramelo com dorso arqueado e cabeça baixa enquanto mãos se aproximam com cuidado.',
  },
  {
    id: 'convulsao',
    icon: 'heartbeat',
    title: 'Teve uma convulsão',
    description:
      'A primeira crise já é motivo de investigação, mesmo que o pet pareça normal logo depois.',
    imageBase: '/img/sinal-convulsao',
    alt: 'Cão beagle tricolor deitado de lado em repouso sobre manta cinza-clara, com mão apoiada gentilmente no ombro.',
  },
  {
    id: 'cabeca-inclinada',
    icon: 'brain',
    title: 'Cabeça inclinada ou sem equilíbrio',
    description:
      'Andar em círculos, cair para o lado e olhos que tremem costumam apontar para o sistema vestibular.',
    imageBase: '/img/sinal-equilibrio',
    alt: 'Cão cocker spaniel dourado sentado sobre mesa de exame com a cabeça inclinada para o lado.',
  },
  {
    id: 'raspa-unhas',
    icon: 'magnifying-glass',
    title: 'Tropeça e raspa as unhas no chão',
    description:
      'Patas que arrastam sem o pet perceber indicam perda de sensibilidade, não falta de jeito.',
    imageBase: '/img/sinal-tropeca',
    alt: 'Detalhe das patas traseiras de um cão caramelo durante avaliação neurológica de propriocepção.',
  },
  {
    id: 'mudanca-comportamento',
    icon: 'clock',
    title: 'Mudou de comportamento sem motivo',
    description:
      'Ficar parado olhando a parede, esbarrar em móveis ou parecer desorientado dentro de casa.',
    imageBase: '/img/sinal-comportamento',
    alt: 'Cão idoso sem raça definida parado diante de uma parede cinza-clara, com expressão desorientada.',
  },
  {
    id: 'sinais-em-gatos',
    icon: 'cat',
    title: 'Com gato, repare no sutil',
    description:
      'Gatos escondem dor. Parar de pular no sofá ou mudar a forma de andar já conta como sinal.',
    imageBase: '/img/sinal-gato',
    alt: 'Gato laranja e branco sentado diante de um sofá cinza, hesitando em pular.',
  },
] as const;
