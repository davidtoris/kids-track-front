'use client';

import React from 'react';
import { ChildHero, HabitRule, TransactionLog } from '../../types';
import { Check, Clock, AlertTriangle, Heart } from 'lucide-react';

interface DateColumnInfo {
  dateObj: Date;
  dateStr: string;
  dayName: string;
  dayNum: number;
  monthName: string;
  isToday: boolean;
  isFuture: boolean;
}

interface MatrixHabitRowProps {
  hero: ChildHero;
  habit: HabitRule;
  dateColumns: DateColumnInfo[];
  logs: TransactionLog[];
  statusFilter: 'all' | 'approved' | 'pending' | 'slip' | 'empty';
  onCellClick: (hero: ChildHero, habit: HabitRule, dateStr: string, dayLabel: string) => void;
}

function getLogDateStr(isoString: string): string {
  try {
    const d = new Date(isoString);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  } catch {
    return isoString.split('T')[0];
  }
}

export const MatrixHabitRow: React.FC<MatrixHabitRowProps> = ({
  hero,
  habit,
  dateColumns,
  logs,
  statusFilter,
  onCellClick,
}) => {
  const isDesliz = habit.type === 'slip';
  const heroArchetypeIcon =
    hero.archetype === 'knight' ? '🛡️' : hero.archetype === 'monster' ? '🐉' : hero.archetype === 'wizard' ? '🧙' : '⚡';

  let habitApprovedTotal = 0;
  let habitPendingTotal = 0;
  let habitSlipTotal = 0;
  let habitXpTotal = 0;
  let habitCoinsTotal = 0;

  const cells = dateColumns.map((col) => {
    const matchingLogs = logs.filter(
      (l) =>
        l.childId === hero.id &&
        l.habitId === habit.id &&
        (getLogDateStr(l.timestamp) === col.dateStr || l.timestamp.startsWith(col.dateStr))
    );

    const slipLogs = matchingLogs.filter((l) => l.actionType === 'slip_heart_loss' || l.heartDelta < 0);
    const regularLogs = matchingLogs.filter((l) => l.actionType !== 'slip_heart_loss' && l.heartDelta >= 0);
    const approvedLogs = regularLogs.filter((l) => l.parentApproved !== false);
    const pendingLogs = regularLogs.filter((l) => l.parentApproved === false);

    const isApproved = approvedLogs.length > 0;
    const isPending = pendingLogs.length > 0;
    const isSlip = slipLogs.length > 0;
    const count = approvedLogs.length;

    if (isApproved) {
      habitApprovedTotal += count;
      habitXpTotal += approvedLogs.reduce((acc, l) => acc + (l.xpDelta || 0), 0);
      habitCoinsTotal += approvedLogs.reduce((acc, l) => acc + (l.coinDelta || 0), 0);
    }
    if (isPending) {
      habitPendingTotal += pendingLogs.length;
    }
    if (isSlip) {
      habitSlipTotal += slipLogs.length;
    }

    return {
      col,
      isApproved,
      isPending,
      isSlip,
      count,
    };
  });

  const targetExpected = habit.targetPerDay * dateColumns.length;
  const complianceRate = isDesliz ? 0 : Math.min(100, Math.round((habitApprovedTotal / (targetExpected || 1)) * 100));

  // Status Filter Check
  if (statusFilter === 'approved' && habitApprovedTotal === 0) return null;
  if (statusFilter === 'pending' && habitPendingTotal === 0) return null;
  if (statusFilter === 'slip' && habitSlipTotal === 0) return null;
  if (statusFilter === 'empty' && (habitApprovedTotal > 0 || habitSlipTotal > 0)) return null;

  return (
    <tr
      className={`transition-colors group ${
        isDesliz
          ? 'bg-rose-950/15 hover:bg-rose-950/30 border-l-4 border-l-rose-500'
          : 'hover:bg-slate-900/60 border-l-4 border-l-emerald-500/80'
      }`}
    >
      {/* Sticky Col 1: Hero */}
      <td className="py-2.5 px-4 sticky left-0 z-20 bg-slate-950 group-hover:bg-slate-900/90 backdrop-blur-md border-r border-slate-800">
        <div className="flex items-center gap-2">
          <span className="text-base shrink-0">{heroArchetypeIcon}</span>
          <div className="min-w-0">
            <span className="font-black text-white block truncate">{hero.name}</span>
            <span className="text-[10px] text-slate-400 font-bold block">
              Niv. {hero.level}
            </span>
          </div>
        </div>
      </td>

      {/* Sticky Col 2: Habit / Activity with Distinct Type Badge & Colors */}
      <td className="py-2.5 px-4 sticky left-[140px] z-20 bg-slate-950 group-hover:bg-slate-900/90 backdrop-blur-md border-r border-slate-800">
        <div className="min-w-0">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span
              className={`font-black truncate transition-colors ${
                isDesliz ? 'text-rose-200 group-hover:text-rose-300' : 'text-slate-100 group-hover:text-amber-300'
              }`}
            >
              {habit.title}
            </span>
          </div>

          <div className="flex items-center gap-1.5 mt-1 flex-wrap">
            {/* TYPE BADGE */}
            {isDesliz ? (
              <span className="text-[9px] font-black uppercase px-2 py-0.5 rounded-md bg-rose-500/25 text-rose-300 border border-rose-500/50 flex items-center gap-1">
                <AlertTriangle className="w-2.5 h-2.5" />
                <span>DESLIZ</span>
              </span>
            ) : (
              <span className="text-[9px] font-black uppercase px-2 py-0.5 rounded-md bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                ⚡ MISIÓN
              </span>
            )}

            {/* Category */}
            <span className="text-[9px] font-bold uppercase px-1.5 py-0.2 rounded-md bg-slate-800 text-slate-400 border border-slate-700">
              {habit.category}
            </span>

            {/* XP or Heart Cost */}
            {isDesliz ? (
              <span className="text-[10px] text-rose-400 font-black flex items-center gap-0.5">
                <Heart className="w-2.5 h-2.5 fill-rose-500 text-rose-500" /> -1 ❤️
              </span>
            ) : (
              <span className="text-[10px] text-emerald-400 font-bold">
                +{habit.xpValue} XP
              </span>
            )}
          </div>
        </div>
      </td>

      {/* Daily Activity Cells */}
      {cells.map(({ col, isApproved, isPending, isSlip, count }) => {
        return (
          <td
            key={col.dateStr}
            onClick={() => onCellClick(hero, habit, col.dateStr, `${col.dayName} ${col.dayNum} ${col.monthName}`)}
            title="Haz clic para ver detalles, acreditar o editar"
            className={`py-2 px-1 text-center border-r border-slate-800/80 transition-all cursor-pointer select-none ${
              col.isToday ? 'bg-indigo-950/20' : ''
            } hover:bg-indigo-600/25`}
          >
            <div className="flex items-center justify-center min-h-[32px]">
              {isSlip ? (
                <div
                  title="Desliz registrado (-1 corazón)"
                  className="w-7 h-7 rounded-lg bg-rose-500/25 hover:bg-rose-500/40 border border-rose-500/60 text-rose-300 font-black text-xs flex items-center justify-center transition-all hover:scale-110 shadow-sm shadow-rose-500/20"
                >
                  <AlertTriangle className="w-3.5 h-3.5 text-rose-400" />
                </div>
              ) : isApproved ? (
                <div
                  title={`${count} vez${count > 1 ? 'es' : ''} cumplida y aprobada`}
                  className="w-7 h-7 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/35 border border-emerald-500/50 text-emerald-300 font-black text-xs flex items-center justify-center transition-all hover:scale-110 shadow-sm shadow-emerald-500/20"
                >
                  {count > 1 ? count : <Check className="w-3.5 h-3.5 text-emerald-300 stroke-[3]" />}
                </div>
              ) : isPending ? (
                <div
                  title="En revisión por los padres"
                  className="w-7 h-7 rounded-lg bg-amber-500/25 hover:bg-amber-500/40 border border-amber-500/60 text-amber-300 font-black text-xs flex items-center justify-center transition-all hover:scale-110 animate-pulse shadow-sm shadow-amber-500/20"
                >
                  <Clock className="w-3.5 h-3.5 text-amber-300" />
                </div>
              ) : (
                <span className="text-slate-600 text-sm font-bold group-hover:text-slate-400">
                  -
                </span>
              )}
            </div>
          </td>
        );
      })}

      {/* Right KPI Columns */}
      <td className="py-2 px-2 text-center border-r border-slate-800 font-black text-emerald-400 bg-emerald-950/15">
        {isDesliz ? '-' : habitApprovedTotal}
      </td>

      <td className="py-2 px-2 text-center border-r border-slate-800 font-black text-amber-400 bg-amber-950/15">
        {isDesliz ? '-' : habitPendingTotal > 0 ? habitPendingTotal : '-'}
      </td>

      <td className="py-2 px-2 text-center border-r border-slate-800 font-black text-rose-400 bg-rose-950/30">
        {habitSlipTotal > 0 ? `-${habitSlipTotal}` : '-'}
      </td>

      <td className="py-2 px-2 text-center border-r border-slate-800 font-extrabold text-cyan-300">
        {isDesliz ? '0' : `+${habitXpTotal}`}
      </td>

      <td className="py-2 px-2 text-center border-r border-slate-800 font-extrabold text-amber-300">
        {isDesliz ? '0' : habitCoinsTotal > 0 ? `+${habitCoinsTotal}` : '0'}
      </td>

      <td className="py-2 px-3 text-center font-black">
        {isDesliz ? (
          <span className="px-2 py-0.5 rounded-lg text-[10px] font-black bg-rose-950/30 text-rose-300 border border-rose-900/40">
            Penalización
          </span>
        ) : (
          <span
            className={`px-2 py-0.5 rounded-lg text-[10px] font-black ${
              complianceRate >= 80
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                : complianceRate >= 50
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                : 'bg-slate-800 text-slate-400'
            }`}
          >
            {complianceRate}%
          </span>
        )}
      </td>
    </tr>
  );
};
