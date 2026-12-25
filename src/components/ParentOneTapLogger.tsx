'use client';

import React, { useState } from 'react';
import { ChildHero, HabitRule, TransactionLog } from '../types';
import { sounds } from '../utils/sound';
import { triggerConfetti } from '../utils/confetti';
import { calculateEffectiveCoins } from '../utils/storage';
import { 
  Zap, 
  HeartCrack, 
  Sparkles, 
  Check, 
  PlusCircle, 
  ShieldAlert, 
  Send,
  BookOpen,
  Utensils,
  Smile,
  ShieldCheck,
  Feather
} from 'lucide-react';

interface ParentOneTapLoggerProps {
  heroes: ChildHero[];
  habits: HabitRule[];
  onLogHabit: (childId: string, habit: HabitRule, customNote?: string) => void;
  onLogCustom: (childId: string, title: string, xpDelta: number, coinDelta: number, heartDelta: number, note?: string) => void;
}

export const ParentOneTapLogger: React.FC<ParentOneTapLoggerProps> = ({
  heroes,
  habits,
  onLogHabit,
  onLogCustom,
}) => {
  const [selectedChildId, setSelectedChildId] = useState<string>(heroes[0]?.id || '');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Custom log inputs
  const [showCustomModal, setShowCustomModal] = useState<boolean>(false);
  const [customTitle, setCustomTitle] = useState<string>('');
  const [customXp, setCustomXp] = useState<number>(30);
  const [customCoins, setCustomCoins] = useState<number>(5);
  const [customHeart, setCustomHeart] = useState<number>(0);
  const [customNote, setCustomNote] = useState<string>('');

  const selectedHero = heroes.find((h) => h.id === selectedChildId) || heroes[0];

  const positiveHabits = habits.filter((h) => h.type === 'positive');
  const slipHabits = habits.filter((h) => h.type === 'slip');

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 2800);
  };

  const handlePositiveTap = (habit: HabitRule) => {
    sounds.playQuestComplete();
    sounds.playCoin();
    triggerConfetti({ count: 40, type: 'rainbow' });
    onLogHabit(selectedHero.id, habit);
    showToast(`✨ + ${habit.xpValue} XP y +${habit.coinValue} 🪙 anotados a ${selectedHero.name}!`);
  };

  const handleSlipTap = (habit: HabitRule) => {
    sounds.playHeartLost();
    onLogHabit(selectedHero.id, habit);
    showToast(`⚠️ Desliz registrado: ${selectedHero.name} perdió 1 ❤️ de escudo diario.`);
  };

  const handleQuickRestoreHeart = () => {
    sounds.playCoin();
    triggerConfetti({ count: 35, type: 'gold' });
    onLogCustom(selectedHero.id, '🩹 Corrección: Vida Devuelta', 0, 0, 1, 'Error de registro corregido por los padres');
    showToast(`🩹 Se le devolvió 1 ❤️ a ${selectedHero.name} (${Math.min(3, selectedHero.dailyHearts + 1)}/3 vidas)`);
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customTitle.trim()) return;

    if (customHeart < 0) {
      sounds.playHeartLost();
    } else {
      sounds.playCoin();
      triggerConfetti({ count: 35, type: 'gold' });
    }

    onLogCustom(selectedHero.id, customTitle, customXp, customCoins, customHeart, customNote);
    showToast(`Evento personalizado registrado para ${selectedHero.name}`);
    setShowCustomModal(false);
    setCustomTitle('');
    setCustomNote('');
  };

  return (
    <div className="space-y-6">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="p-3.5 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-extrabold text-sm shadow-xl flex items-center justify-between animate-in slide-in-from-top-4 duration-200">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-300" />
            <span>{toastMessage}</span>
          </div>
          <Check className="w-5 h-5" />
        </div>
      )}

      {/* Child Switcher Tabs for Parents */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-3xl bg-slate-800/80 border border-slate-700/60">
        <div>
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Registrando acción para:</span>
          <div className="flex items-center gap-2 mt-1">
            <h3 className="text-xl font-black text-white">{selectedHero.name}</h3>
            <span className="text-xs text-slate-400">({selectedHero.title})</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {heroes.map((hero) => {
            const isSel = hero.id === selectedHero.id;
            return (
              <button
                key={hero.id}
                onClick={() => setSelectedChildId(hero.id)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-2xl text-xs sm:text-sm font-black transition-all cursor-pointer ${
                  isSel
                    ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/25 scale-102'
                    : 'bg-slate-900/60 hover:bg-slate-700/60 text-slate-300 border border-slate-700/60'
                }`}
              >
                <span>{hero.archetype === 'knight' ? '🛡️' : hero.archetype === 'monster' ? '🐉' : hero.archetype === 'wizard' ? '🧙' : '⚡'}</span>
                <span>{hero.name}</span>
                <span className="text-rose-400 font-bold ml-1">
                  {'❤️'.repeat(hero.dailyHearts) + '🤍'.repeat(Math.max(0, 3 - hero.dailyHearts))}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Escudo Diario Status & Quick Restore */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 px-5 rounded-2xl bg-slate-900/80 border border-slate-700/70">
        <div className="flex items-center gap-3">
          <span className="text-xs font-black uppercase tracking-wider text-slate-400">
            Escudo de {selectedHero.name}:
          </span>
          <div className="flex items-center gap-1 text-base">
            {Array.from({ length: 3 }).map((_, i) => (
              <span key={i} className={i < selectedHero.dailyHearts ? 'text-rose-500' : 'text-slate-600 opacity-40'}>
                {i < selectedHero.dailyHearts ? '❤️' : '🤍'}
              </span>
            ))}
          </div>
          <span className="text-xs font-bold text-slate-300">
            {selectedHero.dailyHearts === 3 ? '¡Escudo completo (3/3)!' : `${selectedHero.dailyHearts}/3 vidas disponibles`}
          </span>
        </div>

        {selectedHero.dailyHearts < 3 && (
          <button
            onClick={handleQuickRestoreHeart}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-rose-600/30 to-amber-600/30 hover:from-rose-600/50 hover:to-amber-600/50 text-rose-200 border border-rose-500/50 text-xs font-black flex items-center justify-center gap-1.5 transition-all active:scale-95 cursor-pointer shadow-md shadow-rose-500/10"
          >
            <span>🩹 Regresar 1 Vida (+1 ❤️)</span>
            <span className="text-[10px] text-amber-300 font-bold hidden sm:inline">(Si fue error)</span>
          </button>
        )}
      </div>

      {/* Positive Quick Actions Grid */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h4 className="text-sm font-black text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
            <Zap className="w-4 h-4 fill-emerald-400 text-emerald-400" /> Aciertos y Responsabilidad (+XP / +🪙)
          </h4>
          <span className="text-xs text-slate-400">1 Solo Clic para registrar al instante</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {positiveHabits.map((habit) => {
            const { coins: effectiveCoins, isFaded } = calculateEffectiveCoins(habit, selectedHero.level);

            return (
              <button
                key={habit.id}
                onClick={() => handlePositiveTap(habit)}
                className="p-3.5 rounded-2xl bg-emerald-950/20 hover:bg-emerald-900/30 border border-emerald-500/30 hover:border-emerald-500/60 transition-all text-left flex items-start justify-between gap-3 group active:scale-97 cursor-pointer"
              >
                <div className="flex-1 min-w-0">
                  <span className="text-sm font-extrabold text-white group-hover:text-emerald-300 block truncate">
                    {habit.title}
                  </span>
                  <span className="text-xs text-slate-400 block truncate mt-0.5">
                    {habit.description}
                  </span>
                </div>
                <div className="flex flex-col items-end shrink-0">
                  <span className="text-xs font-black text-emerald-400">+{habit.xpValue} XP</span>
                  {effectiveCoins > 0 ? (
                    <span className="text-[11px] font-bold text-amber-300">+{effectiveCoins} 🪙</span>
                  ) : isFaded ? (
                    <span className="text-[10px] font-extrabold text-indigo-300 bg-indigo-500/20 px-1.5 py-0.5 rounded-md border border-indigo-500/30 mt-0.5">
                      ✨ Dominado
                    </span>
                  ) : (
                    <span className="text-[10px] font-bold text-slate-400 mt-0.5">0 🪙</span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Slips / Heart-Loss Grid */}
      <div className="space-y-3 pt-2">
        <div className="flex items-center justify-between">
          <h4 className="text-sm font-black text-rose-400 uppercase tracking-wider flex items-center gap-1.5">
            <HeartCrack className="w-4 h-4 fill-rose-400 text-rose-400" /> Deslices y Berrinches (-1 ❤️ de Escudo Diario)
          </h4>
          <span className="text-xs text-slate-400">No resta XP; enseña a cuidar su escudo</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-3">
          {slipHabits.map((habit) => (
            <button
              key={habit.id}
              onClick={() => handleSlipTap(habit)}
              className="p-3.5 rounded-2xl bg-rose-950/20 hover:bg-rose-900/30 border border-rose-500/30 hover:border-rose-500/60 transition-all text-left flex items-start justify-between gap-3 group active:scale-97 cursor-pointer"
            >
              <div className="flex-1 min-w-0">
                <span className="text-sm font-extrabold text-white group-hover:text-rose-300 block truncate">
                  {habit.title}
                </span>
                <span className="text-xs text-slate-400 block truncate mt-0.5">
                  {habit.description}
                </span>
              </div>
              <div className="flex items-center gap-1 shrink-0 px-2.5 py-1 rounded-xl bg-rose-500/20 text-rose-300 border border-rose-500/30 text-xs font-black">
                <span>-1 ❤️</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Custom Event Button */}
      <div className="pt-2 flex justify-end">
        <button
          onClick={() => setShowCustomModal(true)}
          className="px-4 py-2.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-indigo-300 border border-indigo-500/40 text-xs sm:text-sm font-bold flex items-center gap-2 transition-all cursor-pointer"
        >
          <PlusCircle className="w-4 h-4 text-indigo-400" />
          <span>Registrar Evento Personalizado o Especial</span>
        </button>
      </div>

      {/* Modal for Custom Event */}
      {showCustomModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <form
            onSubmit={handleCustomSubmit}
            className="w-full max-w-md glass-panel rounded-3xl p-6 border border-slate-700/70 shadow-2xl space-y-4"
          >
            <h4 className="text-lg font-black text-white">
              Nuevo Evento para {selectedHero.name}
            </h4>

            <div>
              <label className="text-xs font-bold text-slate-400 block mb-1">Título de la acción</label>
              <input
                type="text"
                required
                value={customTitle}
                onChange={(e) => setCustomTitle(e.target.value)}
                placeholder="Ej. Compartió su juguete favorito sin que se lo pidieran"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="text-xs font-bold text-slate-400 block mb-1">XP</label>
                <input
                  type="number"
                  value={customXp}
                  onChange={(e) => setCustomXp(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-400 block mb-1">Monedas 🪙</label>
                <input
                  type="number"
                  value={customCoins}
                  onChange={(e) => setCustomCoins(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-400 block mb-1">Vidas ❤️</label>
                <select
                  value={customHeart}
                  onChange={(e) => setCustomHeart(Number(e.target.value))}
                  className="w-full px-2 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm"
                >
                  <option value={0}>0 (Sin cambio)</option>
                  <option value={-1}>-1 Corazón</option>
                  <option value={1}>+1 Restaurar</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-400 block mb-1">Nota adicional (opcional)</label>
              <input
                type="text"
                value={customNote}
                onChange={(e) => setCustomNote(e.target.value)}
                placeholder="Ej. Muy buena actitud en casa de los abuelos"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm"
              />
            </div>

            <div className="flex justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setShowCustomModal(false)}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-black shadow-md shadow-indigo-500/25"
              >
                Guardar Evento
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
