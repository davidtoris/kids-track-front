'use client';

import React, { useState } from 'react';
import { HabitRule, HabitCategory } from '../types';
import { getCategoryLabel } from '../utils/categoryLabels';
import { Plus, Trash2, Edit2, X } from 'lucide-react';
import { sounds } from '../utils/sound';

interface ParentHabitManagerProps {
  habits: HabitRule[];
  onAddHabit: (habit: HabitRule) => void;
  onUpdateHabit?: (habit: HabitRule) => void;
  onDeleteHabit: (habitId: string) => void;
}

export const ParentHabitManager: React.FC<ParentHabitManagerProps> = ({
  habits,
  onAddHabit,
  onUpdateHabit,
  onDeleteHabit,
}) => {
  const [showModal, setShowModal] = useState<boolean>(false);
  const [editingHabit, setEditingHabit] = useState<HabitRule | null>(null);

  const [title, setTitle] = useState<string>('');
  const [description, setDescription] = useState<string>('');
  const [category, setCategory] = useState<HabitCategory>('home');
  const [type, setType] = useState<'positive' | 'slip'>('positive');
  const [xpValue, setXpValue] = useState<number>(35);
  const [coinValue, setCoinValue] = useState<number>(7);
  const [heartCost, setHeartCost] = useState<number>(1);

  const handleOpenCreate = () => {
    sounds.playCoin();
    setEditingHabit(null);
    setTitle('');
    setDescription('');
    setCategory('home');
    setType('positive');
    setXpValue(35);
    setCoinValue(7);
    setHeartCost(1);
    setShowModal(true);
  };

  const handleOpenEdit = (habit: HabitRule) => {
    sounds.playCoin();
    setEditingHabit(habit);
    setTitle(habit.title);
    setDescription(habit.description);
    setCategory(habit.category);
    setType(habit.type);
    setXpValue(habit.xpValue);
    setCoinValue(habit.coinValue);
    setHeartCost(habit.heartCost || 1);
    setShowModal(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    if (editingHabit) {
      const updated: HabitRule = {
        ...editingHabit,
        title: title.trim(),
        description: description.trim(),
        category,
        type,
        xpValue: type === 'positive' ? Number(xpValue) || 0 : 0,
        coinValue: type === 'positive' ? Number(coinValue) || 0 : 0,
        heartCost: type === 'slip' ? Number(heartCost) || 1 : 0,
        icon: category === 'school' ? 'BookOpen' : category === 'emotional' ? 'Feather' : 'Sparkles',
      };
      if (onUpdateHabit) {
        onUpdateHabit(updated);
      }
      sounds.playCoin();
    } else {
      const newHabit: HabitRule = {
        id: `habit-custom-${Date.now()}`,
        title: title.trim(),
        description: description.trim(),
        category,
        type,
        xpValue: type === 'positive' ? Number(xpValue) || 0 : 0,
        coinValue: type === 'positive' ? Number(coinValue) || 0 : 0,
        heartCost: type === 'slip' ? Number(heartCost) || 1 : 0,
        icon: category === 'school' ? 'BookOpen' : category === 'emotional' ? 'Feather' : 'Sparkles',
        frequency: 'daily',
        targetPerDay: 1,
        difficulty: 'medium',
      };
      onAddHabit(newHabit);
      sounds.playQuestComplete();
    }

    setShowModal(false);
    setEditingHabit(null);
    setTitle('');
    setDescription('');
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h4 className="text-lg font-black text-white">Catálogo de Hábitos y Reglas Familiares</h4>
          <p className="text-xs text-slate-400">Configura las misiones diarias, recompensas y costos de escudo.</p>
        </div>
        <button
          onClick={handleOpenCreate}
          className="px-4 py-2 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs sm:text-sm flex items-center gap-1.5 transition-all cursor-pointer self-start sm:self-auto shadow-md shadow-indigo-600/30"
        >
          <Plus className="w-4 h-4" />
          <span>Crear Nueva Regla / Misión</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {habits.map((habit) => (
          <div
            key={habit.id}
            className="p-4 rounded-2xl glass-panel border border-slate-700/60 flex items-start justify-between gap-3 hover:border-slate-600 transition-colors"
          >
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1 flex-wrap">
                <span className="font-extrabold text-sm text-white truncate">{habit.title}</span>
                <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-full border ${
                  habit.type === 'positive'
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                    : 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                }`}>
                  {habit.type === 'positive' ? 'Acierto' : 'Desliz'}
                </span>
              </div>
              <p className="text-xs text-slate-400 line-clamp-2">{habit.description || 'Sin descripción adicional'}</p>
              <div className="flex items-center gap-2 mt-2.5">
                {habit.type === 'positive' ? (
                  <>
                    <span className="text-[11px] font-bold text-emerald-400">+{habit.xpValue} XP</span>
                    <span className="text-[11px] font-bold text-amber-300">+{habit.coinValue} 🪙</span>
                  </>
                ) : (
                  <span className="text-[11px] font-bold text-rose-400">Cuesta {habit.heartCost} ❤️</span>
                )}
                <span className="text-[10px] text-[#5C341A] ml-auto font-bold px-2 py-0.5 rounded-md bg-[#EFE4CE] border border-[#D4BF99]">
                  {getCategoryLabel(habit.category)}
                </span>
              </div>
            </div>

            {/* Action buttons: Edit and Delete */}
            <div className="flex items-center gap-1 shrink-0">
              <button
                onClick={() => handleOpenEdit(habit)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-300 hover:bg-indigo-500/10 transition-all cursor-pointer border border-transparent hover:border-indigo-500/30"
                title="Editar regla"
              >
                <Edit2 className="w-4 h-4" />
              </button>
              <button
                onClick={() => onDeleteHabit(habit.id)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-all cursor-pointer border border-transparent hover:border-rose-500/30"
                title="Eliminar regla"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Create / Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
          <form onSubmit={handleSubmit} className="w-full max-w-md glass-panel rounded-3xl p-6 border border-indigo-500/40 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-1 border-b border-slate-700/60">
              <h4 className="text-lg font-black text-white flex items-center gap-2">
                <span>{editingHabit ? '✏️ Editar Regla o Hábito' : '✨ Nueva Regla Familiar'}</span>
              </h4>
              <button
                type="button"
                onClick={() => {
                  setShowModal(false);
                  setEditingHabit(null);
                }}
                className="p-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-300 block mb-1">Título de la Misión</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Ej. Guardar los zapatos al llegar a casa"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 focus:border-indigo-500 focus:outline-none text-white text-sm"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-300 block mb-1">Descripción / Instrucciones</label>
              <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Ej. Colocarlos en el zapatero de la entrada"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 focus:border-indigo-500 focus:outline-none text-white text-sm"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">Categoría</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as HabitCategory)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs font-bold"
                >
                  <option value="home">Hogar y Orden</option>
                  <option value="school">Escuela y Estudio</option>
                  <option value="emotional">Emocional / Zen</option>
                  <option value="routine">Rutinas Diarias</option>
                  <option value="health">Salud e Higiene</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">Tipo de Regla</label>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value as 'positive' | 'slip')}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs font-bold"
                >
                  <option value="positive">Acierto (+XP / +🪙)</option>
                  <option value="slip">Desliz (-1 ❤️ Escudo)</option>
                </select>
              </div>
            </div>

            {type === 'positive' ? (
              <div className="space-y-2">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-bold text-slate-300 block mb-1">XP Ganada ⭐</label>
                    <input
                      type="number"
                      min="1"
                      value={xpValue}
                      onChange={(e) => setXpValue(Number(e.target.value))}
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-300 block mb-1">Monedas 🪙 (Simbólicas)</label>
                    <input
                      type="number"
                      min="0"
                      max="10"
                      value={coinValue}
                      onChange={(e) => setCoinValue(Number(e.target.value))}
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm"
                    />
                  </div>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-900/90 border border-amber-500/20 text-[11px] text-slate-300 space-y-1">
                  <p className="font-bold text-amber-300 flex items-center gap-1">
                    <span>💡 Guía de Economía Simbólica:</span>
                  </p>
                  <p className="text-slate-400">
                    • <strong className="text-slate-200">0 🪙:</strong> Responsabilidad básica (dientes, cama, mochila, cuarto). Da XP para subir de nivel pero no monetiza lo que es su deber.
                  </p>
                  <p className="text-slate-400">
                    • <strong className="text-slate-200">1 🪙:</strong> Esfuerzo y colaboración (tarea escolar a tiempo, ayudar con la mesa).
                  </p>
                  <p className="text-slate-400">
                    • <strong className="text-slate-200">2-3 🪙:</strong> Regulación emocional (calma, respirar ante frustración) o iniciativa voluntaria propia.
                  </p>
                </div>
              </div>
            ) : (
              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">Pérdida de Corazones ❤️</label>
                <input
                  type="number"
                  min="1"
                  max="3"
                  value={heartCost || 1}
                  onChange={(e) => setHeartCost(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm"
                />
              </div>
            )}

            <div className="flex justify-end gap-2.5 pt-3 border-t border-slate-700/60">
              <button
                type="button"
                onClick={() => {
                  setShowModal(false);
                  setEditingHabit(null);
                }}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:opacity-90 text-white text-xs font-black shadow-lg shadow-indigo-600/30 cursor-pointer"
              >
                {editingHabit ? 'Guardar Cambios' : 'Crear Regla'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
