import React, { useState } from 'react';
import { HabitRule, ChildHero, TransactionLog } from '../types';
import { sounds } from '../utils/sound';
import { triggerConfetti } from '../utils/confetti';
import { getStreakMultiplier, calculateEffectiveCoins } from '../utils/storage';
import {
  BookOpen,
  Briefcase,
  Glasses,
  Utensils,
  Sparkles,
  Bed,
  ShieldCheck,
  Feather,
  Heart,
  Check,
  CheckCircle2,
  Clock,
  Swords,
  HelpCircle,
  X,
} from 'lucide-react';

interface QuestListProps {
  habits: HabitRule[];
  activeHero: ChildHero;
  logs: TransactionLog[];
  onCompleteQuest: (habit: HabitRule) => void;
  selectedCategory?: string;
  onSelectCategory?: (category: string) => void;
  highlightedHabitId?: string | null;
  contextBannerLabel?: string | null;
  onClearContextBanner?: () => void;
  bossBanner?: React.ReactNode;
  perfectDayClaimAction?: React.ReactNode;
}

const CATEGORY_TABS = [
  {
    id: 'all',
    label: 'Todas',
    icon: '📜',
    pillStyle: 'bg-gradient-to-b from-[#CF823A] to-[#B46622] border-[#7D4412] text-[#FFFBF2]',
  },
  {
    id: 'school',
    label: 'Escuela',
    icon: '📚',
    pillStyle: 'bg-gradient-to-b from-[#4978A8] to-[#345D88] border-[#213F5E] text-[#FFFBF2]',
  },
  {
    id: 'home',
    label: 'Hogar',
    icon: '🏠',
    pillStyle: 'bg-gradient-to-b from-[#CE664D] to-[#B04B34] border-[#7A301F] text-[#FFFBF2]',
  },
  {
    id: 'emotional',
    label: 'Zen',
    icon: '🕊️',
    pillStyle: 'bg-gradient-to-b from-[#558C4E] to-[#3E7038] border-[#274B23] text-[#FFFBF2]',
  },
  {
    id: 'routine',
    label: 'Rutinas',
    icon: '🛏️',
    pillStyle: 'bg-gradient-to-b from-[#8462AB] to-[#68488E] border-[#442C63] text-[#FFFBF2]',
  },
] as const;

export const QuestList: React.FC<QuestListProps> = ({
  habits,
  activeHero,
  logs,
  onCompleteQuest,
  selectedCategory: controlledCategory,
  onSelectCategory,
  highlightedHabitId,
  contextBannerLabel,
  onClearContextBanner,
  bossBanner,
  perfectDayClaimAction,
}) => {
  const [internalCategory, setInternalCategory] = useState<string>('all');
  const [showGoldenRule, setShowGoldenRule] = useState<boolean>(false);

  const selectedCategory = controlledCategory ?? internalCategory;
  const setSelectedCategory = (cat: string) => {
    setInternalCategory(cat);
    if (onSelectCategory) onSelectCategory(cat);
    if (onClearContextBanner) onClearContextBanner();
  };

  const streakInfo = getStreakMultiplier(activeHero.currentStreak);

  const positiveHabits = habits.filter((h) => h.type === 'positive');
  const filteredHabits =
    selectedCategory === 'all'
      ? positiveHabits
      : positiveHabits.filter((h) => h.category === selectedCategory);

  const todayDateStr = new Date().toISOString().split('T')[0];
  const logsToday = logs.filter(
    (log) =>
      log.childId === activeHero.id &&
      log.actionType === 'positive_habit' &&
      log.timestamp.startsWith(todayDateStr)
  );

  const approvedLogsToday = logsToday.filter((l) => l.parentApproved !== false);
  const pendingLogsToday = logsToday.filter((l) => l.parentApproved === false);

  const completedUniqueCount = positiveHabits.filter((h) =>
    logsToday.some((l) => l.habitId === h.id)
  ).length;
  const totalPositiveCount = positiveHabits.length;
  const dailyProgressPct =
    totalPositiveCount > 0 ? Math.round((completedUniqueCount / totalPositiveCount) * 100) : 0;

  const getCompletionCount = (habitId: string) =>
    approvedLogsToday.filter((l) => l.habitId === habitId).length;

  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case 'BookOpen':
        return <BookOpen className="w-5 h-5 text-[#4A3728]" strokeWidth={1.9} />;
      case 'Briefcase':
        return <Briefcase className="w-5 h-5 text-[#5B4535]" strokeWidth={1.9} />;
      case 'Glasses':
        return <Glasses className="w-5 h-5 text-[#3C6997]" strokeWidth={1.9} />;
      case 'Utensils':
        return <Utensils className="w-5 h-5 text-[#6D5A4B]" strokeWidth={1.9} />;
      case 'Sparkles':
        return <Sparkles className="w-5 h-5 text-[#D2952C] fill-[#F7DC88]" strokeWidth={1.8} />;
      case 'Bed':
        return <Bed className="w-5 h-5 text-[#487E45]" strokeWidth={1.9} />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-5 h-5 text-[#487E45]" strokeWidth={1.9} />;
      case 'Feather':
        return <Feather className="w-5 h-5 text-[#B8862D]" strokeWidth={1.9} />;
      case 'HeartHandshake':
        return <Heart className="w-5 h-5 text-[#C84B52] fill-[#F27980]" strokeWidth={1.9} />;
      default:
        return <Sparkles className="w-5 h-5 text-[#D2952C]" strokeWidth={1.9} />;
    }
  };

  const handleQuestClick = (habit: HabitRule) => {
    sounds.playQuestComplete();
    sounds.playCoin();
    triggerConfetti({ count: 50, type: 'gold' });
    onCompleteQuest(habit);
  };

  return (
    <div className="flex flex-col lg:h-full min-h-0 relative">
      {/* Pinned Header & Category Filter Row */}
      <div className="shrink-0 pb-3 border-b border-[#D8C39E]/80 flex flex-col xl:flex-row xl:items-center justify-between gap-2.5 relative">
        <div>
          <h3 className="text-xl sm:text-2xl font-black text-[#362216] flex items-center gap-2 flex-wrap">
            <Swords className="w-5 h-5 text-[#7A5230]" />
            <span>Misiones de Hoy</span>
            <span className="text-xs font-extrabold px-2.5 py-0.5 rounded-full bg-[#DDEBD6] text-[#2F6832] border border-[#ACCBA0]">
              +{streakInfo.label}
            </span>
            <button
              type="button"
              onClick={() => setShowGoldenRule((prev) => !prev)}
              title="Regla de Oro: El Escudo y las 3 Vidas"
              aria-label="Ver Regla de Oro: El Escudo y las 3 Vidas"
              className={`w-6 h-6 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${
                showGoldenRule
                  ? 'bg-[#7A4B2A] border-[#4A2812] text-[#FFFBF2]'
                  : 'bg-[#F5EBD6] hover:bg-[#EFE1C2] border-[#B89768] text-[#7A4B2A]'
              }`}
            >
              <HelpCircle className="w-3.5 h-3.5" />
            </button>
          </h3>
          <p className="text-xs text-[#644836] mt-0.5">
            Completa tus misiones para ganar XP, Oro y derrotar al Gólem del Desorden.
          </p>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 xl:pb-0 scrollbar-none">
          {CATEGORY_TABS.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-extrabold whitespace-nowrap border-[1.5px] transition-all cursor-pointer flex items-center gap-1 shadow-[0_2px_0_rgba(58,34,16,0.3)] active:translate-y-0.5 ${
                  cat.pillStyle
                } ${
                  isSelected
                    ? 'ring-2 ring-[#362216]/70 brightness-105 scale-[1.03]'
                    : 'opacity-85 hover:opacity-100'
                }`}
              >
                <span className="text-[11px]">{cat.icon}</span>
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Popover Regla de Oro (? junto al header) */}
        {showGoldenRule && (
          <div className="absolute left-0 top-full mt-2 z-30 w-full max-w-md rounded-2xl bg-[#FFFBF2] border-2 border-[#8C5A2B] shadow-xl p-3.5 space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <h4 className="text-xs sm:text-sm font-black text-[#362216] flex items-center gap-1.5">
                <span>🛡️ Regla de Oro: El Escudo y las 3 Vidas</span>
                <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-[#FBE3DF] text-[#A8382B] border border-[#E6B2AA]">
                  ❤️❤️❤️
                </span>
              </h4>
              <button
                type="button"
                onClick={() => setShowGoldenRule(false)}
                className="p-1 rounded-lg hover:bg-[#F4E8D1] text-[#7A4B2A] cursor-pointer"
                aria-label="Cerrar Regla de Oro"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            <p className="text-xs text-[#644836] leading-relaxed">
              En HeroQuest nunca te restamos experiencia. Contestar con enojo, desobedecer o dejar desorden te cuesta{' '}
              <strong className="text-[#A8382B]">1 Corazón de Escudo</strong>. ¡Si terminas el día con tus 3 corazones
              completos, ganas el{' '}
              <strong className="text-[#9A5B14]">Bono de Día Perfecto (+50 XP y +3 Oro)</strong>!
            </p>
          </div>
        )}
      </div>

      {/* Scrollable Adventure Column: Jefe Semanal → Cofre del Día Perfecto → Misiones de Hoy */}
      <div className="flex-1 min-h-0 lg:overflow-y-auto pt-3.5 lg:pr-2 space-y-3.5 pb-4">
        {/* 1. Jefe Semanal (Compacto Colapsable) */}
        {bossBanner}

        {/* 2. Cofre del Día Perfecto */}
        <div className="parchment-panel rounded-2xl px-4 py-3 space-y-2">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div className="flex items-center gap-2">
              <span className="text-base">👑</span>
              <h4 className="text-xs sm:text-sm font-black text-[#362216]">
                Cofre del Día Perfecto ({completedUniqueCount} / {totalPositiveCount} misiones)
              </h4>
            </div>
            <span className="text-[11px] font-black px-2.5 py-0.5 rounded-full bg-[#F8EBC7] text-[#8A5416] border border-[#E5CC8E]">
              +50 XP & +3 Oro
            </span>
          </div>
          <div className="w-full h-2.5 bg-[#E9DCC3] rounded-full overflow-hidden border border-[#C8AE82] p-[1.5px]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#487E45] via-[#6AA35B] to-[#D99B38] transition-all duration-500"
              style={{ width: `${Math.max(4, dailyProgressPct)}%` }}
            />
          </div>
          {perfectDayClaimAction ? (
            <div className="pt-1">{perfectDayClaimAction}</div>
          ) : (
            <p className="text-[11px] text-[#644836]">
              {completedUniqueCount >= totalPositiveCount && totalPositiveCount > 0
                ? '¡Completaste todas las misiones del día con tus 3 corazones intactos!'
                : `Te faltan ${Math.max(0, totalPositiveCount - completedUniqueCount)} misiones hoy con tus 3 corazones intactos para abrir el cofre nocturno.`}
            </p>
          )}
        </div>

        {/* 3. Misiones de Hoy */}
        {contextBannerLabel && (
          <div className="flex items-center justify-between gap-2 px-3 py-1.5 rounded-xl bg-[#FBEAC2] border border-[#D49B42] text-xs font-extrabold text-[#5C341A]">
            <span>🗺️ Mostrando misiones para: <strong>{contextBannerLabel}</strong></span>
            {onClearContextBanner && (
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('all');
                  onClearContextBanner();
                }}
                className="text-[10.5px] font-black text-[#7A4B2A] hover:underline cursor-pointer"
              >
                Ver todas
              </button>
            )}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {filteredHabits.map((habit) => {
            const timesDone = getCompletionCount(habit.id);
            const isApproved = approvedLogsToday.some((l) => l.habitId === habit.id);
            const isPending = pendingLogsToday.some((l) => l.habitId === habit.id);
            const isHighlighted = highlightedHabitId === habit.id;

            const calculatedXp = Math.round(habit.xpValue * streakInfo.mult);
            const { coins: effectiveBaseCoins, isFaded } = calculateEffectiveCoins(
              habit,
              activeHero.level
            );
            const calculatedCoins = Math.round(effectiveBaseCoins * streakInfo.mult);

            return (
              <div
                id={`quest-card-${habit.id}`}
                key={habit.id}
                className={`rounded-2xl p-3.5 transition-all duration-300 ${
                  isHighlighted
                    ? 'bg-[#FFF6D6] border-2 border-[#D97706] ring-4 ring-[#F59E0B]/35 scale-[1.01] shadow-md'
                    : isApproved
                    ? 'bg-[#EEF6EC] border-[1.5px] border-[#6FA36C] shadow-xs'
                    : isPending
                    ? 'bg-[#FDF4DF] border-[1.5px] border-[#D49742] shadow-xs'
                    : 'parchment-panel hover:border-[#B59264]'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border ${
                      isApproved
                        ? 'bg-[#DCECD5] border-[#8FBC8B]'
                        : isPending
                        ? 'bg-[#FBEAC2] border-[#DFAD5B]'
                        : 'bg-[#F6EEDB] border-[#DFCFAF]'
                    }`}
                  >
                    {isApproved ? (
                      <CheckCircle2 className="w-5 h-5 text-[#3E773B]" />
                    ) : isPending ? (
                      <Clock className="w-5 h-5 text-[#C67C23]" />
                    ) : (
                      renderIcon(habit.icon)
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="text-[14px] font-black text-[#2F1E14] leading-snug">
                        {habit.title}
                      </h4>
                      {timesDone > 0 && (
                        <span className="text-[10px] text-[#7A5E48] font-bold shrink-0">
                          {timesDone}x hoy
                        </span>
                      )}
                    </div>

                    <p className="text-xs text-[#644836] line-clamp-2 mt-0.5 mb-2 leading-snug">
                      {habit.description}
                    </p>

                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="inline-flex items-center text-[11px] font-extrabold px-2 py-0.5 rounded-md bg-[#E1EFE0] text-[#2F6832] border border-[#BFD8BC]">
                          +{calculatedXp} XP
                        </span>
                        {calculatedCoins > 0 ? (
                          <span className="inline-flex items-center text-[11px] font-extrabold px-2 py-0.5 rounded-md bg-[#F8EBC7] text-[#8A5416] border border-[#E5CC8E]">
                            +{calculatedCoins} Oro
                          </span>
                        ) : isFaded ? (
                          <span className="inline-flex items-center text-[10px] font-extrabold px-2 py-0.5 rounded-md bg-[#ECE3F5] text-[#5B3A8A] border border-[#CBB8E0]">
                            ✨ Dominado
                          </span>
                        ) : (
                          <span className="inline-flex items-center text-[10px] font-bold px-2 py-0.5 rounded-md bg-[#EFE4CE] text-[#6D4C41] border border-[#D4BF99]">
                            0 Oro
                          </span>
                        )}
                      </div>

                      {isApproved ? (
                        <span className="px-2.5 py-1 rounded-lg text-[11px] font-black bg-[#DCECD5] text-[#245323] border border-[#9BC294] inline-flex items-center gap-1 shrink-0">
                          <Check className="w-3.5 h-3.5 stroke-[3] text-[#3E773B]" />
                          <span>Lista</span>
                        </span>
                      ) : isPending ? (
                        <span
                          title="Papá o mamá revisará tu misión para darte tus premios."
                          className="px-2.5 py-1 rounded-lg text-[11px] font-black bg-[#F9E7BE] text-[#854D0E] border border-[#DFB364] inline-flex items-center gap-1 shrink-0"
                        >
                          <Clock className="w-3.5 h-3.5 text-[#C67C23]" />
                          <span>Revisión</span>
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleQuestClick(habit)}
                          className="px-3 py-1 rounded-lg text-xs font-black btn-rpg-amber cursor-pointer inline-flex items-center gap-1 shrink-0 transition-all"
                        >
                          <Check className="w-3.5 h-3.5 stroke-[3] text-[#FFF4C2]" />
                          <span>Listo</span>
                        </button>
                      )}
                    </div>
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
