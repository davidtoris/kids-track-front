'use client';

import React, { useState, useMemo } from 'react';
import { ChildHero, HabitRule, TransactionLog } from '../types';
import { MatrixHabitRow } from './matrix/MatrixHabitRow';
import { MatrixCellModal } from './matrix/MatrixCellModal';
import { 
  Calendar, 
  ChevronLeft, 
  ChevronRight, 
  Filter, 
  FileSpreadsheet, 
  Search, 
  Check, 
  Clock, 
  AlertTriangle 
} from 'lucide-react';

interface ParentWeeklyMatrixProps {
  heroes: ChildHero[];
  habits: HabitRule[];
  logs: TransactionLog[];
  onApproveLog?: (logId: string) => void;
  onRejectLog?: (logId: string) => void;
  onDeleteLog?: (logId: string) => void;
  onQuickLogHabit?: (childId: string, habit: HabitRule, customNote?: string, targetDate?: string) => void;
}

interface CellModalData {
  hero: ChildHero;
  habit: HabitRule;
  dateStr: string;
  dayLabel: string;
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

export const ParentWeeklyMatrix: React.FC<ParentWeeklyMatrixProps> = ({
  heroes,
  habits,
  logs,
  onApproveLog,
  onRejectLog,
  onDeleteLog,
  onQuickLogHabit,
}) => {
  const [weekOffset, setWeekOffset] = useState<number>(0);
  const [viewDays, setViewDays] = useState<7 | 14>(7);
  const [selectedHeroId, setSelectedHeroId] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [typeFilter, setTypeFilter] = useState<'all' | 'positive' | 'slip'>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'approved' | 'pending' | 'slip' | 'empty'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const [activeCellModal, setActiveCellModal] = useState<CellModalData | null>(null);

  // Generate Date Range
  const dateColumns = useMemo(() => {
    const today = new Date();
    const anchor = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    anchor.setDate(anchor.getDate() + (weekOffset * viewDays));

    const dayOfWeek = anchor.getDay();
    const diffToMonday = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
    const monday = new Date(anchor.getFullYear(), anchor.getMonth(), anchor.getDate() + diffToMonday);

    const dayNames = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
    const monthNames = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
    const todayLocal = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
    const days = [];

    for (let i = 0; i < viewDays; i++) {
      const d = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + i);
      const year = d.getFullYear();
      const month = String(d.getMonth() + 1).padStart(2, '0');
      const day = String(d.getDate()).padStart(2, '0');
      const iso = `${year}-${month}-${day}`;

      days.push({
        dateObj: d,
        dateStr: iso,
        dayName: dayNames[d.getDay()],
        dayNum: d.getDate(),
        monthName: monthNames[d.getMonth()],
        isToday: iso === todayLocal,
        isFuture: iso > todayLocal,
      });
    }

    return days;
  }, [weekOffset, viewDays]);

  const dateRangeLabel = useMemo(() => {
    if (dateColumns.length === 0) return '';
    const first = dateColumns[0];
    const last = dateColumns[dateColumns.length - 1];
    return `${first.dayNum} ${first.monthName} — ${last.dayNum} ${last.monthName} ${first.dateObj.getFullYear()}`;
  }, [dateColumns]);

  const displayHeroes = useMemo(() => {
    if (selectedHeroId === 'all') return heroes;
    return heroes.filter((h) => h.id === selectedHeroId);
  }, [heroes, selectedHeroId]);

  const displayHabits = useMemo(() => {
    return habits.filter((habit) => {
      if (typeFilter !== 'all' && habit.type !== typeFilter) return false;
      if (selectedCategory !== 'all' && habit.category !== selectedCategory) return false;
      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase();
        return (
          habit.title.toLowerCase().includes(q) ||
          habit.description.toLowerCase().includes(q) ||
          habit.category.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [habits, typeFilter, selectedCategory, searchQuery]);

  const positiveHabitsCount = useMemo(() => habits.filter((h) => h.type === 'positive').length, [habits]);
  const negativeHabitsCount = useMemo(() => habits.filter((h) => h.type === 'slip').length, [habits]);

  const currentModalLogs = useMemo(() => {
    if (!activeCellModal) return [];
    return logs.filter(
      (l) =>
        l.childId === activeCellModal.hero.id &&
        l.habitId === activeCellModal.habit.id &&
        (getLogDateStr(l.timestamp) === activeCellModal.dateStr || l.timestamp.startsWith(activeCellModal.dateStr))
    );
  }, [logs, activeCellModal]);

  const globalSummary = useMemo(() => {
    const rangeDateStrs = new Set(dateColumns.map((d) => d.dateStr));
    const logsInRange = logs.filter((l) => rangeDateStrs.has(getLogDateStr(l.timestamp)));

    const approvedLogs = logsInRange.filter((l) => l.parentApproved !== false && l.actionType !== 'slip_heart_loss' && l.heartDelta >= 0);
    const pendingLogs = logsInRange.filter((l) => l.parentApproved === false);
    const slipLogs = logsInRange.filter((l) => l.actionType === 'slip_heart_loss' || l.heartDelta < 0);

    return {
      totalApproved: approvedLogs.length,
      totalPending: pendingLogs.length,
      totalSlips: slipLogs.length,
      totalXp: approvedLogs.reduce((acc, l) => acc + (l.xpDelta || 0), 0),
      totalCoins: approvedLogs.reduce((acc, l) => acc + (l.coinDelta || 0), 0),
    };
  }, [logs, dateColumns]);

  const handleCellClick = (hero: ChildHero, habit: HabitRule, dateStr: string, dayLabel: string) => {
    setActiveCellModal({
      hero,
      habit,
      dateStr,
      dayLabel,
    });
  };

  return (
    <div className="space-y-4 animate-in fade-in duration-300">
      {/* 1. TOP CONTROL BAR */}
      <div className="glass-panel rounded-3xl p-4 sm:p-5 border border-indigo-500/30 space-y-4">
        {/* Header & Date Range */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h3 className="text-lg sm:text-xl font-black text-white flex items-center gap-2">
              <FileSpreadsheet className="w-5 h-5 text-indigo-400" />
              <span>Sábana Semanal de Actividades (Matriz de Control)</span>
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Auditoría horizontal histórica. Haz clic en cualquier celda para agregar créditos atrasados o corregir registros.
            </p>
          </div>

          {/* Week Controls */}
          <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap">
            <div className="flex items-center bg-slate-900 border border-slate-700 rounded-2xl p-1 shadow-inner">
              <button
                onClick={() => setWeekOffset((prev) => prev - 1)}
                title="Semana Anterior"
                className="p-1.5 rounded-xl hover:bg-slate-800 text-slate-300 hover:text-white transition-all cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <span className="px-3 text-xs font-black text-indigo-200 whitespace-nowrap flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-indigo-400" />
                {dateRangeLabel}
              </span>

              <button
                onClick={() => setWeekOffset((prev) => prev + 1)}
                title="Semana Siguiente"
                className="p-1.5 rounded-xl hover:bg-slate-800 text-slate-300 hover:text-white transition-all cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {weekOffset !== 0 && (
              <button
                onClick={() => setWeekOffset(0)}
                className="px-3 py-1.5 rounded-xl bg-indigo-600/30 hover:bg-indigo-600/50 text-indigo-300 border border-indigo-500/40 text-xs font-black transition-all cursor-pointer"
              >
                Semana Actual
              </button>
            )}

            <div className="flex rounded-xl bg-slate-900 border border-slate-700 p-0.5">
              <button
                onClick={() => setViewDays(7)}
                className={`px-2.5 py-1 rounded-lg text-xs font-black transition-all cursor-pointer ${
                  viewDays === 7 ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                7 Días
              </button>
              <button
                onClick={() => setViewDays(14)}
                className={`px-2.5 py-1 rounded-lg text-xs font-black transition-all cursor-pointer ${
                  viewDays === 14 ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                14 Días
              </button>
            </div>
          </div>
        </div>

        {/* TYPE FILTERS & STATUS CHIPS */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-800">
          {/* Type Toggle: Todas vs Misiones vs Deslices */}
          <div className="flex items-center gap-1.5 bg-slate-900/90 p-1 rounded-2xl border border-slate-800">
            <button
              onClick={() => setTypeFilter('all')}
              className={`px-3 py-1 rounded-xl text-xs font-black transition-all cursor-pointer ${
                typeFilter === 'all'
                  ? 'bg-slate-700 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Todas ({habits.length})
            </button>
            <button
              onClick={() => setTypeFilter('positive')}
              className={`flex items-center gap-1 px-3 py-1 rounded-xl text-xs font-black transition-all cursor-pointer ${
                typeFilter === 'positive'
                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-500/20'
                  : 'text-emerald-400/80 hover:text-emerald-300'
              }`}
            >
              <span>⚡ Misiones</span>
              <span className="text-[10px] opacity-75">({positiveHabitsCount})</span>
            </button>
            <button
              onClick={() => setTypeFilter('slip')}
              className={`flex items-center gap-1 px-3 py-1 rounded-xl text-xs font-black transition-all cursor-pointer ${
                typeFilter === 'slip'
                  ? 'bg-rose-600 text-white shadow-md shadow-rose-500/20'
                  : 'text-rose-400/80 hover:text-rose-300'
              }`}
            >
              <AlertTriangle className="w-3 h-3" />
              <span>Deslices</span>
              <span className="text-[10px] opacity-75">({negativeHabitsCount})</span>
            </button>
          </div>

          {/* Status Chips */}
          <div className="flex items-center gap-1.5 flex-wrap">
            <button
              onClick={() => setStatusFilter('all')}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-extrabold transition-all cursor-pointer ${
                statusFilter === 'all'
                  ? 'bg-slate-700 text-white border border-slate-500'
                  : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
              }`}
            >
              Todos ({globalSummary.totalApproved + globalSummary.totalPending})
            </button>
            <button
              onClick={() => setStatusFilter('approved')}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-extrabold transition-all cursor-pointer ${
                statusFilter === 'approved'
                  ? 'bg-emerald-500/30 text-emerald-300 border border-emerald-500/60'
                  : 'bg-emerald-950/20 text-emerald-400/80 hover:text-emerald-300 border border-emerald-900/40'
              }`}
            >
              <Check className="w-3 h-3 stroke-[3]" />
              <span>Aprobado ({globalSummary.totalApproved})</span>
            </button>
            <button
              onClick={() => setStatusFilter('pending')}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-extrabold transition-all cursor-pointer ${
                statusFilter === 'pending'
                  ? 'bg-amber-500/30 text-amber-300 border border-amber-500/60 animate-pulse'
                  : 'bg-amber-950/20 text-amber-400/80 hover:text-amber-300 border border-amber-900/40'
              }`}
            >
              <Clock className="w-3 h-3" />
              <span>En Revisión ({globalSummary.totalPending})</span>
            </button>
            <button
              onClick={() => setStatusFilter('slip')}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-extrabold transition-all cursor-pointer ${
                statusFilter === 'slip'
                  ? 'bg-rose-500/30 text-rose-300 border border-rose-500/60'
                  : 'bg-rose-950/20 text-rose-400/80 hover:text-rose-300 border border-rose-900/40'
              }`}
            >
              <AlertTriangle className="w-3 h-3" />
              <span>Deslices ({globalSummary.totalSlips})</span>
            </button>
          </div>
        </div>

        {/* Hero Tabs & Search */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2">
          <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pb-1 sm:pb-0">
            <button
              onClick={() => setSelectedHeroId('all')}
              className={`px-3 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer whitespace-nowrap ${
                selectedHeroId === 'all'
                  ? 'bg-gradient-to-r from-amber-500 to-rose-500 text-slate-950 shadow-md shadow-amber-500/20'
                  : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700'
              }`}
            >
              🌟 Todos los Héroes
            </button>
            {heroes.map((hero) => (
              <button
                key={hero.id}
                onClick={() => setSelectedHeroId(hero.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer whitespace-nowrap ${
                  selectedHeroId === hero.id
                    ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-md shadow-indigo-500/25 scale-102'
                    : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700'
                }`}
              >
                <span>{hero.archetype === 'knight' ? '🛡️' : hero.archetype === 'monster' ? '🐉' : hero.archetype === 'wizard' ? '🧙' : '⚡'}</span>
                <span>{hero.name}</span>
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white font-bold focus:outline-none focus:border-indigo-500"
            >
              <option value="all">Todas las Categorías</option>
              <option value="school">Escuela</option>
              <option value="home">Hogar</option>
              <option value="routine">Rutinas</option>
              <option value="emotional">Zen / Emocional</option>
            </select>

            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filtrar misión..."
                className="pl-8 pr-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 w-36 sm:w-44"
              />
            </div>
          </div>
        </div>
      </div>

      {/* 2. THE SÁBANA MATRIX TABLE */}
      <div className="rounded-3xl border border-slate-700/80 bg-slate-950/90 shadow-2xl overflow-hidden">
        <div className="overflow-x-auto scrollbar-thin">
          <table className="w-full text-left border-collapse min-w-[900px]">
            <thead>
              <tr className="bg-slate-900/95 border-b border-slate-800 text-[11px] font-black uppercase tracking-wider text-slate-400">
                <th className="py-3.5 px-4 sticky left-0 z-30 bg-slate-900/98 backdrop-blur-md min-w-[140px] border-r border-slate-800 shadow-sm">
                  Héroe / Niño
                </th>
                <th className="py-3.5 px-4 sticky left-[140px] z-30 bg-slate-900/98 backdrop-blur-md min-w-[200px] border-r border-slate-800 shadow-sm">
                  Actividad / Misión
                </th>
                {dateColumns.map((col) => (
                  <th
                    key={col.dateStr}
                    className={`py-3 px-2 text-center min-w-[58px] border-r border-slate-800/80 transition-all ${
                      col.isToday ? 'bg-indigo-950/60 text-indigo-300 border-b-2 border-b-indigo-400' : 'text-slate-400'
                    }`}
                  >
                    <div className="text-[10px] font-bold opacity-80">{col.dayName}</div>
                    <div className={`text-xs font-black mt-0.5 ${col.isToday ? 'text-amber-300 underline' : 'text-white'}`}>
                      {col.dayNum}
                    </div>
                  </th>
                ))}
                <th title="Total Aprobadas" className="py-3 px-2 text-center min-w-[48px] bg-emerald-950/30 text-emerald-300 border-r border-slate-800 font-black">
                  CUMP
                </th>
                <th title="En Revisión" className="py-3 px-2 text-center min-w-[48px] bg-amber-950/30 text-amber-300 border-r border-slate-800 font-black">
                  REV
                </th>
                <th title="Deslices" className="py-3 px-2 text-center min-w-[48px] bg-rose-950/30 text-rose-300 border-r border-slate-800 font-black">
                  DESL
                </th>
                <th title="Total XP Ganado" className="py-3 px-2.5 text-center min-w-[55px] bg-slate-900 text-cyan-300 border-r border-slate-800 font-black">
                  XP
                </th>
                <th title="Total Monedas Ganadas" className="py-3 px-2 text-center min-w-[48px] bg-slate-900 text-amber-300 border-r border-slate-800 font-black">
                  🪙
                </th>
                <th title="Tasa de Cumplimiento Semanal" className="py-3 px-3 text-center min-w-[65px] bg-slate-900 text-white font-black">
                  % TASA
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-800/70 text-xs">
              {displayHeroes.flatMap((hero) =>
                displayHabits.map((habit) => (
                  <MatrixHabitRow
                    key={`${hero.id}-${habit.id}`}
                    hero={hero}
                    habit={habit}
                    dateColumns={dateColumns}
                    logs={logs}
                    statusFilter={statusFilter}
                    onCellClick={handleCellClick}
                  />
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* 3. CELL INSPECTION / RETROACTIVE / DELETE MODAL */}
      {activeCellModal && (
        <MatrixCellModal
          hero={activeCellModal.hero}
          habit={activeCellModal.habit}
          dateStr={activeCellModal.dateStr}
          dayLabel={activeCellModal.dayLabel}
          matchingLogs={currentModalLogs}
          onClose={() => setActiveCellModal(null)}
          onApproveLog={onApproveLog}
          onRejectLog={onRejectLog}
          onDeleteLog={onDeleteLog}
          onQuickLogHabit={onQuickLogHabit}
        />
      )}
    </div>
  );
};
