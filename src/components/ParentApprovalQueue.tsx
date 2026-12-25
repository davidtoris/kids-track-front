'use client';

import React from 'react';
import { TransactionLog, ChildHero } from '../types';
import { CheckCircle2, XCircle, Clock, Sparkles, Award, Gift } from 'lucide-react';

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
      <div className="p-6 rounded-3xl bg-slate-900/60 border border-slate-800 text-center flex flex-col items-center justify-center gap-3 py-8">
        <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <span className="text-base font-black text-white">
          No hay misiones de hábitos pendientes de aprobación
        </span>
        <span className="text-xs text-slate-400 max-w-sm">
          Todas las misiones reportadas por los niños han sido validadas.
        </span>

        {pendingRedemptionsCount > 0 && onGoToRewards && (
          <div className="mt-2 p-3.5 rounded-2xl bg-amber-950/30 border border-amber-500/40 flex items-center justify-between gap-3 max-w-md w-full">
            <div className="flex items-center gap-2.5 text-left">
              <Gift className="w-5 h-5 text-amber-400 shrink-0" />
              <div>
                <span className="text-xs font-black text-amber-300 block">
                  Tienes {pendingRedemptionsCount} canje{pendingRedemptionsCount > 1 ? 's' : ''} de premio pendiente{pendingRedemptionsCount > 1 ? 's' : ''}
                </span>
                <span className="text-[11px] text-slate-400 block">
                  Los canjes de la tienda se aprueban en Premios y Canjes.
                </span>
              </div>
            </div>
            <button
              onClick={onGoToRewards}
              className="px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs transition-all cursor-pointer shrink-0"
            >
              Ver Canjes
            </button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="p-5 rounded-3xl bg-gradient-to-r from-amber-950/40 via-purple-950/30 to-slate-900 border border-amber-500/40 shadow-xl space-y-4 animate-in fade-in duration-300">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
            <Clock className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h4 className="text-base font-black text-white flex items-center gap-2">
              <span>Misiones Pendientes de Aprobación</span>
              <span className="px-2 py-0.5 rounded-full bg-amber-500 text-slate-950 text-xs font-black">
                {pendingLogs.length}
              </span>
            </h4>
            <p className="text-xs text-slate-300">
              Valida que la actividad se haya realizado correctamente para liberar la recompensa:
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {pendingLogs.map((log) => {
          const hero = heroes.find((h) => h.id === log.childId);
          const archetypeIcon =
            hero?.archetype === 'knight'
              ? '🛡️'
              : hero?.archetype === 'monster'
              ? '🐉'
              : hero?.archetype === 'wizard'
              ? '🧙'
              : '⚡';

          return (
            <div
              key={log.id}
              className="p-4 rounded-2xl bg-slate-900/90 border border-slate-700/80 hover:border-amber-500/50 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-md"
            >
              <div className="flex items-start gap-3 flex-1 min-w-0">
                <div className="w-11 h-11 rounded-2xl bg-indigo-500/20 border border-indigo-500/40 flex items-center justify-center text-xl shrink-0">
                  {archetypeIcon}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-black text-indigo-300 uppercase tracking-wide">
                      {log.childName}
                    </span>
                    <span className="text-[11px] text-slate-400 font-bold">
                      • {formatTime(log.timestamp)}
                    </span>
                  </div>
                  <h5 className="text-sm sm:text-base font-extrabold text-white truncate mt-0.5">
                    {log.habitTitle}
                  </h5>
                  <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                    <span className="text-xs font-black px-2 py-0.5 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                      +{log.xpDelta} XP
                    </span>
                    <span className="text-xs font-black px-2 py-0.5 rounded-lg bg-amber-500/20 text-amber-300 border border-amber-500/30">
                      +{log.coinDelta} 🪙
                    </span>
                    <span className="text-[11px] text-slate-400 italic">
                      {log.note || 'Pendiente de revisión'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0 self-end md:self-center">
                <button
                  onClick={() => onRejectLog(log.id)}
                  className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-rose-950/50 text-slate-300 hover:text-rose-300 border border-slate-700 hover:border-rose-500/40 text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer"
                >
                  <XCircle className="w-4 h-4 text-rose-400" />
                  <span>Aún no está listo</span>
                </button>

                <button
                  onClick={() => onApproveLog(log.id)}
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 text-xs font-black flex items-center gap-1.5 shadow-md shadow-emerald-500/20 transition-all hover:scale-102 active:scale-95 cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4 text-slate-950" />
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
