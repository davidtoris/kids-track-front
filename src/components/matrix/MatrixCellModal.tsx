'use client';

import React, { useState } from 'react';
import { ChildHero, HabitRule, TransactionLog } from '../../types';
import { sounds } from '../../utils/sound';
import { triggerConfetti } from '../../utils/confetti';
import { 
  X, 
  Info, 
  Check, 
  Zap, 
  Trash2, 
  Plus, 
  AlertTriangle, 
  Coins, 
  Sparkles,
  Heart
} from 'lucide-react';

interface MatrixCellModalProps {
  hero: ChildHero;
  habit: HabitRule;
  dateStr: string;
  dayLabel: string;
  matchingLogs: TransactionLog[];
  onClose: () => void;
  onApproveLog?: (logId: string) => void;
  onRejectLog?: (logId: string) => void;
  onDeleteLog?: (logId: string) => void;
  onQuickLogHabit?: (childId: string, habit: HabitRule, customNote?: string, targetDate?: string) => void;
}

export const MatrixCellModal: React.FC<MatrixCellModalProps> = ({
  hero,
  habit,
  dateStr,
  dayLabel,
  matchingLogs,
  onClose,
  onApproveLog,
  onRejectLog,
  onDeleteLog,
  onQuickLogHabit,
}) => {
  const [modalNote, setModalNote] = useState<string>('');
  const [showAddForm, setShowAddForm] = useState<boolean>(matchingLogs.length === 0);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const isDesliz = habit.type === 'slip';

  const handleAction = async () => {
    if (!onQuickLogHabit) return;
    setIsSubmitting(true);
    try {
      if (isDesliz) {
        sounds.playHeartLost();
        await onQuickLogHabit(
          hero.id,
          habit,
          modalNote.trim() || `Desliz registrado para ${dayLabel}`,
          dateStr
        );
      } else {
        sounds.playQuestComplete();
        triggerConfetti({ count: 50, type: 'gold' });
        await onQuickLogHabit(
          hero.id,
          habit,
          modalNote.trim() || `Acreditado en sábana para ${dayLabel}`,
          dateStr
        );
      }
      setModalNote('');
      setShowAddForm(false);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className={`w-full max-w-lg glass-panel rounded-3xl p-6 border shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto ${
        isDesliz ? 'border-rose-500/40 shadow-rose-950/30' : 'border-indigo-500/40 shadow-indigo-950/30'
      }`}>
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-3 border-b border-slate-700/60 pb-3">
          <div>
            <span className={`text-xs font-black uppercase tracking-wider flex items-center gap-1.5 ${
              isDesliz ? 'text-rose-400' : 'text-indigo-400'
            }`}>
              {isDesliz ? <AlertTriangle className="w-3.5 h-3.5 text-rose-400" /> : <Info className="w-3.5 h-3.5 text-indigo-400" />}
              {isDesliz ? 'Auditoría de Desliz (Hábito Negativo)' : 'Detalle de Misión y Edición'}
            </span>
            <h4 className="text-lg font-black text-white mt-0.5 flex items-center gap-2">
              <span>{habit.title}</span>
              <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-full ${
                isDesliz 
                  ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40' 
                  : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
              }`}>
                {isDesliz ? '⚠️ Desliz' : '⚡ Misión'}
              </span>
            </h4>
            <p className="text-xs text-slate-300 mt-0.5 flex items-center gap-2">
              <span className="font-bold text-amber-400">{hero.name}</span>
              <span>•</span>
              <span className="text-slate-400">{dayLabel} ({dateStr})</span>
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="space-y-4">
          {/* Existing Logs List */}
          {matchingLogs.length > 0 && (
            <div className="space-y-2.5">
              <span className="text-xs font-black uppercase tracking-wider text-slate-400 block">
                Registros en esta fecha ({matchingLogs.length}):
              </span>

              <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                {matchingLogs.map((log) => {
                  const isApproved = log.parentApproved !== false;
                  const isSlipLog = log.actionType === 'slip_heart_loss' || log.heartDelta < 0;

                  return (
                    <div
                      key={log.id}
                      className={`p-3 rounded-2xl border transition-all space-y-2 ${
                        isSlipLog
                          ? 'bg-rose-950/30 border-rose-500/50'
                          : isApproved
                          ? 'bg-emerald-950/20 border-emerald-500/30'
                          : 'bg-amber-950/25 border-amber-500/40'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span
                            className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-full ${
                              isSlipLog
                                ? 'bg-rose-500/30 text-rose-300 border border-rose-500/40'
                                : isApproved
                                ? 'bg-emerald-500/25 text-emerald-300 border border-emerald-500/30'
                                : 'bg-amber-500/25 text-amber-300 border border-amber-500/30 animate-pulse'
                            }`}
                          >
                            {isSlipLog ? '⚠️ Desliz (-1 ❤️)' : isApproved ? '✅ Aprobado' : '⏳ En Revisión'}
                          </span>
                          <span className="text-[11px] text-slate-400 font-bold">
                            {new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>

                        {/* Delete Log Button (Revert credits/heart) */}
                        {onDeleteLog && (
                          <button
                            onClick={() => {
                              if (confirm(isSlipLog ? '¿Eliminar este registro de desliz y devolver el corazón al héroe?' : '¿Eliminar este registro y revertir las monedas/XP otorgadas?')) {
                                sounds.playTrash();
                                onDeleteLog(log.id);
                              }
                            }}
                            title="Eliminar y corregir balance"
                            className="p-1.5 rounded-lg bg-slate-800 hover:bg-rose-900/60 text-slate-400 hover:text-rose-300 border border-slate-700 transition-all cursor-pointer flex items-center gap-1 text-[11px] font-bold"
                          >
                            <Trash2 className="w-3.5 h-3.5 text-rose-400" />
                            <span>{isSlipLog ? 'Devolver ❤️' : 'Eliminar'}</span>
                          </button>
                        )}
                      </div>

                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 text-xs font-extrabold text-white">
                          {log.xpDelta > 0 && <span className="text-emerald-300">+{log.xpDelta} XP</span>}
                          {log.coinDelta > 0 && <span className="text-amber-300">+{log.coinDelta} 🪙</span>}
                          {log.heartDelta < 0 && <span className="text-rose-400 font-black">{log.heartDelta} ❤️</span>}
                          {log.note && (
                            <span className="text-slate-400 font-normal italic truncate max-w-xs">
                              • {log.note}
                            </span>
                          )}
                        </div>

                        {/* Approve / Reject pending */}
                        {!isApproved && onApproveLog && (
                          <div className="flex items-center gap-1.5 shrink-0">
                            {onRejectLog && (
                              <button
                                onClick={() => onRejectLog(log.id)}
                                className="px-2 py-1 rounded-lg bg-slate-800 hover:bg-rose-950/60 text-rose-300 border border-slate-700 text-[11px] font-bold transition-all cursor-pointer"
                              >
                                Rechazar
                              </button>
                            )}
                            <button
                              onClick={() => onApproveLog(log.id)}
                              className="px-3 py-1 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-[11px] font-black shadow-md shadow-emerald-500/25 transition-all cursor-pointer flex items-center gap-1"
                            >
                              <Check className="w-3 h-3 stroke-[3]" />
                              <span>Aprobar</span>
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {!showAddForm && (
                <button
                  onClick={() => setShowAddForm(true)}
                  className={`w-full py-2 px-3 rounded-xl border border-dashed text-xs font-black flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                    isDesliz
                      ? 'bg-rose-950/20 hover:bg-rose-950/40 border-rose-500/30 text-rose-300'
                      : 'bg-indigo-950/20 hover:bg-indigo-950/40 border-indigo-500/30 text-indigo-300'
                  }`}
                >
                  <Plus className="w-4 h-4" />
                  <span>{isDesliz ? 'Registrar otro desliz en esta fecha' : 'Agregar / Acreditar otro registro en esta fecha'}</span>
                </button>
              )}
            </div>
          )}

          {/* Action / Retroactive Form */}
          {(showAddForm || matchingLogs.length === 0) && (
            <div className={`p-4 rounded-2xl border space-y-3 ${
              isDesliz
                ? 'bg-rose-950/25 border-rose-500/40'
                : 'bg-indigo-950/30 border-indigo-500/30'
            }`}>
              <div className="flex items-center justify-between">
                <span className={`text-xs font-black uppercase flex items-center gap-1.5 ${
                  isDesliz ? 'text-rose-300' : 'text-indigo-300'
                }`}>
                  {isDesliz ? <AlertTriangle className="w-3.5 h-3.5 text-rose-400" /> : <Zap className="w-3.5 h-3.5 text-amber-300" />}
                  {isDesliz ? 'Registrar Desliz en esta fecha' : 'Acreditar Misión en esta fecha'}
                </span>
                {matchingLogs.length > 0 && (
                  <button
                    onClick={() => setShowAddForm(false)}
                    className="text-xs text-slate-400 hover:text-white"
                  >
                    Cancelar
                  </button>
                )}
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">
                {isDesliz ? (
                  <>
                    Registra la pérdida de un corazón (<span className="font-bold text-rose-400">-1 ❤️</span>) para el día <span className="font-bold text-amber-300">{dayLabel}</span> si el niño no cumplió la regla o tuvo un desliz.
                  </>
                ) : (
                  <>
                    ¿Se te olvidó registrar o validar esta actividad el <span className="font-bold text-amber-300">{dayLabel}</span>? Puedes acreditarla retroactivamente con sus recompensas.
                  </>
                )}
              </p>

              {!isDesliz ? (
                <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-400">Recompensa a entregar:</span>
                  <div className="flex items-center gap-3 text-xs font-black">
                    <span className="text-emerald-300">+{habit.xpValue} XP</span>
                    <span className="text-amber-300">+{habit.coinValue} 🪙</span>
                  </div>
                </div>
              ) : (
                <div className="p-3 rounded-xl bg-rose-950/40 border border-rose-500/30 flex items-center justify-between">
                  <span className="text-xs font-bold text-rose-300">Penalización de escudo:</span>
                  <span className="text-xs font-black text-rose-400 flex items-center gap-1">
                    <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500" /> -1 Corazón
                  </span>
                </div>
              )}

              <div>
                <label className="text-[11px] font-bold text-slate-400 block mb-1">
                  Nota o comentario (opcional):
                </label>
                <input
                  type="text"
                  value={modalNote}
                  onChange={(e) => setModalNote(e.target.value)}
                  placeholder={isDesliz ? 'Ej. Dejó la mochila tirada toda la tarde...' : 'Ej. Se me olvidó darle los créditos el lunes...'}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <button
                disabled={isSubmitting}
                onClick={handleAction}
                className={`w-full py-2.5 px-4 rounded-xl font-black text-xs flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer disabled:opacity-50 ${
                  isDesliz
                    ? 'bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-500 hover:to-red-500 text-white shadow-rose-600/30'
                    : 'bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 shadow-emerald-500/25'
                }`}
              >
                {isDesliz ? <AlertTriangle className="w-4 h-4" /> : <Zap className="w-4 h-4 fill-slate-950" />}
                <span>
                  {isSubmitting 
                    ? 'Guardando...' 
                    : isDesliz 
                    ? `Registrar Desliz en ${dayLabel} (-1 ❤️)` 
                    : `Acreditar Misión en ${dayLabel}`}
                </span>
              </button>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="flex justify-end pt-2 border-t border-slate-700/60">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold transition-all cursor-pointer"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
};
