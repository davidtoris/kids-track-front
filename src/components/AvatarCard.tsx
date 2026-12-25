'use client';

import React from 'react';
import { ChildHero, BadgeItem } from '../types';
import { getStreakMultiplier, getLevelRankTitle } from '../utils/storage';
import { AvatarIllustration } from './AvatarIllustration';
import { 
  Shield, 
  Sparkles, 
  Award, 
  Star, 
  Flame, 
  Heart, 
  AlertTriangle, 
  Paintbrush, 
  ShoppingBag 
} from 'lucide-react';

interface AvatarCardProps {
  hero: ChildHero;
  allBadges: BadgeItem[];
  onOpenBadges: () => void;
  onOpenStore: () => void;
  onEditAvatar: () => void;
}

export const AvatarCard: React.FC<AvatarCardProps> = ({
  hero,
  allBadges,
  onOpenBadges,
  onOpenStore,
  onEditAvatar,
}) => {
  const streakInfo = getStreakMultiplier(hero.currentStreak);
  const rankTitle = getLevelRankTitle(hero.level, hero.archetype);
  const xpPercent = Math.min(100, Math.round((hero.currentXp / hero.xpToNextLevel) * 100));

  // Safe avatar config fallback
  const safeAvatar = hero.avatar || {
    archetype: hero.archetype || 'knight',
    colorScheme: 'amber',
    accessory: 'crown',
    expression: 'determined',
  };

  return (
    <div className="glass-panel rounded-3xl p-6 sm:p-7 relative overflow-hidden border border-slate-700/60 shadow-2xl">
      {/* Background ambient lighting */}
      <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-gradient-to-br from-amber-500/10 via-rose-500/10 to-indigo-500/10 blur-2xl pointer-events-none" />

      <div className="flex flex-col md:flex-row items-center gap-6 sm:gap-8 relative z-10">
        {/* Avatar Graphic with Level Badge & Customizer Trigger */}
        <div className="relative flex flex-col items-center">
          <div className="relative p-2 rounded-3xl bg-gradient-to-b from-slate-800/90 to-slate-900/90 border border-slate-700/80 shadow-inner group">
            <AvatarIllustration 
              avatar={safeAvatar} 
              hearts={hero.dailyHearts} 
              size="lg" 
            />

            {/* Quick customize button overlay */}
            <button
              onClick={onEditAvatar}
              title="Personalizar este avatar"
              className="absolute top-2 right-2 p-2 rounded-xl bg-slate-900/80 hover:bg-indigo-600 text-slate-300 hover:text-white border border-slate-700/80 shadow-md transition-all hover:scale-110 cursor-pointer"
            >
              <Paintbrush className="w-3.5 h-3.5" />
            </button>

            {/* Status condition tag */}
            <div className="absolute -bottom-2.5 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
              {hero.dailyHearts === 3 && (
                <span className="flex items-center gap-1 text-[11px] font-extrabold px-3 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-sm backdrop-blur-md">
                  <Sparkles className="w-3 h-3 text-emerald-400" /> ¡Escudo Dorado!
                </span>
              )}
              {hero.dailyHearts === 2 && (
                <span className="flex items-center gap-1 text-[11px] font-extrabold px-3 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-sm backdrop-blur-md">
                  🛡️ Firme y Alerta
                </span>
              )}
              {hero.dailyHearts === 1 && (
                <span className="flex items-center gap-1 text-[11px] font-extrabold px-3 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 shadow-sm backdrop-blur-md animate-pulse">
                  <AlertTriangle className="w-3 h-3 text-rose-400" /> Escudo Agrietado (1❤️)
                </span>
              )}
              {hero.dailyHearts === 0 && (
                <span className="flex items-center gap-1 text-[11px] font-extrabold px-3 py-0.5 rounded-full bg-slate-700 text-slate-300 border border-slate-600 shadow-sm backdrop-blur-md">
                  💤 Sin Escudo (Recarga mañana)
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Hero Details & Progression */}
        <div className="flex-1 w-full text-center md:text-left space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 mb-1">
                <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight flex items-center gap-2">
                  {hero.name}
                </h2>
                <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-500/30 flex items-center gap-1">
                  <Star className="w-3 h-3 fill-amber-400 text-amber-400" /> Nivel {hero.level}
                </span>
                <span className="text-xs text-slate-400 font-semibold px-2.5 py-1 rounded-xl bg-slate-800/80 border border-slate-700/60">
                  {rankTitle}
                </span>
              </div>
              <p className="text-sm text-slate-400 italic">
                &quot;{hero.title}&quot;
              </p>
            </div>

            {/* Quick Action: Customize Hero button */}
            <button
              onClick={onEditAvatar}
              className="flex items-center justify-center gap-2 px-3.5 py-2 rounded-2xl bg-indigo-600/30 hover:bg-indigo-600/50 border border-indigo-400/50 text-indigo-200 hover:text-white font-extrabold text-xs transition-all hover:scale-105 active:scale-95 shadow-md shadow-indigo-500/20 cursor-pointer self-center sm:self-auto shrink-0"
            >
              <Paintbrush className="w-3.5 h-3.5 text-indigo-300" />
              <span>Personalizar Avatar</span>
            </button>
          </div>

          {/* XP Bar Progress */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center text-xs font-bold">
              <span className="text-slate-300 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-emerald-400" /> Experiencia (XP)
              </span>
              <span className="text-emerald-400 font-extrabold">
                {hero.currentXp} / {hero.xpToNextLevel} XP ({xpPercent}%)
              </span>
            </div>
            <div className="w-full h-4 bg-slate-950 rounded-full p-0.5 border border-slate-800 overflow-hidden shadow-inner">
              <div
                className="h-full rounded-full bg-gradient-to-r from-emerald-500 via-teal-400 to-amber-400 transition-all duration-700 ease-out relative"
                style={{ width: `${xpPercent}%` }}
              >
                <div className="absolute inset-0 bg-white/20 animate-pulse" />
              </div>
            </div>
            <div className="flex justify-between text-[11px] text-slate-400">
              <span>Nivel {hero.level}</span>
              <span>Faltan {Math.max(0, hero.xpToNextLevel - hero.currentXp)} XP para Nivel {hero.level + 1} ⭐</span>
            </div>
          </div>

          {/* Stat Badges / Highlights */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
            {/* Daily Hearts */}
            <div className="bg-slate-800/60 rounded-2xl p-2.5 border border-slate-700/50 text-center">
              <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider block">Escudo Diario</span>
              <span className="text-lg font-black text-rose-400 flex items-center justify-center gap-1 mt-0.5">
                {hero.dailyHearts} / 3 <Heart className="w-4 h-4 fill-rose-500 text-rose-500 inline" />
              </span>
            </div>

            {/* Streak */}
            <div className="bg-slate-800/60 rounded-2xl p-2.5 border border-slate-700/50 text-center">
              <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider block">Racha Activa</span>
              <span className="text-lg font-black text-orange-400 flex items-center justify-center gap-1 mt-0.5">
                {hero.currentStreak} días <Flame className="w-4 h-4 fill-orange-500 text-orange-500 inline" />
              </span>
            </div>

            {/* Coins */}
            <div 
              onClick={onOpenStore}
              className="bg-slate-800/60 hover:bg-slate-700/60 rounded-2xl p-2.5 border border-slate-700/50 text-center cursor-pointer transition-all hover:scale-102"
            >
              <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider block">Monedas de Oro</span>
              <span className="text-lg font-black text-amber-300 flex items-center justify-center gap-1 mt-0.5">
                {hero.coins} 🪙
              </span>
            </div>

            {/* Badges Count */}
            <div 
              onClick={onOpenBadges}
              className="bg-slate-800/60 hover:bg-slate-700/60 rounded-2xl p-2.5 border border-slate-700/50 text-center cursor-pointer transition-all hover:scale-102"
            >
              <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider block">Insignias</span>
              <span className="text-lg font-black text-indigo-300 flex items-center justify-center gap-1 mt-0.5">
                {hero.unlockedBadgeIds.length} <Award className="w-4 h-4 text-indigo-400 inline" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
