import React, { useState, useMemo } from 'react';
import { ChildHero, HabitRule, TransactionLog } from '../types';
import { MatrixHabitRow } from './matrix/MatrixHabitRow';
import { MatrixCellModal } from './matrix/MatrixCellModal';
import { getHeroPortraitIllustration } from '../data/heroEvolutionData';
import { getCategoryLabel, HABIT_CATEGORY_OPTIONS } from '../utils/categoryLabels';
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  FileSpreadsheet,
  Search,
  Check,
  Clock,
  AlertTriangle,
  Columns3,
} from 'lucide-react';

interface ParentWeeklyMatrixProps {
  heroes: ChildHero[];
  habits: HabitRule[];
  logs: TransactionLog[];
  onApproveLog?: (logId: string) => void;
  onRejectLog?: (logId: string) => void;
  onDeleteLog?: (logId: string) => void;
  onQuickLogHabit?: (
    childId: string,
    habit: HabitRule,
    customNote?: string,
    targetDate?: string
  ) => void;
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
  const [statusFilter, setStatusFilter] = useState<
    'all' | 'approved' | 'pending' | 'slip' | 'empty'
  >('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [showExtraKpis, setShowExtraKpis] = useState<boolean>(false);

  const [activeCellModal, setActiveCellModal] = useState<CellModalData | null>(null);

  const dateColumns = useMemo(() => {
    const today = new Date();
    const anchor = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    anchor.setDate(anchor.getDate() + weekOffset * viewDays);

    const dayOfWeek = anchor.getDay();
    const diffToMonday = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
    const monday = new Date(
      anchor.getFullYear(),
      anchor.getMonth(),
      anchor.getDate() + diffToMonday
    );

    const dayNames = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
    const monthNames = [
      'Ene',
      'Feb',
      'Mar',
      'Abr',
      'May',
      'Jun',
      'Jul',
      'Ago',
      'Sep',
      'Oct',
      'Nov',
      'Dic',
    ];
    const todayLocal = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(
      2,
      '0'
    )}-${String(today.getDate()).padStart(2, '0')}`;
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
          getCategoryLabel(habit.category).toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [habits, typeFilter, selectedCategory, searchQuery]);

  const positiveHabitsCount = useMemo(
    () => habits.filter((h) => h.type === 'positive').length,
    [habits]
  );
  const negativeHabitsCount = useMemo(
    () => habits.filter((h) => h.type === 'slip').length,
    [habits]
  );

  const currentModalLogs = useMemo(() => {
    if (!activeCellModal) return [];
    return logs.filter(
      (l) =>
        l.childId === activeCellModal.hero.id &&
        l.habitId === activeCellModal.habit.id &&
        (getLogDateStr(l.timestamp) === activeCellModal.dateStr ||
          l.timestamp.startsWith(activeCellModal.dateStr))
    );
  }, [logs, activeCellModal]);

  const globalSummary = useMemo(() => {
    const rangeDateStrs = new Set(dateColumns.map((d) => d.dateStr));
    const logsInRange = logs.filter((l) => rangeDateStrs.has(getLogDateStr(l.timestamp)));

    const approvedLogs = logsInRange.filter(
      (l) => l.parentApproved !== false && l.actionType !== 'slip_heart_loss' && l.heartDelta >= 0
    );
    const pendingLogs = logsInRange.filter((l) => l.parentApproved === false);
    const slipLogs = logsInRange.filter(
      (l) => l.actionType === 'slip_heart_loss' || l.heartDelta < 0
    );

    return {
      totalApproved: approvedLogs.length,
      totalPending: pendingLogs.length,
      totalSlips: slipLogs.length,
    };
  }, [logs, dateColumns]);

  const handleCellClick = (
    hero: ChildHero,
    habit: HabitRule,
    dateStr: string,
    dayLabel: string
  ) => {
    setActiveCellModal({ hero, habit, dateStr, dayLabel });
  };

  return (
    <div className="space-y-4">
      {/* 1. BARRA DE CONTROL EN PERGAMINO CÁLIDO */}
      <div className="parchment-panel rounded-2xl p-4 sm:p-5 space-y-3.5">
        {/* Encabezado + selector de fechas */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-black text-[#362216] flex items-center gap-2">
              <FileSpreadsheet className="w-5 h-5 text-[#7A4B2A]" />
              <span>Sábana Semanal</span>
              <span className="px-2 py-0.5 rounded-full bg-[#EFE4CE] text-[#5C341A] border border-[#D3BE97] text-[11px] font-black">
                {displayHabits.length} hábitos
              </span>
            </h3>
            <p className="text-xs text-[#644836] mt-0.5">
              Toca cualquier celda para acreditar actividades pasadas, aprobar o corregir registros.
            </p>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <div className="flex items-center bg-[#FAF1DE] border border-[#C8AE82] rounded-xl p-1">
              <button
                type="button"
                onClick={() => setWeekOffset((prev) => prev - 1)}
                title="Semana anterior"
                className="p-1.5 rounded-lg hover:bg-[#EFE1C2] text-[#5C341A] cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="px-2.5 text-xs font-black text-[#362216] whitespace-nowrap inline-flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#7A4B2A]" />
                {dateRangeLabel}
              </span>
              <button
                type="button"
                onClick={() => setWeekOffset((prev) => prev + 1)}
                title="Semana siguiente"
                className="p-1.5 rounded-lg hover:bg-[#EFE1C2] text-[#5C341A] cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {weekOffset !== 0 && (
              <button
                type="button"
                onClick={() => setWeekOffset(0)}
                className="px-3 py-1.5 rounded-xl bg-[#FBEAC2] hover:bg-[#F5DCA2] text-[#7A4B16] border border-[#D49B42] text-xs font-black cursor-pointer"
              >
                Esta semana
              </button>
            )}

            <div className="flex rounded-xl bg-[#FAF1DE] border border-[#C8AE82] p-0.5">
              <button
                type="button"
                onClick={() => setViewDays(7)}
                className={`px-2.5 py-1 rounded-lg text-xs font-black transition-all cursor-pointer ${
                  viewDays === 7
                    ? 'bg-[#7A4B2A] text-[#FFFBF2]'
                    : 'text-[#5C341A] hover:bg-[#EFE1C2]'
                }`}
              >
                7 días
              </button>
              <button
                type="button"
                onClick={() => setViewDays(14)}
                className={`px-2.5 py-1 rounded-lg text-xs font-black transition-all cursor-pointer ${
                  viewDays === 14
                    ? 'bg-[#7A4B2A] text-[#FFFBF2]'
                    : 'text-[#5C341A] hover:bg-[#EFE1C2]'
                }`}
              >
                14 días
              </button>
            </div>

            <button
              type="button"
              onClick={() => setShowExtraKpis((prev) => !prev)}
              title="Mostrar u ocultar columnas secundarias (Rev., Desl., XP, Oro)"
              className={`px-2.5 py-1.5 rounded-xl text-xs font-black border inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                showExtraKpis
                  ? 'bg-[#7A4B2A] text-[#FFFBF2] border-[#4A2812]'
                  : 'bg-[#FAF1DE] hover:bg-[#EFE1C2] text-[#5C341A] border-[#C8AE82]'
              }`}
            >
              <Columns3 className="w-3.5 h-3.5" />
              <span>{showExtraKpis ? 'Vista simple' : 'Más datos'}</span>
            </button>
          </div>
        </div>

        {/* Filtros de Tipo y Estado (100% alto contraste!) */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 pt-3 border-t border-[#E6D5B8]">
          {/* Tipo: Todas / Misiones / Deslices */}
          <div className="flex items-center gap-1 bg-[#F4E9D2] p-1 rounded-xl border border-[#D4BF99]">
            <button
              type="button"
              onClick={() => setTypeFilter('all')}
              className={`px-3 py-1 rounded-lg text-xs font-black transition-all cursor-pointer ${
                typeFilter === 'all'
                  ? 'bg-[#7A4B2A] text-[#FFFBF2] shadow-xs'
                  : 'text-[#5C341A] hover:bg-[#EADBC0]'
              }`}
            >
              Todas ({habits.length})
            </button>
            <button
              type="button"
              onClick={() => setTypeFilter('positive')}
              className={`px-3 py-1 rounded-lg text-xs font-black transition-all cursor-pointer ${
                typeFilter === 'positive'
                  ? 'bg-[#3E773B] text-[#FFFBF2] shadow-xs'
                  : 'text-[#245323] hover:bg-[#E1EFE0]'
              }`}
            >
              Aciertos ({positiveHabitsCount})
            </button>
            <button
              type="button"
              onClick={() => setTypeFilter('slip')}
              className={`inline-flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-black transition-all cursor-pointer ${
                typeFilter === 'slip'
                  ? 'bg-[#B94A38] text-[#FFFBF2] shadow-xs'
                  : 'text-[#8F2D20] hover:bg-[#FBE8E4]'
              }`}
            >
              <AlertTriangle className="w-3 h-3" />
              <span>Deslices ({negativeHabitsCount})</span>
            </button>
          </div>

          {/* Chips de estado */}
          <div className="flex items-center gap-1.5 flex-wrap">
            <button
              type="button"
              onClick={() => setStatusFilter('all')}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-black border transition-all cursor-pointer ${
                statusFilter === 'all'
                  ? 'bg-[#7A4B2A] text-[#FFFBF2] border-[#4A2812]'
                  : 'bg-[#FDF8EC] text-[#5C341A] border-[#D3BE97] hover:bg-[#EFE1C2]'
              }`}
            >
              Todos ({globalSummary.totalApproved + globalSummary.totalPending})
            </button>
            <button
              type="button"
              onClick={() => setStatusFilter('approved')}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-black border transition-all cursor-pointer ${
                statusFilter === 'approved'
                  ? 'bg-[#3E773B] text-[#FFFBF2] border-[#264A23]'
                  : 'bg-[#EEF6EC] text-[#245323] border-[#9BC294] hover:bg-[#DCECD5]'
              }`}
            >
              <Check className="w-3 h-3 stroke-[3]" />
              <span>Aprobados ({globalSummary.totalApproved})</span>
            </button>
            <button
              type="button"
              onClick={() => setStatusFilter('pending')}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-black border transition-all cursor-pointer ${
                statusFilter === 'pending'
                  ? 'bg-[#C67C23] text-[#FFFBF2] border-[#8A5112]'
                  : 'bg-[#FDF4DF] text-[#8A5112] border-[#D9A756] hover:bg-[#FBEAC2]'
              }`}
            >
              <Clock className="w-3 h-3" />
              <span>Pendientes ({globalSummary.totalPending})</span>
            </button>
            <button
              type="button"
              onClick={() => setStatusFilter('slip')}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-black border transition-all cursor-pointer ${
                statusFilter === 'slip'
                  ? 'bg-[#B94A38] text-[#FFFBF2] border-[#7D2216]'
                  : 'bg-[#FBE8E4] text-[#8F2D20] border-[#DCA195] hover:bg-[#F5D3CC]'
              }`}
            >
              <AlertTriangle className="w-3 h-3" />
              <span>Deslices ({globalSummary.totalSlips})</span>
            </button>
          </div>
        </div>

        {/* Selector de Héroes (insignias ilustradas) + Categoría + Buscador */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 pt-2">
          <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pb-1 sm:pb-0">
            <button
              type="button"
              onClick={() => setSelectedHeroId('all')}
              className={`px-3 py-1.5 rounded-full text-xs font-black border-[1.5px] transition-all cursor-pointer whitespace-nowrap ${
                selectedHeroId === 'all'
                  ? 'bg-[#7A4B2A] text-[#FFFBF2] border-[#4A2812]'
                  : 'bg-[#FAF1DE] hover:bg-[#EFE1C2] text-[#5C341A] border-[#C8AE82]'
              }`}
            >
              Todos los niños
            </button>
            {heroes.map((hero) => {
              const isSel = selectedHeroId === hero.id;
              const portraitSrc = getHeroPortraitIllustration(hero);
              return (
                <button
                  key={hero.id}
                  type="button"
                  onClick={() => setSelectedHeroId(hero.id)}
                  className={`flex items-center gap-1.5 pl-1 pr-3 py-1 rounded-full text-xs font-black border-[1.5px] transition-all cursor-pointer whitespace-nowrap ${
                    isSel
                      ? 'bg-[#7A4B2A] text-[#FFFBF2] border-[#4A2812]'
                      : 'bg-[#FAF1DE] hover:bg-[#EFE1C2] text-[#362216] border-[#C8AE82]'
                  }`}
                >
                  <img
                    src={portraitSrc}
                    alt={hero.name}
                    className="w-6 h-6 rounded-full object-cover border border-[#D4B073] bg-[#FDF8EC]"
                  />
                  <span>{hero.name}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-3 py-1.5 rounded-xl bg-[#FDF8EC] border border-[#C8AE82] text-xs text-[#362216] font-bold focus:outline-none focus:border-[#7A4B2A]"
            >
              {HABIT_CATEGORY_OPTIONS.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {opt.id === 'all' ? 'Todas las categorías' : opt.label}
                </option>
              ))}
            </select>

            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-[#8C6D53]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filtrar misión..."
                className="pl-8 pr-3 py-1.5 rounded-xl bg-[#FDF8EC] border border-[#C8AE82] text-xs text-[#362216] placeholder-[#9E8068] focus:outline-none focus:border-[#7A4B2A] w-36 sm:w-44"
              />
            </div>
          </div>
        </div>
      </div>

      {/* 2. TABLA DE SÁBANA SEMANAL EN PERGAMINO */}
      <div className="rounded-2xl border-2 border-[#C8AE82] bg-[#FDF8EC] shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[740px]">
            <thead>
              <tr className="bg-[#EFE4CE] border-b-2 border-[#D3BE97] text-[11px] font-black uppercase tracking-wider text-[#5C341A]">
                <th className="py-3 px-3.5 sticky left-0 z-30 bg-[#EFE4CE] min-w-[132px] border-r border-[#D8C39E]">
                  Héroe
                </th>
                <th className="py-3 px-3.5 sticky left-[132px] z-30 bg-[#EFE4CE] min-w-[195px] border-r border-[#D8C39E]">
                  Misión / Hábito
                </th>
                {dateColumns.map((col) => (
                  <th
                    key={col.dateStr}
                    className={`py-2.5 px-1.5 text-center min-w-[54px] border-r border-[#DFCFAF] ${
                      col.isToday
                        ? 'bg-[#FBEAC2] text-[#7A4B16] border-b-2 border-b-[#C67C23]'
                        : 'text-[#644836]'
                    }`}
                  >
                    <div className="text-[10px] font-bold">
                      {col.isToday ? 'Hoy' : col.dayName}
                    </div>
                    <div
                      className={`text-xs font-black mt-0.5 ${
                        col.isToday ? 'text-[#362216]' : 'text-[#5C341A]'
                      }`}
                    >
                      {col.dayNum}
                    </div>
                  </th>
                ))}
                <th
                  title="Total cumplidas"
                  className="py-3 px-2 text-center min-w-[52px] bg-[#E5F0E3] text-[#245323] border-r border-[#D8C39E]"
                >
                  Cumpl.
                </th>
                <th
                  title="En revisión"
                  className={`py-3 px-2 text-center min-w-[48px] bg-[#FAF0D7] text-[#8A5112] border-r border-[#D8C39E] ${
                    showExtraKpis ? 'table-cell' : 'hidden'
                  }`}
                >
                  Rev.
                </th>
                <th
                  title="Deslices"
                  className={`py-3 px-2 text-center min-w-[48px] bg-[#FBE8E4] text-[#8F2D20] border-r border-[#D8C39E] ${
                    showExtraKpis ? 'table-cell' : 'hidden'
                  }`}
                >
                  Desl.
                </th>
                <th
                  title="XP total"
                  className={`py-3 px-2 text-center min-w-[54px] bg-[#EFE4CE] text-[#2F6832] border-r border-[#D8C39E] ${
                    showExtraKpis ? 'table-cell' : 'hidden'
                  }`}
                >
                  XP
                </th>
                <th
                  title="Oro total"
                  className={`py-3 px-2 text-center min-w-[48px] bg-[#EFE4CE] text-[#8A5416] border-r border-[#D8C39E] ${
                    showExtraKpis ? 'table-cell' : 'hidden'
                  }`}
                >
                  Oro
                </th>
                <th
                  title="Porcentaje semanal"
                  className="py-3 px-2.5 text-center min-w-[60px] bg-[#EFE4CE] text-[#362216]"
                >
                  % Sem.
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[#E6D5B8] text-xs">
              {displayHeroes.flatMap((hero) =>
                displayHabits.map((habit) => (
                  <MatrixHabitRow
                    key={`${hero.id}-${habit.id}`}
                    hero={hero}
                    habit={habit}
                    dateColumns={dateColumns}
                    logs={logs}
                    statusFilter={statusFilter}
                    showExtraKpis={showExtraKpis}
                    onCellClick={handleCellClick}
                  />
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* 3. MODAL DE CELDA */}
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
