import React from 'react';
import { BadgeItem, ChildHero } from '../types';
import {
  X,
  Trophy,
  Sparkles,
  Lock,
  Flame,
  Crown,
  Coins,
  Shield,
  GraduationCap,
  Feather,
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
    switch (iconName) {
      case 'Shield':
        return <Shield className="w-7 h-7 text-[#D97706]" />;
      case 'GraduationCap':
        return <GraduationCap className="w-7 h-7 text-[#2D6A9F]" />;
      case 'Feather':
        return <Feather className="w-7 h-7 text-[#2E7D32]" />;
      case 'Flame':
        return <Flame className="w-7 h-7 text-[#C0563B]" />;
      case 'Crown':
        return <Crown className="w-7 h-7 text-[#D97706]" />;
      case 'Coins':
        return <Coins className="w-7 h-7 text-[#B45309]" />;
      default:
        return <Sparkles className="w-7 h-7 text-[#6D4C9E]" />;
    }
  };

  const getRarityBadge = (rarity: string) => {
    switch (rarity) {
      case 'legendary':
        return (
          <span className="text-[10px] uppercase font-black px-2 py-0.5 rounded-full bg-[#D97706] text-[#FFFBF2]">
            Legendario
          </span>
        );
      case 'epic':
        return (
          <span className="text-[10px] uppercase font-black px-2 py-0.5 rounded-full bg-[#6D4C9E] text-[#FFFBF2]">
            Épico
          </span>
        );
      case 'rare':
        return (
          <span className="text-[10px] uppercase font-black px-2 py-0.5 rounded-full bg-[#2D6A9F] text-[#FFFBF2]">
            Raro
          </span>
        );
      default:
        return (
          <span className="text-[10px] uppercase font-black px-2 py-0.5 rounded-full bg-[#7A4B2A] text-[#FFFBF2]">
            Común
          </span>
        );
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2C180B]/70 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] parchment-panel-strong rounded-3xl flex flex-col overflow-hidden text-[#3E2723]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Wood Header */}
        <div className="p-4 sm:p-5 wood-header text-[#FFFBF2] flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-[#6D4C9E] border-2 border-[#3A245B] flex items-center justify-center text-[#FDE68A] shrink-0">
              <Trophy className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-black flex items-center gap-2 flex-wrap">
                <span>Sala de Trofeos e Insignias</span>
                <span className="text-xs font-extrabold px-2.5 py-0.5 rounded-full bg-[#5C341A] text-[#FDE68A] border border-[#9A643A]">
                  {activeHero.unlockedBadgeIds.length} / {badges.length}
                </span>
              </h3>
              <p className="text-xs text-[#E9D5B5]">
                Demuestra tus virtudes y desbloquea condecoraciones de honor.
              </p>
            </div>
          </div>

          <button onClick={onClose} className="p-2 rounded-xl btn-rpg-wood cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Badges Grid */}
        <div className="p-5 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-3.5 flex-1 bg-[#EFE4CE]">
          {badges.map((badge) => {
            const isUnlocked = activeHero.unlockedBadgeIds.includes(badge.id);

            return (
              <div
                key={badge.id}
                className={`rounded-2xl p-4 border-2 transition-all flex items-start gap-3.5 ${
                  isUnlocked
                    ? 'bg-[#FFFBF2] border-[#8C5A2B] shadow-[0_3px_0_#D8BE99]'
                    : 'bg-[#F3E9D4] border-[#C8A97E] opacity-75'
                }`}
              >
                <div
                  className={`w-13 h-13 rounded-xl flex items-center justify-center shrink-0 border-2 ${
                    isUnlocked
                      ? 'bg-[#FFF3D1] border-[#D97706]'
                      : 'bg-[#E6D5B8] border-[#BFA582]'
                  }`}
                >
                  {isUnlocked ? renderBadgeIcon(badge.icon) : <Lock className="w-6 h-6 text-[#7A6142]" />}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <h4 className="text-sm font-black text-[#3E2723] truncate">
                      {badge.title}
                    </h4>
                    {getRarityBadge(badge.rarity)}
                  </div>
                  <p className="text-xs text-[#6D4C41] line-clamp-2 mb-2">
                    {badge.description}
                  </p>

                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-extrabold text-[#2E7D32]">
                      +{badge.xpReward} XP
                    </span>
                    <span className="text-[10px] font-extrabold text-[#B45309]">
                      +{badge.coinReward} 🪙
                    </span>
                    {isUnlocked ? (
                      <span className="text-[10px] font-black text-[#2E7D32] ml-auto">
                        ✨ ¡Desbloqueado!
                      </span>
                    ) : (
                      <span className="text-[10px] font-bold text-[#8D6E63] ml-auto">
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
