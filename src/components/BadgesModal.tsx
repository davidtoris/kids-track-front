'use client';

import React from 'react';
import { BadgeItem, ChildHero } from '../types';
import { 
  X, 
  Trophy, 
  Award, 
  Sparkles, 
  Lock, 
  Flame, 
  Crown, 
  Coins, 
  Shield, 
  GraduationCap, 
  Feather 
} from 'lucide-react';

interface BadgesModalProps {
  isOpen: boolean;
  onClose: () => void;
  badges: BadgeItem[];
  activeHero: ChildHero;
}

export const BadgesModal: React.FC<BadgesModalProps> = ({
  isOpen,
  onClose,
  badges,
  activeHero,
}) => {
  if (!isOpen) return null;

  const renderBadgeIcon = (iconName: string) => {
    const props = { className: 'w-7 h-7' };
    switch (iconName) {
      case 'Shield': return <Shield {...props} className="w-7 h-7 text-amber-400" />;
      case 'GraduationCap': return <GraduationCap {...props} className="w-7 h-7 text-blue-400" />;
      case 'Feather': return <Feather {...props} className="w-7 h-7 text-emerald-400" />;
      case 'Flame': return <Flame {...props} className="w-7 h-7 text-orange-400" />;
      case 'Crown': return <Crown {...props} className="w-7 h-7 text-yellow-300" />;
      case 'Coins': return <Coins {...props} className="w-7 h-7 text-amber-300" />;
      default: return <Sparkles {...props} className="w-7 h-7 text-indigo-400" />;
    }
  };

  const getRarityBadge = (rarity: string) => {
    switch (rarity) {
      case 'legendary':
        return <span className="text-[10px] uppercase font-black px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40">Legendario</span>;
      case 'epic':
        return <span className="text-[10px] uppercase font-black px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40">Épico</span>;
      case 'rare':
        return <span className="text-[10px] uppercase font-black px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/40">Raro</span>;
      default:
        return <span className="text-[10px] uppercase font-black px-2 py-0.5 rounded-full bg-slate-700 text-slate-300 border border-slate-600">Común</span>;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl max-h-[90vh] glass-panel rounded-3xl border border-indigo-500/30 shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-slate-700/60 flex items-center justify-between bg-gradient-to-r from-indigo-950/50 via-slate-900 to-slate-900">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-indigo-500/20 border border-indigo-500/40 flex items-center justify-center text-indigo-400">
              <Trophy className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-black text-white flex items-center gap-2">
                <span>Sala de Trofeos e Insignias</span>
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                  {activeHero.unlockedBadgeIds.length} / {badges.length} Desbloqueados
                </span>
              </h3>
              <p className="text-xs text-slate-400">Demuestra tus virtudes y desbloquea condecoraciones de honor.</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Badges Grid */}
        <div className="p-6 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-3.5 flex-1">
          {badges.map((badge) => {
            const isUnlocked = activeHero.unlockedBadgeIds.includes(badge.id);

            return (
              <div
                key={badge.id}
                className={`rounded-2xl p-4 border transition-all flex items-start gap-3.5 relative overflow-hidden ${
                  isUnlocked
                    ? 'bg-slate-800/80 border-indigo-500/40 shadow-lg shadow-indigo-500/10'
                    : 'bg-slate-900/40 border-slate-800 opacity-60'
                }`}
              >
                {/* Badge Icon */}
                <div className={`w-13 h-13 rounded-2xl flex items-center justify-center shrink-0 border ${
                  isUnlocked
                    ? 'bg-gradient-to-br from-indigo-900/60 to-purple-900/60 border-indigo-500/50 shadow-md'
                    : 'bg-slate-800/50 border-slate-700 text-slate-500'
                }`}>
                  {isUnlocked ? renderBadgeIcon(badge.icon) : <Lock className="w-6 h-6 text-slate-500" />}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className={`text-sm font-extrabold truncate ${isUnlocked ? 'text-white' : 'text-slate-400'}`}>
                      {badge.title}
                    </h4>
                    {getRarityBadge(badge.rarity)}
                  </div>
                  <p className="text-xs text-slate-400 line-clamp-2 mb-2">
                    {badge.description}
                  </p>

                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold text-emerald-400">
                      +{badge.xpReward} XP
                    </span>
                    <span className="text-[10px] font-bold text-amber-400">
                      +{badge.coinReward} 🪙
                    </span>
                    {isUnlocked ? (
                      <span className="text-[10px] font-black text-emerald-400 ml-auto flex items-center gap-1">
                        ✨ ¡Desbloqueado!
                      </span>
                    ) : (
                      <span className="text-[10px] font-bold text-slate-500 ml-auto flex items-center gap-1">
                        🔒 En progreso
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
