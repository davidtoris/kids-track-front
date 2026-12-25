'use client';

import React, { useState } from 'react';
import { RewardItem, RedemptionRecord, RewardCategory } from '../types';
import { Check, X, Plus, Coins, Clock, ShoppingBag, Pencil, Trash2, Gift } from 'lucide-react';
import { sounds } from '../utils/sound';

interface ParentRewardsManagerProps {
  rewards: RewardItem[];
  redemptions: RedemptionRecord[];
  onApproveRedemption: (redemptionId: string) => void;
  onRejectRedemption: (redemptionId: string) => void;
  onAddReward: (reward: RewardItem) => void;
  onUpdateReward?: (reward: RewardItem) => void;
  onDeleteReward?: (rewardId: string) => void;
}

export const ParentRewardsManager: React.FC<ParentRewardsManagerProps> = ({
  rewards,
  redemptions,
  onApproveRedemption,
  onRejectRedemption,
  onAddReward,
  onUpdateReward,
  onDeleteReward,
}) => {
  const [showModal, setShowModal] = useState<boolean>(false);
  const [modalMode, setModalMode] = useState<'create' | 'edit'>('create');
  const [rewardBeingEdited, setRewardBeingEdited] = useState<RewardItem | null>(null);

  const [title, setTitle] = useState<string>('');
  const [description, setDescription] = useState<string>('');
  const [coinCost, setCoinCost] = useState<number>(4);
  const [category, setCategory] = useState<RewardCategory>('treat');

  const pendingRedemptions = redemptions.filter((r) => r.status === 'pending');

  const handleOpenCreate = () => {
    setModalMode('create');
    setRewardBeingEdited(null);
    setTitle('');
    setDescription('');
    setCoinCost(4);
    setCategory('treat');
    setShowModal(true);
  };

  const handleOpenEdit = (reward: RewardItem) => {
    setModalMode('edit');
    setRewardBeingEdited(reward);
    setTitle(reward.title);
    setDescription(reward.description);
    setCoinCost(reward.coinCost);
    setCategory(reward.category);
    setShowModal(true);
  };

  const handleDelete = (reward: RewardItem) => {
    if (confirm(`¿Estás seguro de eliminar el premio "${reward.title}" de la tienda familiar?`)) {
      sounds.playTrash();
      onDeleteReward?.(reward.id);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    if (modalMode === 'edit' && rewardBeingEdited) {
      const updated: RewardItem = {
        ...rewardBeingEdited,
        title: title.trim(),
        description: description.trim(),
        coinCost: Math.max(1, Number(coinCost) || 1),
        category,
        icon: category === 'treat' ? 'IceCream' : category === 'gaming' ? 'Gamepad2' : category === 'outing' ? 'Car' : 'Ticket',
      };
      onUpdateReward?.(updated);
    } else {
      const newReward: RewardItem = {
        id: `reward-${Date.now()}`,
        title: title.trim(),
        description: description.trim(),
        coinCost: Math.max(1, Number(coinCost) || 1),
        icon: category === 'treat' ? 'IceCream' : category === 'gaming' ? 'Gamepad2' : category === 'outing' ? 'Car' : 'Ticket',
        category,
      };
      onAddReward(newReward);
    }

    setShowModal(false);
  };

  return (
    <div className="space-y-6">
      {/* Pending Redemptions Queue */}
      <div className="glass-panel rounded-3xl p-5 border border-amber-500/30 space-y-3">
        <div className="flex items-center justify-between">
          <h4 className="text-base font-black text-white flex items-center gap-2">
            <Clock className="w-5 h-5 text-amber-400" />
            <span>Solicitudes de Canje Pendientes</span>
            <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
              {pendingRedemptions.length} en espera
            </span>
          </h4>
        </div>

        {pendingRedemptions.length === 0 ? (
          <p className="text-xs text-slate-400 py-3">No hay canjes pendientes. ¡Tus héroes están ahorrando monedas!</p>
        ) : (
          <div className="space-y-2.5">
            {pendingRedemptions.map((red) => (
              <div
                key={red.id}
                className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-700/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-extrabold text-white text-sm">{red.rewardTitle}</span>
                    <span className="text-amber-400 font-bold">({red.coinCost} 🪙)</span>
                  </div>
                  <p className="text-slate-400 mt-0.5">
                    Solicitado por <strong className="text-indigo-300">{red.childName}</strong>
                  </p>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-auto">
                  <button
                    onClick={() => {
                      sounds.playCoin();
                      onApproveRedemption(red.id);
                    }}
                    className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black flex items-center gap-1.5 transition-all cursor-pointer"
                  >
                    <Check className="w-4 h-4" />
                    <span>Aprobar y Entregar</span>
                  </button>
                  <button
                    onClick={() => onRejectRedemption(red.id)}
                    className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-rose-400 font-bold flex items-center gap-1 transition-all cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                    <span>Rechazar y Devolver 🪙</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Rewards Catalog */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h4 className="text-base font-black text-white flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-indigo-400" />
            <span>Premios Disponibles en la Tienda</span>
            <span className="text-xs font-bold text-slate-400">({rewards.length} premios)</span>
          </h4>
          <button
            onClick={handleOpenCreate}
            className="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer shadow-md shadow-indigo-500/25"
          >
            <Plus className="w-4 h-4" />
            <span>Agregar Premio</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {rewards.map((rew) => (
            <div
              key={rew.id}
              className="p-4 rounded-2xl glass-panel border border-slate-700/60 flex items-center justify-between gap-3 group hover:border-indigo-500/40 transition-all"
            >
              <div className="min-w-0 flex-1">
                <span className="font-extrabold text-sm text-white block truncate group-hover:text-amber-300 transition-colors">
                  {rew.title}
                </span>
                <span className="text-xs text-slate-400 block line-clamp-1 mt-0.5">
                  {rew.description}
                </span>
                <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-md bg-slate-800 text-slate-400 border border-slate-700 mt-1.5 inline-block">
                  {rew.category === 'treat' ? 'Antojo' : rew.category === 'gaming' ? 'Videojuegos' : rew.category === 'outing' ? 'Paseo' : 'Privilegio'}
                </span>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <span className="text-xs font-black text-amber-300 px-2.5 py-1 rounded-xl bg-amber-500/20 border border-amber-500/30">
                  {rew.coinCost} 🪙
                </span>

                {/* Edit Button */}
                {onUpdateReward && (
                  <button
                    onClick={() => handleOpenEdit(rew)}
                    title="Editar premio"
                    className="p-2 rounded-xl bg-slate-800 hover:bg-indigo-600/30 text-slate-400 hover:text-indigo-300 border border-slate-700/80 transition-all cursor-pointer"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                  </button>
                )}

                {/* Delete Button */}
                {onDeleteReward && (
                  <button
                    onClick={() => handleDelete(rew)}
                    title="Eliminar premio"
                    className="p-2 rounded-xl bg-slate-800 hover:bg-rose-950/60 text-slate-400 hover:text-rose-300 border border-slate-700/80 transition-all cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add / Edit Reward Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
          <form onSubmit={handleSubmit} className="w-full max-w-md glass-panel rounded-3xl p-6 border border-slate-700 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-700/60 pb-3">
              <h4 className="text-base font-black text-white flex items-center gap-2">
                <Gift className="w-5 h-5 text-amber-400" />
                <span>{modalMode === 'edit' ? 'Editar Premio' : 'Nuevo Premio para la Tienda'}</span>
              </h4>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-400 block mb-1">Título del Premio</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Ej. 🎟️ Tarde de Cine y Palomitas"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-400 block mb-1">Descripción</label>
              <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Ej. Entrada al cine con combo de palomitas"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-slate-400 block mb-1">Costo en Monedas 🪙</label>
                <input
                  type="number"
                  min="1"
                  required
                  value={coinCost}
                  onChange={(e) => setCoinCost(Math.max(1, Number(e.target.value)))}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm font-black focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-400 block mb-1">Categoría</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as RewardCategory)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs font-bold focus:outline-none focus:border-indigo-500"
                >
                  <option value="treat">Antojo / Dulce</option>
                  <option value="gaming">Videojuegos</option>
                  <option value="privilege">Privilegio Especial</option>
                  <option value="outing">Paseo / Salida</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end gap-2.5 pt-3 border-t border-slate-700/60">
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold transition-all cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white text-xs font-black shadow-md shadow-indigo-500/25 transition-all cursor-pointer"
              >
                {modalMode === 'edit' ? 'Guardar Cambios' : 'Crear Premio'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
