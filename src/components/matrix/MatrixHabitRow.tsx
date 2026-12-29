import React from 'react';
import { ChildHero, HabitRule, TransactionLog } from '../../types';
import { getHeroPortraitIllustration } from '../../data/heroEvolutionData';
import { getCategoryLabel } from '../../utils/categoryLabels';
import { Check, Clock, AlertTriangle } from 'lucide-react';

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
  showExtraKpis?: boolean;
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
  showExtraKpis = false,
  onCellClick,
}) => {
  const isDesliz = habit.type === 'slip';
  const portraitSrc = getHeroPortraitIllustration(hero);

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

    const slipLogs = matchingLogs.filter(
      (l) => l.actionType === 'slip_heart_loss' || l.heartDelta < 0
    );
    const regularLogs = matchingLogs.filter(
      (l) => l.actionType !== 'slip_heart_loss' && l.heartDelta >= 0
    );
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
    if (isPending) habitPendingTotal += pendingLogs.length;
    if (isSlip) habitSlipTotal += slipLogs.length;

    return { col, isApproved, isPending, isSlip, count };
  });

  const targetExpected = habit.targetPerDay * dateColumns.length;
  const complianceRate = isDesliz
    ? 0
    : Math.min(100, Math.round((habitApprovedTotal / (targetExpected || 1)) * 100));

  if (statusFilter === 'approved' && habitApprovedTotal === 0) return null;
  if (statusFilter === 'pending' && habitPendingTotal === 0) return null;
  if (statusFilter === 'slip' && habitSlipTotal === 0) return null;
  if (statusFilter === 'empty' && (habitApprovedTotal > 0 || habitSlipTotal > 0)) return null;

  return (
    <tr
      className={`transition-colors group ${
        isDesliz
          ? 'bg-[#FDF5F3] hover:bg-[#FBE8E4]/75 border-l-4 border-l-[#B94A38]'
          : 'bg-[#FDF8EC] hover:bg-[#F6ECDA] border-l-4 border-l-[#3E773B]'
      }`}
    >
      {/* Columna fija 1: Héroe */}
      <td
        className={`py-2.5 px-3.5 sticky left-0 z-20 border-r border-[#E6D5B8] ${
          isDesliz
            ? 'bg-[#FDF5F3] group-hover:bg-[#FBE8E4]'
            : 'bg-[#FDF8EC] group-hover:bg-[#F6ECDA]'
        }`}
      >
        <div className="flex items-center gap-2">
          <img
            src={portraitSrc}
            alt={hero.name}
            className="w-7 h-7 rounded-full object-cover border border-[#8C5A2B] bg-[#FAF1DE] shrink-0"
          />
          <div className="min-w-0">
            <span className="font-black text-[#362216] block truncate">{hero.name}</span>
            <span className="text-[10px] text-[#7A5E48] font-bold block">Nv. {hero.level}</span>
          </div>
        </div>
      </td>

      {/* Columna fija 2: Misión / Hábito */}
      <td
        className={`py-2.5 px-3.5 sticky left-[132px] z-20 border-r border-[#E6D5B8] ${
          isDesliz
            ? 'bg-[#FDF5F3] group-hover:bg-[#FBE8E4]'
            : 'bg-[#FDF8EC] group-hover:bg-[#F6ECDA]'
        }`}
      >
        <div className="min-w-0">
          <span
            className={`font-black block truncate ${
              isDesliz ? 'text-[#7D2216]' : 'text-[#2F1E14]'
            }`}
          >
            {habit.title}
          </span>

          <div className="flex items-center gap-1.5 mt-1 flex-wrap">
            {isDesliz ? (
              <span className="text-[9.5px] font-black px-1.5 py-0.5 rounded bg-[#FBE8E4] text-[#8F2D20] border border-[#DCA195]">
                Desliz · -1 ♥
              </span>
            ) : (
              <span className="text-[9.5px] font-black px-1.5 py-0.5 rounded bg-[#E1EFE0] text-[#245323] border border-[#BFD8BC]">
                +{habit.xpValue} XP
              </span>
            )}

            <span className="text-[9.5px] font-bold px-1.5 py-0.5 rounded bg-[#EFE4CE] text-[#5C341A] border border-[#D8C39E]">
              {getCategoryLabel(habit.category)}
            </span>
          </div>
        </div>
      </td>

      {/* Celdas diarias (resaltando Hoy) */}
      {cells.map(({ col, isApproved, isPending, isSlip, count }) => (
        <td
          key={col.dateStr}
          onClick={() =>
            onCellClick(hero, habit, col.dateStr, `${col.dayName} ${col.dayNum} ${col.monthName}`)
          }
          title="Clic para acreditar, aprobar o corregir"
          className={`py-2 px-1 text-center border-r border-[#EADBC0] transition-colors cursor-pointer select-none ${
            col.isToday ? 'bg-[#FDF3D7]/80' : ''
          } hover:bg-[#F5E4BE]`}
        >
          <div className="flex items-center justify-center min-h-[30px]">
            {isSlip ? (
              <div
                title="Desliz registrado (-1 vida)"
                className="w-7 h-7 rounded-lg bg-[#FBE8E4] border border-[#C96B5C] text-[#8F2D20] font-black text-xs flex items-center justify-center"
              >
                <AlertTriangle className="w-3.5 h-3.5 text-[#B94A38]" />
              </div>
            ) : isApproved ? (
              <div
                title={`${count} vez${count > 1 ? 'es' : ''} aprobada`}
                className="w-7 h-7 rounded-lg bg-[#DCECD5] border border-[#5C9658] text-[#245323] font-black text-xs flex items-center justify-center"
              >
                {count > 1 ? count : <Check className="w-3.5 h-3.5 stroke-[3]" />}
              </div>
            ) : isPending ? (
              <div
                title="Pendiente de aprobación"
                className="w-7 h-7 rounded-lg bg-[#FBEAC2] border border-[#C67C23] text-[#8A5112] font-black text-xs flex items-center justify-center"
              >
                <Clock className="w-3.5 h-3.5" />
              </div>
            ) : (
              <span className="text-[#C9B38C] text-xs font-bold">·</span>
            )}
          </div>
        </td>
      ))}

      {/* KPI principal: Cumplidas */}
      <td className="py-2 px-2 text-center border-r border-[#E6D5B8] font-black text-[#245323] bg-[#EEF6EC]/60">
        {isDesliz ? '—' : habitApprovedTotal}
      </td>

      {/* KPIs secundarios (colapsados por defecto) */}
      <td
        className={`py-2 px-2 text-center border-r border-[#E6D5B8] font-black text-[#8A5112] bg-[#FDF4DF]/60 ${
          showExtraKpis ? 'table-cell' : 'hidden'
        }`}
      >
        {isDesliz ? '—' : habitPendingTotal > 0 ? habitPendingTotal : '—'}
      </td>

      <td
        className={`py-2 px-2 text-center border-r border-[#E6D5B8] font-black text-[#8F2D20] bg-[#FBE8E4]/60 ${
          showExtraKpis ? 'table-cell' : 'hidden'
        }`}
      >
        {habitSlipTotal > 0 ? `-${habitSlipTotal}` : '—'}
      </td>

      <td
        className={`py-2 px-2 text-center border-r border-[#E6D5B8] font-extrabold text-[#2F6832] ${
          showExtraKpis ? 'table-cell' : 'hidden'
        }`}
      >
        {isDesliz ? '0' : `+${habitXpTotal}`}
      </td>

      <td
        className={`py-2 px-2 text-center border-r border-[#E6D5B8] font-extrabold text-[#8A5416] ${
          showExtraKpis ? 'table-cell' : 'hidden'
        }`}
      >
        {isDesliz ? '0' : habitCoinsTotal > 0 ? `+${habitCoinsTotal}` : '0'}
      </td>

      {/* Porcentaje semanal */}
      <td className="py-2 px-2.5 text-center font-black">
        {isDesliz ? (
          <span className="px-2 py-0.5 rounded-md text-[10px] font-black bg-[#FBE8E4] text-[#8F2D20] border border-[#DCA195]">
            Desliz
          </span>
        ) : (
          <span
            className={`px-2 py-0.5 rounded-md text-[10px] font-black border ${
              complianceRate >= 80
                ? 'bg-[#DCECD5] text-[#245323] border-[#9BC294]'
                : complianceRate >= 50
                ? 'bg-[#FBEAC2] text-[#8A5112] border-[#D9A756]'
                : 'bg-[#EFE4CE] text-[#644836] border-[#D3BE97]'
            }`}
          >
            {complianceRate}%
          </span>
        )}
      </td>
    </tr>
  );
};
