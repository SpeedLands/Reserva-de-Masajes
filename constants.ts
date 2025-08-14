
import { Service } from './types';

export const SERVICES: Service[] = [
  {
    id: 'swedish',
    name: 'Masaje Sueco Relajante',
    description: 'Técnica clásica para reducir la tensión muscular y mejorar la circulación.',
    duration: 60,
    price: 75,
  },
  {
    id: 'deep_tissue',
    name: 'Masaje de Tejido Profundo',
    description: 'Se enfoca en las capas más profundas de los músculos para aliviar el dolor crónico.',
    duration: 60,
    price: 90,
  },
  {
    id: 'hot_stone',
    name: 'Masaje con Piedras Calientes',
    description: 'Uso de piedras calientes para relajar los músculos y calmar el sistema nervioso.',
    duration: 75,
    price: 110,
  },
    {
    id: 'aromatherapy',
    name: 'Masaje de Aromaterapia',
    description: 'Combina un masaje suave con aceites esenciales para una relajación total.',
    duration: 60,
    price: 85,
  },
];

export const AVAILABLE_TIMES: string[] = [
    '09:00', '10:30', '12:00', '14:00', '15:30', '17:00', '18:30'
];
