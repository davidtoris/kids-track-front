import type { Metadata, Viewport } from 'next';
import './globals.css';
import { AppProvider } from '../context/AppContext';
import { PwaManager } from '../components/PwaManager';

export const viewport: Viewport = {
  themeColor: '#090d16',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export const metadata: Metadata = {
  title: 'HeroQuest Kids | RPG de Hábitos y Responsabilidades',
  description: 'Gamificación de hábitos diarios para niños estilo Duolingo y Rogue-lite con XP, monedas, escudo diario y recompensas familiares reales.',
  applicationName: 'HeroQuest Kids',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'HeroQuest',
  },
  formatDetection: {
    telephone: false,
  },
  icons: {
    icon: [
      { url: '/icons/icon-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icons/icon-512x512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [
      { url: '/icons/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="antialiased selection:bg-amber-500 selection:text-slate-950">
        <AppProvider>
          {children}
          <PwaManager />
        </AppProvider>
      </body>
    </html>
  );
}
