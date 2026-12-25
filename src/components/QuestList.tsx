'use client';

import React, { useState } from 'react';
import { HabitRule, ChildHero, HabitCategory, TransactionLog } from '../types';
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
  HeartHandshake, 
  ZapOff, 
  AlertCircle, 
  TimerOff,
  CheckCircle2,
  Clock,
  Shield,
  Heart,
  ChevronRight,
  HelpCircle
} from 'lucide-react';

interface QuestListProps {
  habits: HabitRule[];
  activeHero: ChildHero;
  logs: TransactionLog[];
  onCompleteQuest: (habit: HabitRule) => void;
}

export const QuestList: React.FC<QuestListProps> = ({
  habits,
  activeHero,
  logs,
  onCompleteQuest,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const streakInfo = getStreakMultiplier(activeHero.currentStreak);

  // Filter positive habits
  const positiveHabits = habits.filter((h) => h.type === 'positive');
  const slipHabits = habits.filter((h) => h.type === 'slip');

  const filteredHabits = selectedCategory === 'all'
    ? positiveHabits
    : positiveHabits.filter((h) => h.category === selectedCategory);

  // Check completions and claims today
  const todayDateStr = new Date().toISOString().split('T')[0];
  const logsToday = logs.filter((log) => {
    return log.childId === activeHero.id &&
      log.actionType === 'positive_habit' &&
      log.timestamp.startsWith(todayDateStr);
  });

  const approvedLogsToday = logsToday.filter((l) => l.parentApproved !== false);
  const pendingLogsToday = logsToday.filter((l) => l.parentApproved === false);

  const getCompletionCount = (habitId: string) => {
    return approvedLogsToday.filter((l) => l.habitId === habitId).length;
  };

  // Icon mapping
  const renderIcon = (iconName: string, category: HabitCategory) => {
    const props = { className: 'w-6 h-6' };
    switch (iconName) {
      case 'BookOpen': return <BookOpen {...props} className="w-6 h-6 text-blue-400" />;
      case 'Briefcase': return <Briefcase {...props} className="w-6 h-6 text-indigo-400" />;
      case 'Glasses': return <Glasses {...props} className="w-6 h-6 text-sky-400" />;
      case 'Utensils': return <Utensils {...props} className="w-6 h-6 text-amber-400" />;
      case 'Sparkles': return <Sparkles {...props} className="w-6 h-6 text-yellow-400" />;
      case 'Bed': return <Bed {...props} className="w-6 h-6 text-teal-400" />;
      case 'ShieldCheck': return <ShieldCheck {...props} className="w-6 h-6 text-emerald-400" />;
      case 'Feather': return <Feather {...props} className="w-6 h-6 text-violet-400" />;
      case 'HeartHandshake': return <HeartHandshake {...props} className="w-6 h-6 text-rose-400" />;
      default: return <Sparkles {...props} className="w-6 h-6 text-amber-400" />;
    }
  };

  const handleQuestClick = (habit: HabitRule) => {
    sounds.playQuestComplete();
    sounds.playCoin();
    triggerConfetti({ count: 50, type: 'rainbow' });
    onCompleteQuest(habit);
  };

  return (
    <div className="space-y-6">
      {/* Header and Category Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="text-xl sm:text-2xl font-black text-white flex items-center gap-2">
            <span>⚔️ Misiones de Hoy</span>
            <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              +{streakInfo.label}
            </span>
          </h3>
          <p className="text-xs text-slate-400">Completa tus misiones para ganar XP, Oro y derrotar al Gólem del Desorden.</p>
        </div>

        {/* Categories Bar */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
          {[
            { id: 'all', label: '🌟 Todas', icon: null },
            { id: 'school', label: '📚 Escuela', icon: null },
            { id: 'home', label: '🏠 Hogar', icon: null },
            { id: 'emotional', label: '🕊️ Zen', icon: null },
            { id: 'routine', label: '🛏️ Rutinas', icon: null },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                selectedCategory === cat.id
                  ? 'bg-amber-500 text-slate-950 font-black shadow-md shadow-amber-500/25 scale-102'
                  : 'bg-slate-800/80 hover:bg-slate-700 text-slate-300 border border-slate-700/60'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Quest Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {filteredHabits.map((habit) => {
          const timesDone = getCompletionCount(habit.id);
          const isApproved = approvedLogsToday.some((l) => l.habitId === habit.id);
          const isPending = pendingLogsToday.some((l) => l.habitId === habit.id);

          const calculatedXp = Math.round(habit.xpValue * streakInfo.mult);
          const { coins: effectiveBaseCoins, isFaded } = calculateEffectiveCoins(habit, activeHero.level);
          const calculatedCoins = Math.round(effectiveBaseCoins * streakInfo.mult);

          return (
            <div
              key={habit.id}
              className={`rounded-2xl p-4 transition-all duration-300 border relative overflow-hidden flex flex-col justify-between ${
                isApproved
                  ? 'bg-emerald-950/20 border-emerald-500/40 shadow-sm'
                  : isPending
                  ? 'bg-amber-950/25 border-amber-500/50 shadow-md shadow-amber-500/10'
                  : 'glass-panel hover:border-amber-500/40 hover:shadow-lg hover:shadow-amber-500/5'
              }`}
            >
              <div className="flex items-start gap-3.5">
                {/* Habit Icon Container */}
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 border ${
                  isApproved 
                    ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300' 
                    : isPending
                    ? 'bg-amber-500/20 border-amber-500/40 text-amber-300'
                    : 'bg-slate-800/90 border-slate-700/80'
                }`}>
                  {isApproved ? (
                    <CheckCircle2 className="w-6 h-6 text-emerald-400" />
                  ) : isPending ? (
                    <Clock className="w-6 h-6 text-amber-400 animate-pulse" />
                  ) : (
                    renderIcon(habit.icon, habit.category)
                  )}
                </div>

                {/* Habit Text & Rewards */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <h4 className="text-sm sm:text-base font-extrabold text-white truncate">
                      {habit.title}
                    </h4>
                    {isApproved && (
                      <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 shrink-0">
                        ¡Aprobada!
                      </span>
                    )}
                    {isPending && !isApproved && (
                      <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-amber-500/30 text-amber-300 border border-amber-500/40 shrink-0 animate-pulse">
                        ⏳ En Revisión
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-400 line-clamp-2 mb-2">
                    {habit.description}
                  </p>

                  {isPending && !isApproved && (
                    <div className="p-2 mb-2 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center gap-2 text-xs text-amber-200">
                      <Clock className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                      <span>¡Avisado! Papá o mamá revisará tu misión para darte tus monedas y XP.</span>
                    </div>
                  )}

                  {/* Rewards badges */}
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="inline-flex items-center gap-1 text-[11px] font-extrabold px-2 py-0.5 rounded-lg bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                      +{calculatedXp} XP
                    </span>
                    {calculatedCoins > 0 ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-extrabold px-2 py-0.5 rounded-lg bg-amber-500/15 text-amber-300 border border-amber-500/30">
                        +{calculatedCoins} 🪙
                      </span>
                    ) : isFaded ? (
                      <span title={`Hábito consolidado como responsabilidad de Héroe Nivel ${activeHero.level}`} className="inline-flex items-center gap-1 text-[10px] font-extrabold px-2 py-0.5 rounded-lg bg-indigo-500/20 text-indigo-300 border border-indigo-500/40">
                        ✨ Hábito Dominado
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-lg bg-slate-800 text-slate-400 border border-slate-700/60">
                        0 🪙
                      </span>
                    )}
                    {timesDone > 0 && (
                      <span className="text-[10px] text-slate-400 font-semibold ml-auto">
                        Hoy: {timesDone} vez{timesDone > 1 ? 'es' : ''}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Complete button */}
              <div className="mt-3.5 pt-3 border-t border-slate-700/40 flex justify-end">
                {isApproved ? (
                  <div className="w-full sm:w-auto px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold bg-slate-800/90 text-emerald-300 border border-emerald-500/30 flex items-center justify-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>¡Misión Aprobada y Cumplida!</span>
                  </div>
                ) : isPending ? (
                  <div className="w-full sm:w-auto px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold bg-amber-500/20 text-amber-200 border border-amber-500/40 flex items-center justify-center gap-2">
                    <Clock className="w-4 h-4 text-amber-400" />
                    <span>Esperando Aprobación de Papá/Mamá</span>
                  </div>
                ) : (
                  <button
                    onClick={() => handleQuestClick(habit)}
                    className="w-full sm:w-auto px-5 py-2.5 rounded-xl text-xs sm:text-sm font-black bg-gradient-to-r from-amber-500 to-rose-500 hover:from-amber-400 hover:to-rose-400 text-slate-950 shadow-md shadow-amber-500/20 active:scale-95 cursor-pointer flex items-center justify-center gap-2 transition-all"
                  >
                    <Sparkles className="w-4 h-4 text-slate-950" />
                    <span>¡Ya lo hice! 🙋‍♂️</span>
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Educational Shield & Slips Box */}
      <div className="rounded-3xl p-5 bg-gradient-to-r from-indigo-950/40 via-purple-950/30 to-slate-900 border border-indigo-500/30 shadow-xl relative overflow-hidden">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-indigo-500/20 border border-indigo-500/40 flex items-center justify-center shrink-0">
            <Shield className="w-7 h-7 text-indigo-400" />
          </div>
          <div className="flex-1">
            <h4 className="text-base font-extrabold text-white flex items-center gap-2">
              <span>🛡️ Regla de Oro: El Escudo y las 3 Vidas</span>
              <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30">
                ❤️❤️❤️
              </span>
            </h4>
            <p className="text-xs text-slate-300 mt-1 leading-relaxed">
              En HeroQuest nunca te restamos puntos de experiencia. Sin embargo, contestar con enojo, desobedecer o dejar desorden te cuesta <strong className="text-rose-400">1 Corazón de Escudo</strong>. 
              ¡Si terminas el día con tus 3 corazones completos, ganas el <strong className="text-amber-300">Bono de Día Perfecto (+50 XP y +15 🪙)</strong>!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
