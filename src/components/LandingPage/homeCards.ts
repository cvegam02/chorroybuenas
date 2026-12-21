/** Cartas de ejemplo de inicio (FEAT-68, US R7): personajes 3D sin rostro, en `/media/inicio/cartas`. */
export interface HomeCard {
  src: string;
  name: string;
}

export const HOME_CARD_SIZE = { width: 300, height: 450 } as const;

export const HOME_CARDS: readonly HomeCard[] = [
  { src: '/media/inicio/cartas/carta-01.jpg', name: 'La Holandesita' },
  { src: '/media/inicio/cartas/carta-02.jpg', name: 'El Vaquero' },
  { src: '/media/inicio/cartas/carta-03.jpg', name: 'Los Abuelos' },
  { src: '/media/inicio/cartas/carta-04.jpg', name: 'La Payasita' },
  { src: '/media/inicio/cartas/carta-05.jpg', name: 'La Chata' },
  { src: '/media/inicio/cartas/carta-06.jpg', name: 'Los Hermanitos' },
  { src: '/media/inicio/cartas/carta-07.jpg', name: 'La Adelita' },
  { src: '/media/inicio/cartas/carta-08.jpg', name: 'La Consentida' },
];
