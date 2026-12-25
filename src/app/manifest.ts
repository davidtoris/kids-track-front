import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'HeroQuest Kids - RPG de Hábitos',
    short_name: 'HeroQuest',
    description:
      'Gamificación de hábitos diarios para niños estilo RPG con XP, monedas, escudo diario y recompensas familiares reales.',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    orientation: 'any',
    background_color: '#090d16',
    theme_color: '#090d16',
    lang: 'es',
    categories: ['education', 'lifestyle', 'games'],
    icons: [
      {
        src: '/icons/icon-192x192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/icons/icon-512x512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/icons/icon-maskable-512x512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
    ],
    shortcuts: [
      {
        name: 'Misiones de Hoy',
        short_name: 'Misiones',
        description: 'Ver las misiones diarias y el avance del héroe',
        url: '/',
        icons: [{ src: '/icons/icon-192x192.png', sizes: '192x192', type: 'image/png' }],
      },
      {
        name: 'Zona Padres',
        short_name: 'Padres',
        description: 'Abrir el panel de control familiar',
        url: '/padres',
        icons: [{ src: '/icons/icon-192x192.png', sizes: '192x192', type: 'image/png' }],
      },
    ],
  };
}
