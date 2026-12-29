import React, { useState } from 'react';
import { RewardItem, ChildHero, RedemptionRecord } from '../types';
import { sounds } from '../utils/sound';
import { triggerConfetti } from '../utils/confetti';
import {
  X,
  Coins,
  ShoppingBag,
  Sparkles,
  Clock,
  IceCream,
  Gamepad2,
  Film,
  Ticket,
  UtensilsCrossed,
  BookMarked,
  Radio,
  BookOpen,
  Swords,
  Heart,
  Tent,
} from 'lucide-react';

interface RewardsStoreModalProps {
  isOpen: boolean;
  onClose: () => void;
  rewards: RewardItem[];
  activeHero: ChildHero;
  redemptions: RedemptionRecord[];
  onRedeemReward: (reward: RewardItem) => void;
}

export const RewardsStoreModal: React.FC<RewardsStoreModalProps> = ({
  isOpen,
  onClose,
  rewards,
  activeHero,
  redemptions,
  onRedeemReward,
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  if (!isOpen) return null;

  const filteredRewards =
    activeCategory === 'all'
      ? rewards
      : rewards.filter((r) => r.category === activeCategory);

  const heroRedemptions = redemptions.filter((r) => r.childId === activeHero.id);

  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case 'Radio':
        return <Radio className="w-6 h-6 text-[#2D6A9F]" />;
      case 'BookOpen':
        return <BookOpen className="w-6 h-6 text-[#3B6B9B]" />;
      case 'Swords':
        return <Swords className="w-6 h-6 text-[#C0563B]" />;
      case 'Heart':
        return <Heart className="w-6 h-6 text-[#C0563B]" />;
      case 'Clock':
        return <Clock className="w-6 h-6 text-[#D97706]" />;
      case 'Tent':
        return <Tent className="w-6 h-6 text-[#2E7D32]" />;
      case 'IceCream':
        return <IceCream className="w-6 h-6 text-[#C0563B]" />;
      case 'Gamepad2':
        return <Gamepad2 className="w-6 h-6 text-[#6D4C9E]" />;
      case 'Film':
        return <Film className="w-6 h-6 text-[#8C5A2B]" />;
      case 'Ticket':
        return <Ticket className="w-6 h-6 text-[#2E7D32]" />;
      case 'UtensilsCrossed':
        return <UtensilsCrossed className="w-6 h-6 text-[#D97706]" />;
      case 'BookMarked':
        return <BookMarked className="w-6 h-6 text-[#2D6A9F]" />;
      default:
        return <Sparkles className="w-6 h-6 text-[#D97706]" />;
    }
  };

  const handleRedeem = (reward: RewardItem) => {
    if (activeHero.coins < reward.coinCost) return;
    sounds.playPurchase();
    triggerConfetti({ count: 60, type: 'gold' });
    onRedeemReward(reward);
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
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-11 h-11 rounded-xl bg-[#D97706] border-2 border-[#4A2812] flex items-center justify-center text-[#FFFBF2] shrink-0 shadow-md">
              <ShoppingBag className="w-6 h-6" />
            </div>
            <div className="min-w-0">
              <h3 className="text-lg sm:text-xl font-black flex items-center gap-2 flex-wrap">
                <span>Tienda de Recompensas</span>
                <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-[#5C341A] text-[#FDE68A] border border-[#9A643A]">
                  Premios Reales
                </span>
              </h3>
              <p className="text-xs text-[#E9D5B5]">
                Canjea tus monedas de oro por premios acordados con tus papás.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div className="flex items-center gap-1.5 wood-tray px-3 py-1.5 rounded-xl text-[#FDE68A] font-black text-sm">
              <Coins className="w-4 h-4 text-[#FDE047]" />
              <span>{activeHero.coins} 🪙</span>
            </div>

            <button onClick={onClose} className="p-2 rounded-xl btn-rpg-wood cursor-pointer">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Categories Bar */}
        <div className="px-5 py-3 border-b-2 border-[#C8A97E] bg-[#F5E8CE] flex items-center gap-2 overflow-x-auto scrollbar-none">
          {[
            { id: 'all', label: '🌟 Todos' },
            { id: 'treat', label: '🍦 Antojos' },
            { id: 'gaming', label: '🎮 Juegos' },
            { id: 'privilege', label: '🎬 Privilegios' },
            { id: 'outing', label: '🎡 Paseos' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-black whitespace-nowrap cursor-pointer border-2 transition-all ${
                activeCategory === cat.id
                  ? 'btn-rpg-amber'
                  : 'bg-[#FFFBF2] hover:bg-[#EFE4CE] text-[#5C341A] border-[#C8A97E]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Body */}
        <div className="p-5 overflow-y-auto space-y-6 flex-1 bg-[#EFE4CE]">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {filteredRewards.map((reward) => {
              const canAfford = activeHero.coins >= reward.coinCost;
              const missingCoins = reward.coinCost - activeHero.coins;

              return (
                <div
                  key={reward.id}
                  className="rounded-2xl p-4 parchment-panel flex flex-col justify-between space-y-3"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-12 h-12 rounded-xl bg-[#F7EEDB] border-2 border-[#C8A97E] flex items-center justify-center shrink-0">
                      {renderIcon(reward.icon)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-black text-[#3E2723] truncate">
                        {reward.title}
                      </h4>
                      <p className="text-xs text-[#6D4C41] line-clamp-2 mt-0.5">
                        {reward.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2.5 border-t border-[#E6D5B8]">
                    <div className="flex items-center gap-1 font-black text-[#92400E] text-sm">
                      <span>{reward.coinCost}</span>
                      <span>🪙</span>
                    </div>

                    <button
                      onClick={() => handleRedeem(reward)}
                      disabled={!canAfford}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-black transition-all ${
                        canAfford
                          ? 'btn-rpg-forest cursor-pointer'
                          : 'bg-[#E6D5B8] text-[#8D6E63] cursor-not-allowed border border-[#C8A97E]'
                      }`}
                    >
                      {canAfford ? '¡Canjear Premio!' : `Faltan ${missingCoins} 🪙`}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {heroRedemptions.length > 0 && (
            <div className="pt-4 border-t-2 border-[#D8BE99]">
              <h4 className="text-xs font-black text-[#5C341A] uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#D97706]" /> Mis Canjes Solicitados
              </h4>
              <div className="space-y-2">
                {heroRedemptions.map((redemption) => (
                  <div
                    key={redemption.id}
                    className="flex items-center justify-between p-3 rounded-xl bg-[#FFFBF2] border border-[#C8A97E] text-xs"
                  >
                    <div className="flex items-center gap-2">
                      <span className="font-black text-[#3E2723]">{redemption.rewardTitle}</span>
                      <span className="text-[#6D4C41] font-bold">({redemption.coinCost} 🪙)</span>
                    </div>

                    <div>
                      {redemption.status === 'pending' && (
                        <span className="px-2.5 py-0.5 rounded-full bg-[#FDEFC8] text-[#92400E] border border-[#E5B769] text-[11px] font-extrabold">
                          ⏳ En espera de mamá/papá
                        </span>
                      )}
                      {redemption.status === 'approved' && (
                        <span className="px-2.5 py-0.5 rounded-full bg-[#DCECD5] text-[#1B5E20] border border-[#9BC28F] text-[11px] font-extrabold">
                          ✅ ¡Aprobado!
                        </span>
                      )}
                      {redemption.status === 'delivered' && (
                        <span className="px-2.5 py-0.5 rounded-full bg-[#EDE4F5] text-[#5B3A8A] border border-[#C6B1DE] text-[11px] font-extrabold">
                          🎉 ¡Entregado!
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
