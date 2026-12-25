'use client';

import React, { useState } from 'react';
import { FamilyBossChallenge, ChildHero, TransactionLog } from '../types';
import { 
  Swords, 
  Gift, 
  Flame, 
  Sparkles, 
  Trophy, 
  Users, 
  ShieldAlert, 
  CheckCircle2, 
  Info, 
  ChevronDown, 
  ChevronUp, 
  Target, 
  Calendar 
} from 'lucide-react';

interface BossChallengeProps {
  boss: FamilyBossChallenge;
  heroes: ChildHero[];
  logs?: TransactionLog[];
  onAttackBoss?: (damage: number) => void;
}

// Obtener fecha del lunes de la semana actual (00:00:00)
function getMondayOfCurrentWeek(): Date {
  const now = new Date();
  const day = now.getDay(); // 0 = Domingo, 1 = Lunes, etc.
  const diff = now.getDate() - day + (day === 0 ? -6 : 1);
  const monday = new Date(now.setDate(diff));
  monday.setHours(0, 0, 0, 0);
  return monday;
}

// Obtener el día de la semana en formato amigable
function getDayProgressInfo(): { dayName: string; dayIndex: number; totalDays: number } {
  const days = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
  const now = new Date();
  const dayIdx = now.getDay();
  // 1 = Lunes (día 1/7), ..., 0 = Domingo (día 7/7)
  const adjustedIdx = dayIdx === 0 ? 7 : dayIdx;
  return {
    dayName: days[dayIdx],
    dayIndex: adjustedIdx,
    totalDays: 7,
  };
}

export const BossChallenge: React.FC<BossChallengeProps> = ({
  boss,
  heroes,
  logs = [],
}) => {
  const [showFormulaExplanation, setShowFormulaExplanation] = useState<boolean>(false);

  const maxHp = boss.maxHp || Math.max(250, (heroes.length || 1) * 250);
  const currentHp = Math.max(0, boss.currentHp);
  const hpPercent = Math.max(0, Math.min(100, Math.round((currentHp / maxHp) * 100)));
  const isDefeated = currentHp === 0 || boss.isDefeated;

  const heroesCount = Math.max(1, heroes.length);
  const damagePerHabit = 10;
  // Meta individual semanal: 250 HP (~25 misiones por niño, ~3.5 por día)
  const targetPerHeroHp = 250;
  const targetPerHeroMissions = targetPerHeroHp / damagePerHabit; // 25 misiones
  const totalMissionsNeeded = Math.round(maxHp / damagePerHabit);

  // Calcular aportación de cada héroe durante la semana actual
  const monday = getMondayOfCurrentWeek();
  const dayInfo = getDayProgressInfo();

  const heroContributions = heroes.map((hero) => {
    const weeklyLogs = logs.filter((l) => {
      if (l.childId !== hero.id) return false;
      if (l.actionType !== 'positive_habit') return false;
      if (!l.parentApproved) return false;
      const logDate = new Date(l.timestamp);
      return logDate >= monday;
    });

    const missionsDone = weeklyLogs.length;
    const damageDone = missionsDone * damagePerHabit;
    const progressPercent = Math.min(100, Math.round((damageDone / targetPerHeroHp) * 100));

    return {
      hero,
      missionsDone,
      damageDone,
      progressPercent,
    };
  });

  const totalWeeklyDamageDealt = heroContributions.reduce((acc, h) => acc + h.damageDone, 0);
  const totalWeeklyMissionsDone = heroContributions.reduce((acc, h) => acc + h.missionsDone, 0);

  return (
    <div className="rounded-3xl p-6 sm:p-7 bg-gradient-to-br from-purple-950/70 via-slate-900 to-indigo-950/80 border border-purple-500/30 shadow-2xl relative overflow-hidden space-y-6">
      {/* Ambient glow decoration */}
      <div className="absolute -top-12 -right-12 w-56 h-56 rounded-full bg-purple-500/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-10 -left-10 w-48 h-48 rounded-full bg-indigo-500/10 blur-2xl pointer-events-none" />

      {/* Main Boss Header */}
      <div className="flex flex-col md:flex-row items-center gap-6 relative z-10">
        {/* Boss Monster Graphic */}
        <div className="relative shrink-0 flex flex-col items-center">
          <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-3xl bg-slate-950/80 border-2 border-purple-500/50 flex items-center justify-center shadow-lg shadow-purple-500/20 animate-float">
            <svg viewBox="0 0 100 100" className="w-20 h-20 drop-shadow-md">
              <circle cx="50" cy="50" r="38" fill="#4c1d95" opacity="0.4" />
              <path
                d="M 30 75 Q 15 50 30 30 Q 50 15 70 30 Q 85 50 70 75 Q 50 90 30 75 Z"
                fill="#6d28d9"
                stroke="#c084fc"
                strokeWidth="2"
              />
              <polygon points="34,42 44,48 36,52" fill="#fde047" />
              <polygon points="66,42 56,48 64,52" fill="#fde047" />
              <circle cx="39" cy="46" r="2" fill="#0f172a" />
              <circle cx="61" cy="46" r="2" fill="#0f172a" />
              <path
                d="M 38 66 L 44 60 L 50 66 L 56 60 L 62 66"
                stroke="#f43f5e"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
              <circle cx="20" cy="30" r="3" fill="#a855f7" />
              <circle cx="80" cy="35" r="4" fill="#a855f7" />
              <circle cx="75" cy="78" r="3" fill="#a855f7" />
            </svg>
          </div>
          <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 mt-2 rounded-full bg-purple-500/30 text-purple-200 border border-purple-500/40">
            Jefe Semanal Comunitario
          </span>
        </div>

        {/* Boss Info, Pacing & HP Bar */}
        <div className="flex-1 w-full space-y-3.5 text-center md:text-left">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="flex items-center justify-center md:justify-start gap-2 flex-wrap">
                <h3 className="text-xl sm:text-2xl font-black text-white flex items-center gap-2">
                  <span>👾 {boss.name || 'Gólem del Desorden'}</span>
                </h3>
                <span className="text-xs text-purple-300 font-bold px-2.5 py-0.5 rounded-lg bg-purple-500/20 border border-purple-500/30">
                  {boss.deadlineDate || 'Este Domingo 20:00'}
                </span>
                <span className="text-xs text-amber-300 font-bold px-2.5 py-0.5 rounded-lg bg-amber-500/20 border border-amber-500/30 flex items-center gap-1">
                  <Users className="w-3.5 h-3.5" />
                  {heroesCount} {heroesCount === 1 ? 'Héroe' : 'Héroes'}
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-1 max-w-xl">
                {boss.description ||
                  '¡El desorden acumulado ha cobrado vida! Para vencerlo antes del domingo, todos los héroes deben colaborar completando sus misiones diarias.'}
              </p>
            </div>

            {/* Informative Status Badge */}
            {isDefeated ? (
              <div className="px-3.5 py-2 rounded-xl text-xs font-black bg-emerald-950/70 border border-emerald-500/50 text-emerald-300 flex items-center justify-center gap-2 shadow-sm shrink-0">
                <Sparkles className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>🎉 ¡Gólem Derrotado esta semana!</span>
              </div>
            ) : (
              <div className="px-3.5 py-2 rounded-xl text-xs font-bold bg-purple-900/50 border border-purple-500/40 text-purple-200 flex items-center justify-center gap-2 shadow-sm shrink-0">
                <Swords className="w-4 h-4 text-amber-400 shrink-0" />
                <span>⚔️ -{damagePerHabit} HP por misión cumplida</span>
              </div>
            )}
          </div>

          {/* Boss HP Bar */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center text-xs font-bold">
              <span className="text-purple-300 flex items-center gap-1.5">
                <ShieldAlert className="w-3.5 h-3.5 text-purple-400" />
                Vida del Jefe (HP Colectivo)
              </span>
              <span className="text-purple-200 font-black">
                {currentHp} / {maxHp} HP ({hpPercent}% restante)
              </span>
            </div>
            <div className="w-full h-4 bg-slate-950 rounded-full p-0.5 border border-purple-900/60 overflow-hidden shadow-inner">
              <div
                className="h-full rounded-full bg-gradient-to-r from-purple-500 via-rose-500 to-amber-500 transition-all duration-700 ease-out relative"
                style={{ width: `${hpPercent}%` }}
              >
                <div className="absolute inset-0 bg-white/20 animate-pulse" />
              </div>
            </div>
          </div>

          {/* Weekly Pacing Status */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-300 pt-1">
            <div className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-indigo-400" />
              <span>
                Hoy es <strong className="text-white">{dayInfo.dayName}</strong> (Día {dayInfo.dayIndex} de 7)
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <Target className="w-3.5 h-3.5 text-amber-400" />
              <span>
                Daño familiar acumulado:{' '}
                <strong className="text-amber-300">-{totalWeeklyDamageDealt} HP</strong> ({totalWeeklyMissionsDone} / {totalMissionsNeeded} misiones)
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Weekly Contributions: "Para que todos hagan su parte" */}
      <div className="bg-slate-950/60 border border-purple-500/20 rounded-2xl p-4 sm:p-5 space-y-3 relative z-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-purple-500/20 pb-3">
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-purple-400" />
            <h4 className="text-xs sm:text-sm font-black text-white uppercase tracking-wider">
              Contribución del Equipo Esta Semana
            </h4>
          </div>
          <span className="text-[11px] text-purple-300 font-bold">
            Meta por héroe: {targetPerHeroMissions} misiones (~3.5 diarias) = {targetPerHeroHp} HP
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-1">
          {heroContributions.map(({ hero, missionsDone, damageDone, progressPercent }) => {
            const isTargetMet = progressPercent >= 100;
            return (
              <div
                key={hero.id}
                className="p-3.5 rounded-xl bg-purple-950/30 border border-purple-500/25 flex flex-col justify-between gap-2.5 hover:border-purple-400/50 transition-all shadow-sm"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-8 h-8 rounded-lg bg-purple-500/20 border border-purple-500/40 flex items-center justify-center text-sm font-black text-purple-300 shrink-0">
                      {hero.name.charAt(0)}
                    </div>
                    <div className="min-w-0">
                      <h5 className="text-xs font-black text-white truncate">{hero.name}</h5>
                      <span className="text-[10px] text-slate-400 block truncate">{hero.title}</span>
                    </div>
                  </div>

                  <span
                    className={`text-[10px] font-black px-2 py-0.5 rounded-md border shrink-0 ${
                      isTargetMet
                        ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300'
                        : progressPercent >= 50
                        ? 'bg-amber-500/20 border-amber-500/40 text-amber-300'
                        : 'bg-purple-500/20 border-purple-500/40 text-purple-200'
                    }`}
                  >
                    {isTargetMet ? '¡Meta Lista! 🏆' : progressPercent >= 50 ? '🔥 Buen paso' : '🛡️ Sumando'}
                  </span>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between items-center text-[10px] font-bold">
                    <span className="text-slate-300">
                      {missionsDone} / {targetPerHeroMissions} misiones
                    </span>
                    <span className="text-amber-300 font-extrabold">-{damageDone} HP infligidos</span>
                  </div>
                  <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden border border-purple-900/50">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-amber-400 transition-all duration-500"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Collapsible Math & Formula Explanation */}
      <div className="bg-purple-950/30 border border-purple-500/20 rounded-2xl overflow-hidden relative z-10">
        <button
          onClick={() => setShowFormulaExplanation(!showFormulaExplanation)}
          className="w-full px-4 py-3 text-left flex items-center justify-between gap-3 text-xs font-bold text-purple-300 hover:text-white hover:bg-purple-900/30 transition-all cursor-pointer"
        >
          <span className="flex items-center gap-2">
            <Info className="w-4 h-4 text-purple-400" />
            <span>¿Por qué se calibró a {maxHp} HP? Ver fórmula cooperativa semanal</span>
          </span>
          {showFormulaExplanation ? (
            <ChevronUp className="w-4 h-4 text-purple-400" />
          ) : (
            <ChevronDown className="w-4 h-4 text-purple-400" />
          )}
        </button>

        {showFormulaExplanation && (
          <div className="p-4 pt-1 border-t border-purple-500/20 text-xs text-slate-300 space-y-2 bg-slate-950/40">
            <p>
              Para que el Gólem dure <strong>toda la semana (7 días)</strong> y requiera la participación de los{' '}
              <strong className="text-white">{heroesCount} niños</strong>:
            </p>
            <ul className="list-disc pl-5 space-y-1 text-slate-300">
              <li>
                <strong>Cuota por niño:</strong> Cada héroe debe completar en promedio{' '}
                <strong className="text-amber-300">~3.5 a 4 misiones al día</strong> (~25 misiones a la semana).
              </li>
              <li>
                <strong>Daño balanceado:</strong> Cada misión positiva aprobada resta{' '}
                <strong className="text-amber-300">10 HP</strong>. Cada niño aporta{' '}
                <strong className="text-amber-300">250 HP de daño</strong> en 7 días.
              </li>
              <li>
                <strong>Vida total del Gólem:</strong> {heroesCount} héroes × 250 HP ={' '}
                <strong className="text-purple-300">{maxHp} HP totales</strong>.
              </li>
              <li>
                <strong>Regla de oro:</strong> Si uno de los niños no colabora durante la semana, el Gólem no
                podrá ser derrotado antes del domingo y la familia no ganará la recompensa del fin de semana.
              </li>
            </ul>
          </div>
        )}
      </div>

      {/* Reward Box */}
      <div className="flex flex-col sm:flex-row items-center gap-3 bg-purple-950/40 border border-purple-500/30 rounded-2xl p-3.5 relative z-10">
        <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center shrink-0">
          <Gift className="w-5 h-5 text-amber-400" />
        </div>
        <div className="flex-1 min-w-0 text-center sm:text-left">
          <span className="text-[10px] uppercase font-bold text-amber-400 tracking-wider block">
            {isDefeated ? '🏆 ¡Recompensa Familiar Desbloqueada!' : 'Recompensa Familiar al Derrotarlo el Domingo'}
          </span>
          <p className="text-xs sm:text-sm font-extrabold text-white truncate">
            {boss.rewardTitle || boss.rewardDesc || 'Gran Noche de Película Familiar con Pizza y Helado'}
          </p>
        </div>
        <span className="text-xs font-black text-amber-300 px-3 py-1.5 rounded-xl bg-amber-500/20 border border-amber-500/30 shrink-0">
          +{boss.rewardCoins || 40} 🪙 a cada héroe
        </span>
      </div>
    </div>
  );
};
