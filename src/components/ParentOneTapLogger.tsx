import React, { useState } from 'react';
import { ChildHero, HabitRule } from '../types';
import { sounds } from '../utils/sound';
import { triggerConfetti } from '../utils/confetti';
import { calculateEffectiveCoins } from '../utils/storage';
import { getHeroPortraitIllustration } from '../data/heroEvolutionData';
import { getCategoryLabel, HABIT_CATEGORY_OPTIONS } from '../utils/categoryLabels';
import {
  Zap,
  HeartCrack,
  Sparkles,
  Check,
  PlusCircle,
  Search,
  RotateCcw,
} from 'lucide-react';

interface ParentOneTapLoggerProps {
  heroes: ChildHero[];
  habits: HabitRule[];
  onLogHabit: (childId: string, habit: HabitRule, customNote?: string) => void;
  onLogCustom: (
    childId: string,
    title: string,
    xpDelta: number,
    coinDelta: number,
    heartDelta: number,
    note?: string
  ) => void;
}

export const ParentOneTapLogger: React.FC<ParentOneTapLoggerProps> = ({
  heroes,
  habits,
  onLogHabit,
  onLogCustom,
}) => {
  const [selectedChildId, setSelectedChildId] = useState<string>(heroes[0]?.id || '');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Modal de evento personalizado
  const [showCustomModal, setShowCustomModal] = useState<boolean>(false);
  const [customTitle, setCustomTitle] = useState<string>('');
  const [customXp, setCustomXp] = useState<number>(30);
  const [customCoins, setCustomCoins] = useState<number>(5);
  const [customHeart, setCustomHeart] = useState<number>(0);
  const [customNote, setCustomNote] = useState<string>('');

  const selectedHero = heroes.find((h) => h.id === selectedChildId) || heroes[0];
  if (!selectedHero) return null;

  const positiveHabits = habits.filter((h) => h.type === 'positive');
  const filteredPositiveHabits = positiveHabits.filter((h) => {
    if (selectedCategory !== 'all' && h.category !== selectedCategory) return false;
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      return (
        h.title.toLowerCase().includes(q) ||
        h.description.toLowerCase().includes(q) ||
        getCategoryLabel(h.category).toLowerCase().includes(q)
      );
    }
    return true;
  });

  const slipHabits = habits.filter((h) => h.type === 'slip');

  // Solo mostrar categorías que realmente tienen hábitos positivos
  const availableCategories = HABIT_CATEGORY_OPTIONS.filter(
    (opt) => opt.id === 'all' || positiveHabits.some((h) => h.category === opt.id)
  );

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 2800);
  };

  const handlePositiveTap = (habit: HabitRule) => {
    sounds.playQuestComplete();
    sounds.playCoin();
    triggerConfetti({ count: 40, type: 'gold' });
    onLogHabit(selectedHero.id, habit);
    showToast(`+${habit.xpValue} XP y +${habit.coinValue} Oro anotados a ${selectedHero.name}`);
  };

  const handleSlipTap = (habit: HabitRule) => {
    sounds.playHeartLost();
    onLogHabit(selectedHero.id, habit);
    showToast(`Desliz registrado: ${selectedHero.name} perdió 1 vida`);
  };

  const handleQuickRestoreHeart = () => {
    sounds.playCoin();
    triggerConfetti({ count: 30, type: 'gold' });
    onLogCustom(
      selectedHero.id,
      'Corrección: Vida devuelta',
      0,
      0,
      1,
      'Vida restaurada desde Modo Padres'
    );
    showToast(
      `Vida devuelta a ${selectedHero.name} (${Math.min(3, selectedHero.dailyHearts + 1)}/3)`
    );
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
    showToast(`Evento registrado para ${selectedHero.name}`);
    setShowCustomModal(false);
    setCustomTitle('');
    setCustomNote('');
  };

  return (
    <div className="space-y-5">
      {/* Notificación cálida */}
      {toastMessage && (
        <div className="p-3.5 rounded-2xl bg-[#3E773B] border-2 border-[#264A23] text-[#FFFBF2] font-extrabold text-xs sm:text-sm shadow-md flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#FDE68A]" />
            <span>{toastMessage}</span>
          </div>
          <Check className="w-4 h-4" />
        </div>
      )}

      {/* Encabezado + Selector de Héroes con insignias ilustradas */}
      <div className="parchment-panel rounded-2xl p-4 space-y-3.5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-black text-[#362216] flex items-center gap-2">
              <Zap className="w-5 h-5 text-[#C67C23]" />
              <span>Registro Rápido</span>
            </h3>
            <p className="text-xs text-[#644836]">
              Elige a un niño y toca una actividad para acreditarla al instante.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowCustomModal(true)}
            className="self-start sm:self-auto px-3.5 py-2 rounded-xl bg-[#FAF1DE] hover:bg-[#EFE1C2] text-[#5C341A] border-[1.5px] border-[#B89768] text-xs font-black inline-flex items-center gap-1.5 cursor-pointer transition-colors"
          >
            <PlusCircle className="w-4 h-4 text-[#7A4B2A]" />
            <span>Evento personalizado</span>
          </button>
        </div>

        {/* Insignias de Héroes (retrato ilustrado + corazones) */}
        <div className="flex items-center gap-2 flex-wrap">
          {heroes.map((hero) => {
            const isSel = hero.id === selectedHero.id;
            const portraitSrc = getHeroPortraitIllustration(hero);
            return (
              <button
                key={hero.id}
                type="button"
                onClick={() => setSelectedChildId(hero.id)}
                className={`flex items-center gap-2.5 pl-1.5 pr-3.5 py-1.5 rounded-full border-2 transition-all cursor-pointer ${
                  isSel
                    ? 'bg-[#7A4B2A] border-[#4A2812] text-[#FFFBF2] shadow-sm'
                    : 'bg-[#FAF1DE] hover:bg-[#EFE1C2] border-[#C8AE82] text-[#362216]'
                }`}
              >
                <img
                  src={portraitSrc}
                  alt={hero.name}
                  className="w-8 h-8 rounded-full object-cover border-2 border-[#E6C792] bg-[#FDF8EC] shrink-0"
                />
                <div className="text-left leading-tight">
                  <div className="text-xs font-black">{hero.name}</div>
                  <div className="text-[10px] tracking-tighter">
                    {'❤️'.repeat(hero.dailyHearts)}
                    <span className="opacity-35">{'🤍'.repeat(Math.max(0, 3 - hero.dailyHearts))}</span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Barra compacta de Escudo y Corregir vida */}
        <div className="pt-3 border-t border-[#E6D5B8] flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-2.5 text-xs">
            <span className="font-black text-[#5C341A]">Escudo de {selectedHero.name}:</span>
            <span className="text-sm tracking-wide">
              {'❤️'.repeat(selectedHero.dailyHearts)}
              <span className="opacity-35">
                {'🤍'.repeat(Math.max(0, 3 - selectedHero.dailyHearts))}
              </span>
            </span>
            <span className="font-bold text-[#644836]">
              ({selectedHero.dailyHearts}/3 vidas)
            </span>
          </div>

          {selectedHero.dailyHearts < 3 && (
            <button
              type="button"
              onClick={handleQuickRestoreHeart}
              className="px-3 py-1.5 rounded-xl bg-[#FBE8E4] hover:bg-[#F5D3CC] text-[#8F2D20] border border-[#DCA195] text-xs font-black inline-flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Corregir vida (+1 ❤️)</span>
            </button>
          )}
        </div>
      </div>

      {/* SECCIÓN 1: ACIERTOS (con filtro por categoría y buscador) */}
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <h4 className="text-sm font-black text-[#245323] flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#3E773B]" />
            <span>Aciertos y Misiones</span>
            <span className="px-2 py-0.5 rounded-full bg-[#DCECD5] text-[#245323] border border-[#9BC294] text-[11px] font-black">
              {filteredPositiveHabits.length}
            </span>
          </h4>

          <div className="flex items-center gap-2 flex-wrap">
            <div className="flex items-center gap-1 flex-wrap">
              {availableCategories.map((cat) => {
                const isActive = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-black border transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#7A4B2A] text-[#FFFBF2] border-[#4A2812]'
                        : 'bg-[#FDF8EC] hover:bg-[#EFE1C2] text-[#5C341A] border-[#D3BE97]'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-[#8C6D53]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar..."
                className="pl-7 pr-2.5 py-1 rounded-lg bg-[#FDF8EC] border border-[#D3BE97] text-xs text-[#362216] w-32 sm:w-40 focus:outline-none focus:border-[#7A4B2A]"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {filteredPositiveHabits.map((habit) => {
            const { coins: effectiveCoins } = calculateEffectiveCoins(habit, selectedHero.level);

            return (
              <button
                key={habit.id}
                type="button"
                onClick={() => handlePositiveTap(habit)}
                className="p-3.5 rounded-2xl bg-[#FDF8EC] hover:bg-[#EEF6EC] border-[1.5px] border-[#C8AE82] hover:border-[#3E773B] transition-all text-left flex items-start justify-between gap-2.5 group active:scale-[0.98] cursor-pointer shadow-xs"
              >
                <div className="flex-1 min-w-0">
                  <span className="text-[13.5px] font-black text-[#2F1E14] group-hover:text-[#245323] block truncate">
                    {habit.title}
                  </span>
                  <span className="text-[11px] text-[#644836] block truncate mt-0.5">
                    {habit.description}
                  </span>
                  <span className="inline-block mt-1.5 text-[10px] font-bold px-2 py-0.5 rounded-md bg-[#EFE4CE] text-[#5C341A]">
                    {getCategoryLabel(habit.category)}
                  </span>
                </div>

                <div className="flex flex-col items-end gap-1 shrink-0">
                  <span className="text-[11px] font-black px-2 py-0.5 rounded-md bg-[#E1EFE0] text-[#245323] border border-[#BFD8BC]">
                    +{habit.xpValue} XP
                  </span>
                  {effectiveCoins > 0 && (
                    <span className="text-[10.5px] font-extrabold px-2 py-0.5 rounded-md bg-[#F8EBC7] text-[#8A5416] border border-[#E5CC8E]">
                      +{effectiveCoins} Oro
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* DIVISOR CLARO ENTRE ACIERTOS Y DESLICES */}
      <div className="border-t-2 border-dashed border-[#D3BE97] pt-4 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h4 className="text-sm font-black text-[#8F2D20] flex items-center gap-2">
            <HeartCrack className="w-4 h-4 text-[#B94A38]" />
            <span>Deslices</span>
            <span className="px-2 py-0.5 rounded-full bg-[#FBE8E4] text-[#8F2D20] border border-[#DCA195] text-[11px] font-black">
              {slipHabits.length}
            </span>
          </h4>
          <span className="text-[11px] font-bold text-[#7A5E48]">Resta 1 corazón del escudo</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {slipHabits.map((habit) => (
            <button
              key={habit.id}
              type="button"
              onClick={() => handleSlipTap(habit)}
              className="p-3.5 rounded-2xl bg-[#FDF5F3] hover:bg-[#FBE8E4] border-[1.5px] border-[#E3B5AB] hover:border-[#B94A38] transition-all text-left flex items-center justify-between gap-3 active:scale-[0.98] cursor-pointer shadow-xs"
            >
              <div className="flex-1 min-w-0">
                <span className="text-[13.5px] font-black text-[#4A1C15] block truncate">
                  {habit.title}
                </span>
                <span className="text-[11px] text-[#7A443B] block truncate mt-0.5">
                  {habit.description}
                </span>
              </div>
              <span className="shrink-0 px-2.5 py-1 rounded-xl bg-[#B94A38] text-[#FFFBF2] text-xs font-black">
                -1 ❤️
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Modal de Evento Personalizado en piel de pergamino */}
      {showCustomModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2A180D]/65 backdrop-blur-xs">
          <form
            onSubmit={handleCustomSubmit}
            className="w-full max-w-md parchment-panel-strong rounded-3xl p-6 space-y-4"
          >
            <h4 className="text-lg font-black text-[#362216]">
              Nuevo evento para {selectedHero.name}
            </h4>

            <div>
              <label className="text-xs font-extrabold text-[#5C341A] block mb-1">
                Título de la acción
              </label>
              <input
                type="text"
                required
                value={customTitle}
                onChange={(e) => setCustomTitle(e.target.value)}
                placeholder="Ej. Compartió su juguete sin que se lo pidieran"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF1DE] border border-[#C8AE82] text-[#362216] text-sm focus:outline-none focus:border-[#7A4B2A]"
              />
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="text-xs font-extrabold text-[#5C341A] block mb-1">XP</label>
                <input
                  type="number"
                  value={customXp}
                  onChange={(e) => setCustomXp(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl bg-[#FAF1DE] border border-[#C8AE82] text-[#362216] text-sm"
                />
              </div>
              <div>
                <label className="text-xs font-extrabold text-[#5C341A] block mb-1">Oro</label>
                <input
                  type="number"
                  value={customCoins}
                  onChange={(e) => setCustomCoins(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl bg-[#FAF1DE] border border-[#C8AE82] text-[#362216] text-sm"
                />
              </div>
              <div>
                <label className="text-xs font-extrabold text-[#5C341A] block mb-1">Vidas</label>
                <select
                  value={customHeart}
                  onChange={(e) => setCustomHeart(Number(e.target.value))}
                  className="w-full px-2 py-2 rounded-xl bg-[#FAF1DE] border border-[#C8AE82] text-[#362216] text-sm"
                >
                  <option value={0}>Sin cambio</option>
                  <option value={-1}>Deshacer (-1 ♥)</option>
                  <option value={1}>Corregir (+1 ♥)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-xs font-extrabold text-[#5C341A] block mb-1">
                Nota (opcional)
              </label>
              <input
                type="text"
                value={customNote}
                onChange={(e) => setCustomNote(e.target.value)}
                placeholder="Ej. Muy buena actitud en casa de los abuelos"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF1DE] border border-[#C8AE82] text-[#362216] text-sm"
              />
            </div>

            <div className="flex justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setShowCustomModal(false)}
                className="px-4 py-2 rounded-xl bg-[#EFE4CE] hover:bg-[#E2D1B3] text-[#5C341A] text-xs font-bold cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl btn-rpg-forest text-xs font-black cursor-pointer"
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
