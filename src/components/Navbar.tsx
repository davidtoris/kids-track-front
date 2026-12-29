import React from 'react';
import { ChildHero } from '../types';
import { sounds } from '../utils/sound';
import {
  Flame,
  Volume2,
  VolumeX,
  UserCheck,
  Gamepad2,
  Plus,
  Swords,
  Shield,
  Store,
  Award,
} from 'lucide-react';
import { getStreakMultiplier } from '../utils/storage';
import { getHeroColorFilter, getHeroPortraitIllustration } from '../data/heroEvolutionData';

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
  const xpPercent = activeHero
    ? Math.min(100, Math.round((activeHero.currentXp / Math.max(1, activeHero.xpToNextLevel)) * 100))
    : 0;

  return (
    <header className="sticky top-0 z-40 w-full wood-header text-[#FFFBF2]">
      {/* ROW 1: Darker Carved Oak Upper Strip */}
      <div className="pwa-header-safe pb-2 px-3 sm:px-6 bg-[#3D200E]/25">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2.5">
          {/* Crested Shield Brand */}
          <div className="flex items-center gap-2.5 shrink-0">
            <div className="relative w-9 h-10 flex items-center justify-center shrink-0">
              <svg viewBox="0 0 40 44" className="w-full h-full drop-shadow-[0_2px_2px_rgba(30,14,4,0.55)]">
                <path
                  d="M20 2 L37 8 V21 C37 32 29 39 20 42 C11 39 3 32 3 21 V8 Z"
                  fill="url(#hqShieldGrad)"
                  stroke="#E5B96F"
                  strokeWidth="2.4"
                />
                <defs>
                  <linearGradient id="hqShieldGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#9A6030" />
                    <stop offset="100%" stopColor="#633818" />
                  </linearGradient>
                </defs>
              </svg>
              <span className="absolute inset-0 flex items-center justify-center text-[13px] font-black text-[#FFF7E0] tracking-tight pt-0.5">
                HQ
              </span>
            </div>

            <div>
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="font-black text-[15px] sm:text-lg tracking-tight text-[#FFFBF2] drop-shadow-[0_1px_1px_rgba(40,18,6,0.7)]">
                  HeroQuest <span className="text-[#F8DDA4]">Kids</span>
                </span>
                <span className="text-[9px] uppercase font-black tracking-wider px-2 py-0.5 rounded-full bg-[#6A4C82]/85 text-[#F6ECFF] border border-[#9E7EC0]/50">
                  RPG Hábitos
                </span>
                {isBackendConnected ? (
                  <span
                    title="Conectado a PostgreSQL (Neon DB)"
                    className="text-[9px] font-extrabold px-2 py-0.5 rounded-full bg-[#3A6838]/90 text-[#E5F7E3] border border-[#72B06B]/60 flex items-center gap-1"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#9AE68F]" />
                    Neon DB
                  </span>
                ) : (
                  <span
                    title="Modo local (sin conexión al backend)"
                    className="text-[9px] font-extrabold px-2 py-0.5 rounded-full bg-[#7A4B1A] text-[#FDE68A] border border-[#D99B43]/60 flex items-center gap-1"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#F5B942]" />
                    Local
                  </span>
                )}
              </div>
              <p className="text-[10.5px] text-[#E9D4B4]/90 hidden sm:block leading-tight">
                Aventuras, Responsabilidad y Recompensas Reales
              </p>
            </div>
          </div>

          {/* Hero Selector Pills with Illustrated Circular Portraits */}
          <div className="flex items-center justify-start gap-1.5 overflow-x-auto scrollbar-none max-w-full py-0.5">
            {heroes.map((hero) => {
              const isActive = activeHero ? hero.id === activeHero.id : false;
              const portraitSrc = getHeroPortraitIllustration(hero);
              const colorFilter = getHeroColorFilter(hero.avatar?.colorScheme);

              return (
                <button
                  key={hero.id}
                  onClick={() => {
                    sounds.playCoin();
                    onSelectHero(hero.id);
                  }}
                  className={`flex items-center gap-1.5 pl-1 pr-3 py-0.5 rounded-full text-xs sm:text-[13px] font-extrabold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#FDF6E4] text-[#3A2314] border-2 border-[#D49746] shadow-[0_2px_0_#6B3F1A]'
                      : 'bg-[#4C2A14]/80 hover:bg-[#5F361B] text-[#F5E4C8] border border-[#8E5D36]/60'
                  }`}
                >
                  <img
                    src={portraitSrc}
                    alt={hero.name}
                    className={`w-6 h-6 rounded-full object-cover shrink-0 border ${
                      isActive ? 'border-[#A66A2C]' : 'border-[#C89B65]/70'
                    }`}
                    style={{ filter: colorFilter }}
                  />
                  <span>{hero.name}</span>
                  <span
                    className={`text-[10px] font-bold ${
                      isActive ? 'text-[#8C5A2B]' : 'text-[#D6B892]'
                    }`}
                  >
                    Nv.{hero.level}
                  </span>
                </button>
              );
            })}

            <button
              onClick={() => {
                sounds.playCoin();
                onCreateHero();
              }}
              title="Crear un nuevo Héroe / Niño"
              className="flex items-center gap-1 px-3 py-1 rounded-full text-xs font-black btn-rpg-plum whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Nuevo</span>
            </button>
          </div>

          {/* Level Medallion & Leafy Vine XP Track */}
          {activeHero && (
            <div className="hidden md:flex items-center gap-2 shrink-0">
              <div className="relative w-10 h-10 flex items-center justify-center">
                <svg viewBox="0 0 44 44" className="w-full h-full drop-shadow-[0_2px_2px_rgba(30,14,4,0.55)]">
                  <polygon
                    points="22,2 38,10 40,26 22,42 4,26 6,10"
                    fill="url(#lvlGold)"
                    stroke="#5B3314"
                    strokeWidth="2.4"
                  />
                  <defs>
                    <linearGradient id="lvlGold" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#F5C76B" />
                      <stop offset="100%" stopColor="#B87620" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center leading-none">
                  <span className="text-[7px] font-black uppercase text-[#5C2D0A]">NV</span>
                  <span className="text-sm font-black text-[#3A1B05]">{activeHero.level}</span>
                </div>
              </div>

              <div className="w-36 relative">
                <div className="flex justify-between text-[10px] font-extrabold text-[#F5E4C8] mb-0.5 px-0.5">
                  <span className="text-[#F8DDA4]">XP</span>
                  <span>
                    {activeHero.currentXp} / {activeHero.xpToNextLevel} XP
                  </span>
                </div>
                <div className="w-full h-3 bg-[#3E210E] rounded-full overflow-hidden border border-[#2C1507] p-[2px] shadow-inner">
                  <div
                    className="h-full bg-gradient-to-r from-[#579448] via-[#74B35E] to-[#98CF7A] rounded-full transition-all duration-500"
                    style={{ width: `${Math.max(6, xpPercent)}%` }}
                  />
                </div>
                {/* Decorative Storybook Leafy Sprig */}
                <svg
                  viewBox="0 0 48 16"
                  className="w-11 h-4 -mt-1.5 ml-1 pointer-events-none opacity-90"
                  fill="none"
                >
                  <path d="M2 10 Q 18 14, 42 5" stroke="#5E8C49" strokeWidth="1.8" strokeLinecap="round" />
                  <ellipse cx="14" cy="11" rx="4.5" ry="2.2" transform="rotate(-18 14 11)" fill="#7AB35E" stroke="#3D632E" strokeWidth="0.8" />
                  <ellipse cx="26" cy="9" rx="4" ry="2" transform="rotate(14 26 9)" fill="#88BF6B" stroke="#3D632E" strokeWidth="0.8" />
                  <ellipse cx="37" cy="6" rx="3.5" ry="1.8" transform="rotate(-12 37 6)" fill="#7AB35E" stroke="#3D632E" strokeWidth="0.8" />
                </svg>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ROW 2: Warm Carved Wood Navigation Bar + Stitched Seam */}
      <div className="px-3 sm:px-6 pt-2 pb-2 border-t border-[#A77447]/45">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          {/* Navigation Pills */}
          {!isParentMode && onSelectKidsTab ? (
            <div className="flex items-center gap-2 overflow-x-auto scrollbar-none max-w-full py-0.5">
              <button
                onClick={() => {
                  sounds.playCoin();
                  onSelectKidsTab('quests');
                }}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg font-black text-xs sm:text-[13px] transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  kidsTab === 'quests'
                    ? 'btn-rpg-amber'
                    : 'btn-rpg-wood opacity-95 hover:opacity-100'
                }`}
              >
                <Swords className="w-3.5 h-3.5" />
                <span>Misiones de Hoy</span>
              </button>

              <button
                onClick={() => {
                  sounds.playCoin();
                  onSelectKidsTab('armory');
                }}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg font-black text-xs sm:text-[13px] transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  kidsTab === 'armory'
                    ? 'btn-rpg-amber'
                    : 'btn-rpg-wood opacity-95 hover:opacity-100'
                }`}
              >
                <Shield className="w-3.5 h-3.5" />
                <span>Armería RPG</span>
              </button>

              <button
                onClick={() => {
                  sounds.playPurchase();
                  onOpenStore();
                }}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg font-black text-xs sm:text-[13px] cursor-pointer whitespace-nowrap shrink-0 btn-rpg-gold"
              >
                <Store className="w-3.5 h-3.5" />
                <span>Tienda</span>
              </button>

              <button
                onClick={() => {
                  sounds.playCoin();
                  onOpenBadges();
                }}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg font-black text-xs sm:text-[13px] cursor-pointer whitespace-nowrap shrink-0 btn-rpg-plum"
              >
                <Award className="w-3.5 h-3.5" />
                <span>Medallas</span>
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <span className="text-xs font-extrabold text-[#F8DDA4] flex items-center gap-1.5">
                <UserCheck className="w-4 h-4" /> Modo Comandante (Padres)
              </span>
            </div>
          )}

          {/* Right Recessed Wood HUD */}
          <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
            {/* Hearts */}
            <div
              title="Escudo Diario: Conserva tus 3 vidas para ganar el Bono de Día Perfecto"
              className="flex items-center gap-1 wood-tray px-2.5 py-1 rounded-full"
            >
              {[1, 2, 3].map((heartIndex) => {
                const hasHeart = heartIndex <= (activeHero?.dailyHearts ?? 3);
                return (
                  <span
                    key={heartIndex}
                    className={`text-sm leading-none transition-all ${
                      hasHeart ? 'animate-heart-beat' : 'opacity-30 grayscale'
                    }`}
                  >
                    {hasHeart ? '❤️' : '🖤'}
                  </span>
                );
              })}
            </div>

            {/* Streak */}
            <div
              title={`Racha Actual: ${activeHero?.currentStreak ?? 0} días. Multiplicador: ${streakInfo.label}`}
              className="flex items-center gap-1 wood-tray px-2.5 py-1 rounded-full text-[#F6D399] font-black text-xs"
            >
              <Flame className="w-3.5 h-3.5 text-[#E8822E] fill-[#E8822E]" />
              <span>{activeHero?.currentStreak ?? 0}</span>
              <span className="text-[10px] text-[#E6BC7B]">{streakInfo.mult}x</span>
            </div>

            {/* Coins */}
            <button
              onClick={() => {
                sounds.playPurchase();
                onOpenStore();
              }}
              title="Ver Tienda de Recompensas"
              className="flex items-center gap-1 wood-tray hover:brightness-110 px-2.5 py-1 rounded-full text-[#F8DDA4] font-black text-xs transition-all cursor-pointer"
            >
              <span>🪙</span>
              <span>{activeHero?.coins ?? 0}</span>
            </button>

            {/* Circular Wood Sound Button */}
            <button
              onClick={onToggleSound}
              title={soundEnabled ? 'Silenciar Sonidos' : 'Activar Sonidos'}
              className="w-8 h-8 rounded-full btn-rpg-wood flex items-center justify-center cursor-pointer"
            >
              {soundEnabled ? (
                <Volume2 className="w-3.5 h-3.5 text-[#FFF4D6]" />
              ) : (
                <VolumeX className="w-3.5 h-3.5 text-[#D8B994]" />
              )}
            </button>

            {/* Vista Padres */}
            <button
              onClick={onToggleParentMode}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-black btn-rpg-plum cursor-pointer whitespace-nowrap"
            >
              {isParentMode ? (
                <>
                  <Gamepad2 className="w-3.5 h-3.5 text-[#F8DDA4]" />
                  <span>Volver a Niños</span>
                </>
              ) : (
                <>
                  <UserCheck className="w-3.5 h-3.5 text-[#E9D5FF]" />
                  <span>Vista Padres</span>
                  {pendingApprovalsCount > 0 && (
                    <span className="px-1.5 py-0.2 rounded-full bg-[#E2A246] text-[#3A2314] text-[10px] font-black border border-[#6E4010]">
                      {pendingApprovalsCount}
                    </span>
                  )}
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Fine Stitched Leather/Wood Bottom Seam */}
      <div className="wood-stitch-seam mx-3 mb-1 opacity-70" />
    </header>
  );
};
