'use client';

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
  CheckCircle, 
  IceCream, 
  Gamepad2, 
  Film, 
  Ticket, 
  UtensilsCrossed, 
  BookMarked,
  AlertCircle,
  Radio,
  BookOpen,
  Swords,
  Heart,
  Tent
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

  const filteredRewards = activeCategory === 'all'
    ? rewards
    : rewards.filter((r) => r.category === activeCategory);

  const heroRedemptions = redemptions.filter((r) => r.childId === activeHero.id);

  const renderIcon = (iconName: string) => {
    const props = { className: 'w-7 h-7 text-amber-400' };
    switch (iconName) {
      case 'Radio': return <Radio {...props} className="w-7 h-7 text-cyan-400" />;
      case 'BookOpen': return <BookOpen {...props} className="w-7 h-7 text-blue-400" />;
      case 'Swords': return <Swords {...props} className="w-7 h-7 text-red-400" />;
      case 'Heart': return <Heart {...props} className="w-7 h-7 text-rose-400 fill-rose-500/20" />;
      case 'Clock': return <Clock {...props} className="w-7 h-7 text-amber-400" />;
      case 'Tent': return <Tent {...props} className="w-7 h-7 text-emerald-400" />;
      case 'IceCream': return <IceCream {...props} className="w-7 h-7 text-pink-400" />;
      case 'Gamepad2': return <Gamepad2 {...props} className="w-7 h-7 text-indigo-400" />;
      case 'Film': return <Film {...props} className="w-7 h-7 text-rose-400" />;
      case 'Ticket': return <Ticket {...props} className="w-7 h-7 text-emerald-400" />;
      case 'UtensilsCrossed': return <UtensilsCrossed {...props} className="w-7 h-7 text-orange-400" />;
      case 'BookMarked': return <BookMarked {...props} className="w-7 h-7 text-sky-400" />;
      default: return <Sparkles {...props} />;
    }
  };

  const handleRedeem = (reward: RewardItem) => {
    if (activeHero.coins < reward.coinCost) return;
    sounds.playPurchase();
    triggerConfetti({ count: 60, type: 'gold' });
    onRedeemReward(reward);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl max-h-[90vh] glass-panel rounded-3xl border border-amber-500/30 shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-slate-700/60 flex items-center justify-between bg-gradient-to-r from-amber-950/40 via-slate-900 to-slate-900">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
              <ShoppingBag className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-black text-white flex items-center gap-2">
                <span>Tienda de Recompensas</span>
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
                  Premios Reales
                </span>
              </h3>
              <p className="text-xs text-slate-400">Canjea tus monedas de oro por premios acordados con tus papás.</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Child Coins Indicator */}
            <div className="flex items-center gap-1.5 bg-amber-500/20 border border-amber-500/40 px-3 py-1.5 rounded-xl text-amber-300 font-black text-sm">
              <Coins className="w-4 h-4 fill-amber-400 text-amber-400" />
              <span>{activeHero.coins} 🪙</span>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-all cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Categories Bar */}
        <div className="px-6 py-3 border-b border-slate-800/80 bg-slate-900/60 flex items-center gap-2 overflow-x-auto scrollbar-none">
          {[
            { id: 'all', label: '🌟 Todos los Premios' },
            { id: 'treat', label: '🍦 Antojos y Helados' },
            { id: 'gaming', label: '🎮 Videojuegos' },
            { id: 'privilege', label: '🎬 Privilegios y Noches de Cine' },
            { id: 'outing', label: '🎡 Paseos Especiales' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-3 py-1 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                activeCategory === cat.id
                  ? 'bg-amber-500 text-slate-950 font-black shadow-sm'
                  : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {/* Rewards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {filteredRewards.map((reward) => {
              const canAfford = activeHero.coins >= reward.coinCost;
              const missingCoins = reward.coinCost - activeHero.coins;

              return (
                <div
                  key={reward.id}
                  className="rounded-2xl p-4 bg-slate-800/60 border border-slate-700/60 hover:border-amber-500/40 transition-all flex flex-col justify-between space-y-3"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-slate-900/90 border border-slate-700 flex items-center justify-center shrink-0">
                      {renderIcon(reward.icon)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-extrabold text-white truncate">
                        {reward.title}
                      </h4>
                      <p className="text-xs text-slate-400 line-clamp-2 mt-0.5">
                        {reward.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-slate-700/40">
                    <div className="flex items-center gap-1 font-black text-amber-300 text-sm">
                      <span>{reward.coinCost}</span>
                      <Coins className="w-4 h-4 fill-amber-400 text-amber-400" />
                    </div>

                    <button
                      onClick={() => handleRedeem(reward)}
                      disabled={!canAfford}
                      className={`px-3 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer ${
                        canAfford
                          ? 'bg-gradient-to-r from-amber-500 to-rose-500 hover:from-amber-400 hover:to-rose-400 text-white shadow-md shadow-amber-500/20 active:scale-95'
                          : 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700/50'
                      }`}
                    >
                      {canAfford ? '¡Canjear Premio!' : `Faltan ${missingCoins} 🪙`}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Pending Redemptions Section */}
          {heroRedemptions.length > 0 && (
            <div className="pt-4 border-t border-slate-700/60">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-amber-400" /> Mis Canjes Solicitados
              </h4>
              <div className="space-y-2">
                {heroRedemptions.map((redemption) => (
                  <div
                    key={redemption.id}
                    className="flex items-center justify-between p-3 rounded-xl bg-slate-900/60 border border-slate-800 text-xs"
                  >
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-white">{redemption.rewardTitle}</span>
                      <span className="text-slate-400">({redemption.coinCost} 🪙)</span>
                    </div>

                    <div>
                      {redemption.status === 'pending' && (
                        <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 text-[11px] font-bold">
                          ⏳ En espera de mamá/papá
                        </span>
                      )}
                      {redemption.status === 'approved' && (
                        <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[11px] font-bold">
                          ✅ ¡Aprobado para entrega!
                        </span>
                      )}
                      {redemption.status === 'delivered' && (
                        <span className="px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-[11px] font-bold">
                          🎉 ¡Entregado y disfrutado!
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
