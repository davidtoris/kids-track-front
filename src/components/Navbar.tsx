'use client';

import React from 'react';
import { ChildHero } from '../types';
import { sounds } from '../utils/sound';
import { 
  Shield, 
  Flame, 
  Coins, 
  Heart, 
  Volume2, 
  VolumeX, 
  UserCheck, 
  Gamepad2, 
  Sparkles,
  Trophy,
  ShoppingBag,
  Plus
} from 'lucide-react';
import { getStreakMultiplier } from '../utils/storage';

interface NavbarProps {
  heroes: ChildHero[];
  activeHero?: ChildHero;
  onSelectHero: (heroId: string) => void;
  isParentMode: boolean;
  onToggleParentMode: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onOpenStore: () => void;
  onOpenBadges: () => void;
  onCreateHero: () => void;
  isBackendConnected?: boolean;
  kidsTab?: 'quests' | 'armory';
  onSelectKidsTab?: (tab: 'quests' | 'armory') => void;
  pendingApprovalsCount?: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  heroes,
  activeHero,
  onSelectHero,
  isParentMode,
  onToggleParentMode,
  soundEnabled,
  onToggleSound,
  onOpenStore,
  onOpenBadges,
  onCreateHero,
  isBackendConnected = false,
  kidsTab = 'quests',
  onSelectKidsTab,
  pendingApprovalsCount = 0,
}) => {
  const streakInfo = getStreakMultiplier(activeHero?.currentStreak || 1);

  return (
    <header className="sticky top-0 z-40 w-full glass-panel border-b border-slate-700/50 backdrop-blur-xl pb-2 pwa-header-safe px-4 sm:px-6">
      <div className="max-w-7xl mx-auto space-y-2">
        {/* FILA 1: Identidad, Selector de Héroe y Nivel XP */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Brand & Logo */}
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-amber-500 via-rose-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-amber-500/20 text-white font-black text-lg animate-pulse-glow">
              HQ
            </div>
            <div>
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="font-extrabold text-base sm:text-lg tracking-tight text-white flex items-center gap-1">
                  HeroQuest <span className="text-amber-400">Kids</span>
                </span>
                <span className="text-[9px] uppercase font-bold tracking-wider px-2 py-0.2 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                  RPG Hábitos
                </span>
                {isBackendConnected ? (
                  <span title="Conectado a PostgreSQL (Neon DB)" className="text-[9px] font-bold px-1.5 py-0.2 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Neon DB
                  </span>
                ) : (
                  <span title="Modo local (sin conexión al backend)" className="text-[9px] font-bold px-1.5 py-0.2 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                    Local
                  </span>
                )}
              </div>
              <p className="text-[11px] text-slate-400 hidden sm:block">Aventuras, Responsabilidad y Recompensas Reales</p>
            </div>
          </div>

          {/* Hero Selector (Jorge, + Nuevo) */}
          <div className="flex items-center gap-1.5 bg-slate-800/80 p-1 rounded-2xl border border-slate-700/70 overflow-x-auto scrollbar-none max-w-full">
            {heroes.map((hero) => {
              const isActive = activeHero ? hero.id === activeHero.id : false;
              return (
                <button
                  key={hero.id}
                  onClick={() => {
                    sounds.playCoin();
                    onSelectHero(hero.id);
                  }}
                  className={`flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-gradient-to-r from-amber-500 to-rose-500 text-white shadow-md shadow-amber-500/25 scale-102'
                      : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
                  }`}
                >
                  <span className="text-sm">
                    {hero.archetype === 'knight' ? '🛡️' : hero.archetype === 'monster' ? '🐉' : hero.archetype === 'wizard' ? '🧙' : '⚡'}
                  </span>
                  <span>{hero.name}</span>
                  <span className="text-[10px] opacity-80 font-normal">Nv.{hero.level}</span>
                </button>
              );
            })}

            {/* Add New Hero Button */}
            <button
              onClick={() => {
                sounds.playCoin();
                onCreateHero();
              }}
              title="Crear un nuevo Héroe / Niño"
              className="flex items-center gap-1 px-2 py-1 rounded-xl text-xs font-black text-indigo-300 hover:text-white bg-indigo-950/60 hover:bg-indigo-900/80 border border-indigo-500/30 transition-all hover:scale-105 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Nuevo</span>
            </button>
          </div>

          {/* Level & XP Cyber HUD Bar */}
          {activeHero && (
            <div className="hidden md:flex items-center gap-2.5 bg-slate-900/90 border border-cyan-500/40 px-3 py-1 rounded-2xl shadow-md shadow-cyan-500/10">
              <div className="flex flex-col items-center leading-none">
                <span className="text-[8px] uppercase font-black text-cyan-400">Nivel</span>
                <span className="text-sm font-black text-cyan-300 mt-0.5">{activeHero.level}</span>
              </div>

              <div className="w-28 space-y-0.5">
                <div className="flex justify-between text-[8px] font-bold text-slate-300">
                  <span>XP</span>
                  <span className="text-cyan-300">{activeHero.currentXp} / {activeHero.xpToNextLevel}</span>
                </div>
                <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                  <div 
                    className="h-full bg-gradient-to-r from-cyan-400 via-indigo-400 to-purple-500 rounded-full transition-all duration-500 shadow-[0_0_8px_#00f0ff]"
                    style={{ width: `${Math.min(100, Math.round((activeHero.currentXp / activeHero.xpToNextLevel) * 100))}%` }}
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* FILA 2: Botones de Navegación (Izquierda) + HUD de Juego / Stats (Derecha) */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-800/70">
          {/* Navegación Niños (Misiones de Hoy, Armería RPG, Tienda, Medallas) */}
          {!isParentMode && onSelectKidsTab ? (
            <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto scrollbar-none max-w-full">
              <button
                onClick={() => {
                  sounds.playCoin();
                  onSelectKidsTab('quests');
                }}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl font-black text-xs sm:text-sm transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  kidsTab === 'quests'
                    ? 'bg-gradient-to-r from-amber-500 to-rose-500 text-white shadow-md shadow-amber-500/30 scale-102'
                    : 'bg-slate-800/90 hover:bg-slate-700 text-slate-300 border border-slate-700/70'
                }`}
              >
                <span>⚔️ Misiones de Hoy</span>
              </button>

              <button
                onClick={() => {
                  sounds.playCoin();
                  onSelectKidsTab('armory');
                }}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl font-black text-xs sm:text-sm transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  kidsTab === 'armory'
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/30 scale-102'
                    : 'bg-slate-800/90 hover:bg-slate-700 text-slate-300 border border-slate-700/70'
                }`}
              >
                <span>🛡️ Armería RPG</span>
              </button>

              <button
                onClick={() => {
                  sounds.playPurchase();
                  onOpenStore();
                }}
                className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/40 text-amber-300 font-bold text-xs sm:text-sm transition-all hover:scale-105 cursor-pointer shadow-sm shadow-amber-500/10 whitespace-nowrap shrink-0"
              >
                <span>🏪 Tienda</span>
              </button>

              <button
                onClick={() => {
                  sounds.playCoin();
                  onOpenBadges();
                }}
                className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-purple-500/15 hover:bg-purple-500/25 border border-purple-500/40 text-purple-300 font-bold text-xs sm:text-sm transition-all hover:scale-105 cursor-pointer shadow-sm shadow-purple-500/10 whitespace-nowrap shrink-0"
              >
                <span>🏆 Medallas</span>
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-indigo-300 flex items-center gap-1.5">
                <UserCheck className="w-4 h-4 text-indigo-400" /> Modo Comandante (Padres)
              </span>
            </div>
          )}

          {/* Game HUD Status Bar (Vidas, Racha, Monedas, Sonido, Vista Padres) */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            {/* Daily Hearts / Shield */}
            <div 
              title="Escudo Diario: Conserva tus 3 vidas para ganar el Bono de Día Perfecto (+50 XP)"
              className="flex items-center gap-1 bg-rose-950/40 border border-rose-500/30 px-2 py-1.5 rounded-xl"
            >
              {[1, 2, 3].map((heartIndex) => {
                const hasHeart = heartIndex <= (activeHero?.dailyHearts ?? 3);
                return (
                  <span 
                    key={heartIndex} 
                    className={`text-sm sm:text-base transition-all transform ${hasHeart ? 'animate-heart-beat' : 'opacity-25 grayscale scale-90'}`}
                  >
                    {hasHeart ? '❤️' : '💔'}
                  </span>
                );
              })}
            </div>

            {/* Streak Flame */}
            <div 
              title={`Racha Actual: ${activeHero?.currentStreak ?? 0} días seguidos. Multiplicador: ${streakInfo.label}`}
              className="flex items-center gap-1 bg-orange-950/40 border border-orange-500/30 px-2.5 py-1.5 rounded-xl text-orange-400 font-extrabold text-xs sm:text-sm"
            >
              <Flame className="w-3.5 h-3.5 text-orange-500 fill-orange-500 animate-bounce" />
              <span>{activeHero?.currentStreak ?? 0}</span>
              <span className="text-[10px] hidden sm:inline-block px-1 py-0.2 rounded bg-orange-500/20 text-orange-300">
                {streakInfo.mult}x
              </span>
            </div>

            {/* Gold Coins Button -> Opens Store */}
            <button
              onClick={() => {
                sounds.playPurchase();
                onOpenStore();
              }}
              title="Ver Tienda de Recompensas"
              className="flex items-center gap-1 bg-amber-950/40 hover:bg-amber-900/50 border border-amber-500/40 px-2.5 py-1.5 rounded-xl text-amber-300 font-extrabold text-xs sm:text-sm transition-all hover:scale-105 shadow-sm shadow-amber-500/20 cursor-pointer"
            >
              <Coins className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
              <span>{activeHero?.coins ?? 0}</span>
              <span className="text-[10px] text-amber-400/80 ml-0.5">🪙</span>
            </button>

            {/* Sound Toggle */}
            <button
              onClick={onToggleSound}
              title={soundEnabled ? 'Silenciar Efectos de Sonido' : 'Activar Sonidos'}
              className="p-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition-all cursor-pointer"
            >
              {soundEnabled ? <Volume2 className="w-3.5 h-3.5 text-emerald-400" /> : <VolumeX className="w-3.5 h-3.5 text-slate-500" />}
            </button>

            {/* Mode Switcher: Kids View vs Parents View */}
            <button
              onClick={onToggleParentMode}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                isParentMode
                  ? 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-500/30'
                  : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700'
              }`}
            >
              {isParentMode ? (
                <>
                  <Gamepad2 className="w-3.5 h-3.5 text-amber-300" />
                  <span>Volver a Niños</span>
                </>
              ) : (
                <>
                  <UserCheck className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Vista Padres</span>
                  {pendingApprovalsCount > 0 && (
                    <span className="px-1.5 py-0.5 rounded-full bg-amber-500 text-slate-950 text-[10px] font-black animate-pulse shadow-sm shadow-amber-500/40">
                      {pendingApprovalsCount}
                    </span>
                  )}
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
