import React from 'react';
import { TransactionLog, ChildHero } from '../types';
import { getHeroPortraitIllustration } from '../data/heroEvolutionData';
import { getCategoryLabel } from '../utils/categoryLabels';
import { CheckCircle2, X, Clock, Gift } from 'lucide-react';

interface ParentApprovalQueueProps {
  logs: TransactionLog[];
  heroes: ChildHero[];
  onApproveLog: (logId: string) => void;
  onRejectLog: (logId: string) => void;
  pendingRedemptionsCount?: number;
  onGoToRewards?: () => void;
}

export const ParentApprovalQueue: React.FC<ParentApprovalQueueProps> = ({
  logs,
  heroes,
  onApproveLog,
  onRejectLog,
  pendingRedemptionsCount = 0,
  onGoToRewards,
}) => {
  const pendingLogs = logs.filter(
    (l) => l.actionType === 'positive_habit' && l.parentApproved === false
  );

  const formatTime = (isoString: string) => {
    try {
      const date = new Date(isoString);
      return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    } catch {
      return '';
    }
  };

  if (pendingLogs.length === 0) {
    return (
      <div className="parchment-panel rounded-2xl p-8 text-center flex flex-col items-center justify-center gap-3">
        <div className="w-12 h-12 rounded-2xl bg-[#E1EFE0] border border-[#9BC294] flex items-center justify-center text-[#2F6832]">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <h4 className="text-base font-black text-[#362216]">
          Todo al día: no hay misiones por aprobar
        </h4>
        <p className="text-xs text-[#644836] max-w-sm">
          Todas las actividades reportadas por los niños ya fueron validadas.
        </p>

        {pendingRedemptionsCount > 0 && onGoToRewards && (
          <div className="mt-2 p-3.5 rounded-2xl bg-[#FDF4DF] border-[1.5px] border-[#D9A756] flex items-center justify-between gap-3 max-w-md w-full">
            <div className="flex items-center gap-2.5 text-left">
              <Gift className="w-5 h-5 text-[#B45309] shrink-0" />
              <div>
                <span className="text-xs font-black text-[#7A4B16] block">
                  {pendingRedemptionsCount} canje{pendingRedemptionsCount > 1 ? 's' : ''} de premio pendiente{pendingRedemptionsCount > 1 ? 's' : ''}
                </span>
                <span className="text-[11px] text-[#644836] block">
                  Puedes aprobarlos en Premios y Canjes.
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={onGoToRewards}
              className="px-3.5 py-1.5 rounded-xl btn-rpg-amber font-black text-xs cursor-pointer shrink-0"
            >
              Ver Canjes
            </button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Encabezado limpio con badge de conteo */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[#D8C39E]">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-[#FBEAC2] border border-[#D49B42] flex items-center justify-center text-[#9A5B14] shrink-0">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-black text-[#362216] flex items-center gap-2">
              <span>Misiones Por Aprobar</span>
              <span className="px-2.5 py-0.5 rounded-full bg-[#C67C23] text-[#FFFBF2] text-xs font-black">
                {pendingLogs.length}
              </span>
            </h3>
            <p className="text-xs text-[#644836]">
              Confirma cada actividad realizada para liberar XP y monedas al héroe.
            </p>
          </div>
        </div>
      </div>

      {/* Tarjetas sólidas de alto contraste */}
      <div className="space-y-2.5">
        {pendingLogs.map((log) => {
          const hero = heroes.find((h) => h.id === log.childId);
          const portraitSrc = hero ? getHeroPortraitIllustration(hero) : undefined;

          return (
            <div
              key={log.id}
              className="rounded-2xl bg-[#FDF8EC] border-[1.5px] border-[#D3BE97] border-l-4 border-l-[#CE852B] p-4 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-3.5 transition-all hover:border-[#B59264]"
            >
              <div className="flex items-start gap-3 flex-1 min-w-0">
                {portraitSrc ? (
                  <img
                    src={portraitSrc}
                    alt={log.childName}
                    className="w-11 h-11 rounded-full object-cover border-2 border-[#8C5A2B] bg-[#F5EBD6] shrink-0"
                  />
                ) : (
                  <div className="w-11 h-11 rounded-full bg-[#EFE4CE] border-2 border-[#8C5A2B] flex items-center justify-center text-sm font-black text-[#5C341A] shrink-0">
                    {log.childName.charAt(0)}
                  </div>
                )}

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-black text-[#7A4B2A]">
                      {log.childName}
                    </span>
                    <span className="text-[10.5px] font-bold px-2 py-0.5 rounded-md bg-[#EFE4CE] text-[#5C341A] border border-[#D4BF99]">
                      {getCategoryLabel(log.category)}
                    </span>
                    <span className="text-[11px] text-[#7A5E48] font-semibold">
                      {formatTime(log.timestamp)}
                    </span>
                  </div>

                  {/* Título sólido de máximo contraste */}
                  <h4 className="text-[15px] font-black text-[#2F1E14] mt-1 leading-snug">
                    {log.habitTitle}
                  </h4>

                  <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                    <span className="text-[11px] font-extrabold px-2 py-0.5 rounded-md bg-[#E1EFE0] text-[#245323] border border-[#BFD8BC]">
                      +{log.xpDelta} XP
                    </span>
                    {log.coinDelta > 0 && (
                      <span className="text-[11px] font-extrabold px-2 py-0.5 rounded-md bg-[#F8EBC7] text-[#8A5416] border border-[#E5CC8E]">
                        +{log.coinDelta} Oro
                      </span>
                    )}
                    {log.note && (
                      <span className="text-[11px] text-[#644836] italic truncate max-w-xs">
                        {log.note}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Acciones: Validar y Aprobar protagonista en verde musgo; Rechazar discreto */}
              <div className="flex items-center gap-2 shrink-0 self-end md:self-center">
                <button
                  type="button"
                  onClick={() => onRejectLog(log.id)}
                  className="px-3 py-2 rounded-xl bg-[#FAF1DE] hover:bg-[#FBE6E3] text-[#8F2D20] border border-[#D8C39E] hover:border-[#DCA195] text-xs font-bold inline-flex items-center gap-1 transition-colors cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>Rechazar</span>
                </button>

                <button
                  type="button"
                  onClick={() => onApproveLog(log.id)}
                  className="px-4 py-2 rounded-xl btn-rpg-forest text-xs font-black inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Validar y Aprobar</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
