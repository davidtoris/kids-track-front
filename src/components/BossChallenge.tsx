import React, { useState } from 'react';
import { FamilyBossChallenge, ChildHero, TransactionLog } from '../types';
import { getHeroPortraitIllustration } from '../data/heroEvolutionData';
import {
  Swords,
  Gift,
  Sparkles,
  Users,
  Info,
  ChevronDown,
  ChevronUp,
  Calendar,
  Clock,
  Star,
} from 'lucide-react';

interface BossChallengeProps {
  boss: FamilyBossChallenge;
  heroes: ChildHero[];
  logs?: TransactionLog[];
  onAttackBoss?: (damage: number) => void;
}

function getMondayOfCurrentWeek(): Date {
  const now = new Date();
  const day = now.getDay();
  const diff = now.getDate() - day + (day === 0 ? -6 : 1);
  const monday = new Date(now.setDate(diff));
  monday.setHours(0, 0, 0, 0);
  return monday;
}

function getDayProgressInfo(): { dayName: string; dayIndex: number; totalDays: number } {
  const days = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
  const now = new Date();
  const dayIdx = now.getDay();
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
  const [isExpanded, setIsExpanded] = useState<boolean>(false);

  const maxHp = boss.maxHp || Math.max(250, (heroes.length || 1) * 250);
  const currentHp = Math.max(0, boss.currentHp);
  const hpPercent = Math.max(0, Math.min(100, Math.round((currentHp / maxHp) * 100)));
  const isDefeated = currentHp === 0 || boss.isDefeated;

  const heroesCount = Math.max(1, heroes.length);
  const damagePerHabit = 10;
  const targetPerHeroHp = 250;
  const targetPerHeroMissions = targetPerHeroHp / damagePerHabit;
  const totalMissionsNeeded = Math.round(maxHp / damagePerHabit);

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
    <div className="rounded-2xl p-[3px] bg-gradient-to-b from-[#9B663B] via-[#7A4B2A] to-[#563118] border-2 border-[#4A2812] shadow-md overflow-hidden transition-all">
      <div className="rounded-[13px] bg-[#FAF0DA] border border-[#D4B688] overflow-hidden">
        {/* ================================================================ */}
        {/* BARRA COMPACTA DEL GÓLEM (CERRADA POR DEFECTO)                   */}
        {/* ================================================================ */}
        <div className="px-3 py-2.5 flex items-center gap-3 flex-wrap sm:flex-nowrap">
          {/* Retrato ilustrado del Gólem del Desorden */}
          <div className="w-16 h-16 sm:w-[74px] sm:h-[70px] rounded-xl p-[2px] bg-gradient-to-b from-[#B37E44] to-[#6E401F] border-2 border-[#4A2812] shadow-sm shrink-0 overflow-hidden">
            <img
              src="/art/boss-golem.jpg"
              alt={boss.name || 'Gólem del Desorden'}
              className="w-full h-full object-cover object-top rounded-[8px]"
            />
          </div>

          {/* Info + Barra de vida segmentada */}
          <div className="flex-1 min-w-[200px] space-y-1.5">
            {/* Fila superior: Título + Badge + Chips derecha */}
            <div className="flex items-start justify-between gap-2 flex-wrap">
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <Swords className="w-4 h-4 text-[#6B4226] shrink-0" />
                  <h4 className="text-sm sm:text-[15px] font-black text-[#362216] leading-tight">
                    {boss.name || 'Gólem del Desorden'}
                  </h4>
                  <span className="inline-flex items-center gap-1 text-[9.5px] font-black uppercase tracking-wide px-2 py-0.5 rounded-full bg-gradient-to-b from-[#9B3B2B] to-[#6E2318] text-[#FFF7DF] border border-[#4A1710] shadow-xs">
                    <Star className="w-2.5 h-2.5 fill-[#FDE047] text-[#FDE047]" />
                    <span>Jefe Semanal</span>
                  </span>
                </div>
                <p className="text-[11px] text-[#644836] font-semibold leading-snug mt-0.5 line-clamp-1">
                  {boss.description || 'Se alimenta de los cuartos desordenados y juguetes en el piso.'}
                </p>
              </div>

              {/* Chips derecha: -10 HP por misión + Domingo + Ver equipo */}
              <div className="flex items-center gap-1.5 flex-wrap shrink-0">
                {isDefeated ? (
                  <span className="px-2.5 py-0.5 rounded-lg text-[10.5px] font-black bg-[#DCECD5] border border-[#2E7D32] text-[#1B5E20] inline-flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-[#2E7D32]" />
                    <span>¡Derrotado!</span>
                  </span>
                ) : (
                  <span className="px-2.5 py-0.5 rounded-lg text-[10.5px] font-black bg-gradient-to-b from-[#D2523F] to-[#B03727] border border-[#7D2216] text-[#FFFBF2] inline-flex items-center gap-1 shadow-xs whitespace-nowrap">
                    <Swords className="w-3 h-3" />
                    <span>-{damagePerHabit} HP por misión</span>
                  </span>
                )}

                <span className="hidden xl:inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[10.5px] font-extrabold bg-[#F1E4C8] border border-[#C8AE82] text-[#5C341A] whitespace-nowrap">
                  <Clock className="w-3 h-3 text-[#7A4B2A]" />
                  <span>{boss.deadlineDate || 'Este Domingo 20:00'}</span>
                </span>

                <button
                  type="button"
                  onClick={() => setIsExpanded((prev) => !prev)}
                  className="px-2.5 py-0.5 rounded-lg bg-[#F5EBD6] hover:bg-[#EBDCBA] border border-[#B89768] text-[#4A2812] text-[11px] font-black inline-flex items-center gap-1 cursor-pointer transition-colors whitespace-nowrap"
                >
                  <span>{isExpanded ? 'Ocultar' : 'Ver equipo'}</span>
                  {isExpanded ? (
                    <ChevronUp className="w-3.5 h-3.5 text-[#7A4B2A]" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5 text-[#7A4B2A]" />
                  )}
                </button>
              </div>
            </div>

            {/* Barra de vida segmentada con escudo de corazón */}
            <div className="flex items-center">
              <div className="relative z-10 -mr-2.5 w-7 h-7 rounded-lg bg-gradient-to-b from-[#B37E44] to-[#6E3E1C] border-2 border-[#4A2812] flex items-center justify-center shadow-sm shrink-0">
                <span className="text-xs leading-none">❤️</span>
              </div>
              <div className="relative flex-1 h-5 rounded-r-full rounded-l-md bg-[#5C341A] border-2 border-[#4A2812] overflow-hidden shadow-inner">
                {/* Relleno cálido rojo → naranja → dorado */}
                <div
                  className="h-full bg-gradient-to-r from-[#C8432E] via-[#E5732B] to-[#F3A83B] transition-all duration-700 ease-out"
                  style={{ width: `${hpPercent}%` }}
                />
                {/* Divisiones segmentadas sutiles estilo RPG */}
                <div className="pointer-events-none absolute inset-0 grid grid-cols-5">
                  <div className="border-r border-[#4A2812]/35" />
                  <div className="border-r border-[#4A2812]/35" />
                  <div className="border-r border-[#4A2812]/35" />
                  <div className="border-r border-[#4A2812]/35" />
                  <div />
                </div>
                {/* Texto HP centrado */}
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <span className="text-[11px] font-black text-[#FFFBF2] drop-shadow-[0_1px_2px_rgba(40,18,6,0.9)] tracking-wide">
                    {currentHp} / {maxHp} HP ({hpPercent}%)
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ================================================================ */}
        {/* ESTADO EXPANDIDO: EQUIPO + FÓRMULA + RECOMPENSA DEL DOMINGO      */}
        {/* ================================================================ */}
        {isExpanded && (
          <div className="px-3.5 sm:px-4 pb-4 pt-3 border-t border-[#D8C39E] bg-[#F5EBD6]/75 space-y-3.5">
            {/* Contribución del equipo */}
            <div className="space-y-2">
              <div className="flex items-center justify-between flex-wrap gap-2 text-[11px]">
                <span className="font-black uppercase tracking-wider text-[#5C341A] inline-flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-[#7A4B2A]" />
                  <span>Contribución del Equipo ({dayInfo.dayName} · Día {dayInfo.dayIndex}/7)</span>
                </span>
                <span className="font-bold text-[#6D4C41]">
                  Daño semanal: <strong className="text-[#92400E]">-{totalWeeklyDamageDealt} HP</strong> ({totalWeeklyMissionsDone}/{totalMissionsNeeded} misiones)
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {heroContributions.map(({ hero, missionsDone, damageDone, progressPercent }) => {
                  const isTargetMet = progressPercent >= 100;
                  const portraitSrc = getHeroPortraitIllustration(hero);
                  return (
                    <div
                      key={hero.id}
                      className="p-2.5 rounded-xl bg-[#FFFBF2] border border-[#C8A97E] flex flex-col justify-between gap-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <img
                            src={portraitSrc}
                            alt={hero.name}
                            className="w-7 h-7 rounded-full object-cover border border-[#8C5A2B] shrink-0"
                          />
                          <div className="min-w-0">
                            <h5 className="text-xs font-black text-[#362216] truncate">{hero.name}</h5>
                            <span className="text-[10px] text-[#6D4C41] font-bold">
                              {missionsDone}/{targetPerHeroMissions} misiones
                            </span>
                          </div>
                        </div>
                        <span
                          className={`text-[10px] font-black px-1.5 py-0.5 rounded-md border shrink-0 ${
                            isTargetMet
                              ? 'bg-[#DCECD5] border-[#2E7D32] text-[#1B5E20]'
                              : 'bg-[#F8EBC7] border-[#E5CC8E] text-[#8A5416]'
                          }`}
                        >
                          -{damageDone} HP
                        </span>
                      </div>

                      <div className="w-full h-2 bg-[#EFE4CE] rounded-full overflow-hidden border border-[#D4BF99]">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#2E7D32] to-[#66BB6A] transition-all duration-500"
                          style={{ width: `${progressPercent}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Fórmula cooperativa semanal */}
            <div className="rounded-xl bg-[#FDF8EC] border border-[#D8C39E] px-3 py-2.5 text-[11px] text-[#644836] flex items-start gap-2">
              <Info className="w-3.5 h-3.5 text-[#8C5A2B] shrink-0 mt-0.5" />
              <p className="leading-snug">
                <strong className="text-[#362216]">Fórmula semanal ({maxHp} HP):</strong>{' '}
                {heroesCount} {heroesCount === 1 ? 'héroe' : 'héroes'} × {targetPerHeroHp} HP ({targetPerHeroMissions} misiones c/u a{' '}
                <strong className="text-[#9A2D20]">-{damagePerHabit} HP</strong> por misión aprobada).{' '}
                <span className="inline-flex items-center gap-0.5 font-bold text-[#7A4B2A]">
                  <Calendar className="w-3 h-3 inline" /> Meta: {boss.deadlineDate || 'Este Domingo 20:00'}
                </span>
              </p>
            </div>

            {/* Recompensa familiar del domingo */}
            <div className="flex flex-col sm:flex-row items-center gap-2.5 bg-gradient-to-r from-[#FFF3D1] to-[#FFFBF2] border-2 border-[#D97706] rounded-xl p-3">
              <div className="w-9 h-9 rounded-lg bg-[#FDE68A] border border-[#D97706] flex items-center justify-center shrink-0">
                <Gift className="w-4 h-4 text-[#92400E]" />
              </div>
              <div className="flex-1 min-w-0 text-center sm:text-left">
                <span className="text-[9.5px] uppercase font-black text-[#B45309] tracking-wider block">
                  {isDefeated
                    ? '🏆 ¡Recompensa Familiar Desbloqueada!'
                    : 'Recompensa Familiar del Domingo'}
                </span>
                <p className="text-xs sm:text-sm font-black text-[#362216] truncate">
                  {boss.rewardTitle || boss.rewardDesc || 'Tarde de Cine Familiar con Palomitas y Helado'}
                </p>
              </div>
              <span className="text-[11px] font-black text-[#FFFBF2] px-2.5 py-1 rounded-lg bg-[#D97706] border border-[#92400E] shrink-0">
                +{boss.rewardCoins || 40} 🪙 c/u
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
