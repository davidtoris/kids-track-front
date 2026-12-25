'use client';

import React, { useEffect, useState, useSyncExternalStore } from 'react';
import { Download, Share, X } from 'lucide-react';

interface BeforeInstallPromptEvent extends Event {
  readonly platforms: string[];
  readonly userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
  prompt(): Promise<void>;
}

const DISMISS_KEY = 'heroquest_pwa_install_dismissed_v1';

const emptySubscribe = () => () => {};

function getIsStandalone(): boolean {
  if (typeof window === 'undefined') return true;
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    (window.navigator as Navigator & { standalone?: boolean }).standalone === true
  );
}

function getShouldShowIosGuide(): boolean {
  if (typeof window === 'undefined') return false;
  if (getIsStandalone()) return false;
  try {
    if (localStorage.getItem(DISMISS_KEY) === 'true') return false;
  } catch {
    // Ignore storage access issues
  }
  const ua = window.navigator.userAgent;
  const isIos =
    /iPad|iPhone|iPod/.test(ua) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const isSafari = /Safari/.test(ua) && !/CriOS|FxiOS|EdgiOS/.test(ua);
  return isIos && isSafari;
}

function getWasDismissed(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    return localStorage.getItem(DISMISS_KEY) === 'true';
  } catch {
    return false;
  }
}

export function PwaManager() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [manuallyDismissed, setManuallyDismissed] = useState(false);

  const isStandalone = useSyncExternalStore(emptySubscribe, getIsStandalone, () => true);
  const storedDismissed = useSyncExternalStore(emptySubscribe, getWasDismissed, () => true);
  const showIosGuide = useSyncExternalStore(emptySubscribe, getShouldShowIosGuide, () => false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Register Service Worker on secure origins (HTTPS or localhost)
    if ('serviceWorker' in navigator && window.isSecureContext) {
      navigator.serviceWorker
        .register('/sw.js', { scope: '/', updateViaCache: 'none' })
        .catch(() => {
          // Silently ignore SW registration failure in unsupported environments
        });
    }

    const handleBeforeInstallPrompt = (event: Event) => {
      event.preventDefault();
      setDeferredPrompt(event as BeforeInstallPromptEvent);
    };

    const handleAppInstalled = () => {
      setDeferredPrompt(null);
      setManuallyDismissed(true);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const handleDismiss = () => {
    setManuallyDismissed(true);
    setDeferredPrompt(null);
    try {
      localStorage.setItem(DISMISS_KEY, 'true');
    } catch {
      // Ignore storage errors
    }
  };

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      handleDismiss();
    } else {
      setDeferredPrompt(null);
    }
  };

  if (isStandalone || storedDismissed || manuallyDismissed || (!deferredPrompt && !showIosGuide)) {
    return null;
  }

  return (
    <div
      role="region"
      aria-label="Instalar aplicación HeroQuest Kids"
      className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-5 sm:max-w-sm z-50 mb-[env(safe-area-inset-bottom)]"
    >
      <div className="glass-panel rounded-2xl border border-amber-500/40 p-3.5 shadow-2xl flex items-start gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 via-rose-500 to-indigo-600 flex items-center justify-center text-white font-black text-sm shrink-0 shadow-md">
          HQ
        </div>

        <div className="flex-1 min-w-0">
          <p className="text-xs font-black text-white">Instalar HeroQuest Kids</p>
          {deferredPrompt ? (
            <>
              <p className="text-[11px] text-slate-300 mt-0.5 leading-snug">
                Ábrela a pantalla completa como app desde el inicio de tu dispositivo.
              </p>
              <div className="mt-2.5 flex items-center gap-2">
                <button
                  onClick={handleInstallClick}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-black text-xs cursor-pointer shadow-md shadow-amber-500/20"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Instalar App</span>
                </button>
                <button
                  onClick={handleDismiss}
                  className="px-2.5 py-1.5 rounded-xl text-slate-400 hover:text-white text-xs font-bold cursor-pointer"
                >
                  Ahora no
                </button>
              </div>
            </>
          ) : (
            <p className="text-[11px] text-slate-300 mt-0.5 leading-snug">
              Toca{' '}
              <span className="inline-flex items-center gap-0.5 font-bold text-amber-300">
                <Share className="w-3 h-3 inline" /> Compartir
              </span>{' '}
              y luego <strong className="text-white">Agregar a inicio</strong> para usarla a pantalla completa.
            </p>
          )}
        </div>

        <button
          onClick={handleDismiss}
          aria-label="Cerrar aviso de instalación"
          className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/80 transition-colors cursor-pointer shrink-0"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
