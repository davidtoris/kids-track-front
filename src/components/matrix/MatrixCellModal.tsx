import React, { useState } from 'react';
import { ChildHero, HabitRule, TransactionLog } from '../../types';
import { sounds } from '../../utils/sound';
import { triggerConfetti } from '../../utils/confetti';
import { getCategoryLabel } from '../../utils/categoryLabels';
import {
  X,
  Check,
  Zap,
  Trash2,
  Plus,
  AlertTriangle,
  RotateCcw,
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
  onQuickLogHabit?: (
    childId: string,
    habit: HabitRule,
    customNote?: string,
    targetDate?: string
  ) => void;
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
          modalNote.trim() || `Desliz registrado (${dayLabel})`,
          dateStr
        );
      } else {
        sounds.playQuestComplete();
        triggerConfetti({ count: 40, type: 'gold' });
        await onQuickLogHabit(
          hero.id,
          habit,
          modalNote.trim() || `Acreditado en sábana (${dayLabel})`,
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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2A180D]/65 backdrop-blur-xs">
      <div className="w-full max-w-lg parchment-panel-strong rounded-3xl p-5 sm:p-6 space-y-4 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-[#D8C39E] pb-3">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span
                className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-md border ${
                  isDesliz
                    ? 'bg-[#FBE8E4] text-[#8F2D20] border-[#DCA195]'
                    : 'bg-[#E1EFE0] text-[#245323] border-[#BFD8BC]'
                }`}
              >
                {isDesliz ? 'Desliz' : 'Acierto'}
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-[#EFE4CE] text-[#5C341A] border border-[#D4BF99]">
                {getCategoryLabel(habit.category)}
              </span>
            </div>
            <h4 className="text-lg font-black text-[#362216] mt-1">{habit.title}</h4>
            <p className="text-xs text-[#644836] mt-0.5">
              <strong className="text-[#7A4B2A]">{hero.name}</strong> · {dayLabel} ({dateStr})
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl bg-[#EFE4CE] hover:bg-[#E2D1B3] text-[#5C341A] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Registros existentes */}
        <div className="space-y-3.5">
          {matchingLogs.length > 0 && (
            <div className="space-y-2">
              <span className="text-[11px] font-black uppercase tracking-wider text-[#5C341A] block">
                Registros de esta fecha ({matchingLogs.length})
              </span>

              <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                {matchingLogs.map((log) => {
                  const isApproved = log.parentApproved !== false;
                  const isSlipLog = log.actionType === 'slip_heart_loss' || log.heartDelta < 0;

                  return (
                    <div
                      key={log.id}
                      className={`p-3 rounded-2xl border space-y-2 ${
                        isSlipLog
                          ? 'bg-[#FDF5F3] border-[#DCA195]'
                          : isApproved
                          ? 'bg-[#EEF6EC] border-[#9BC294]'
                          : 'bg-[#FDF4DF] border-[#D9A756]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span
                            className={`text-[10px] font-black px-2 py-0.5 rounded-full border ${
                              isSlipLog
                                ? 'bg-[#FBE8E4] text-[#8F2D20] border-[#DCA195]'
                                : isApproved
                                ? 'bg-[#DCECD5] text-[#245323] border-[#9BC294]'
                                : 'bg-[#FBEAC2] text-[#8A5112] border-[#D9A756]'
                            }`}
                          >
                            {isSlipLog
                              ? 'Desliz (-1 ♥)'
                              : isApproved
                              ? 'Aprobado'
                              : 'Pendiente'}
                          </span>
                          <span className="text-[11px] text-[#7A5E48] font-bold">
                            {new Date(log.timestamp).toLocaleTimeString([], {
                              hour: '2-digit',
                              minute: '2-digit',
                            })}
                          </span>
                        </div>

                        {onDeleteLog && (
                          <button
                            type="button"
                            onClick={() => {
                              if (
                                confirm(
                                  isSlipLog
                                    ? '¿Corregir este desliz y devolver la vida?'
                                    : '¿Eliminar este registro y revertir los premios?'
                                )
                              ) {
                                sounds.playTrash();
                                onDeleteLog(log.id);
                              }
                            }}
                            className="px-2 py-1 rounded-lg bg-[#FDF8EC] hover:bg-[#FBE8E4] text-[#8F2D20] border border-[#D8C39E] inline-flex items-center gap-1 text-[11px] font-bold cursor-pointer"
                          >
                            {isSlipLog ? (
                              <>
                                <RotateCcw className="w-3 h-3" />
                                <span>Corregir vida</span>
                              </>
                            ) : (
                              <>
                                <Trash2 className="w-3 h-3" />
                                <span>Eliminar</span>
                              </>
                            )}
                          </button>
                        )}
                      </div>

                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <div className="flex items-center gap-2 text-xs font-extrabold">
                          {log.xpDelta > 0 && (
                            <span className="text-[#245323]">+{log.xpDelta} XP</span>
                          )}
                          {log.coinDelta > 0 && (
                            <span className="text-[#8A5416]">+{log.coinDelta} Oro</span>
                          )}
                          {log.heartDelta < 0 && (
                            <span className="text-[#8F2D20]">{log.heartDelta} ❤️</span>
                          )}
                          {log.note && (
                            <span className="text-[#644836] font-normal italic truncate max-w-[210px]">
                              {log.note}
                            </span>
                          )}
                        </div>

                        {!isApproved && onApproveLog && (
                          <div className="flex items-center gap-1.5 shrink-0">
                            {onRejectLog && (
                              <button
                                type="button"
                                onClick={() => onRejectLog(log.id)}
                                className="px-2.5 py-1 rounded-lg bg-[#FAF1DE] hover:bg-[#FBE8E4] text-[#8F2D20] border border-[#D8C39E] text-[11px] font-bold cursor-pointer"
                              >
                                Rechazar
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => onApproveLog(log.id)}
                              className="px-3 py-1 rounded-lg btn-rpg-forest text-[11px] font-black inline-flex items-center gap-1 cursor-pointer"
                            >
                              <Check className="w-3 h-3 stroke-[3]" />
                              <span>Validar y Aprobar</span>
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
                  type="button"
                  onClick={() => setShowAddForm(true)}
                  className="w-full py-2 px-3 rounded-xl border border-dashed border-[#B89768] bg-[#FAF1DE] hover:bg-[#EFE1C2] text-[#5C341A] text-xs font-black inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>
                    {isDesliz ? 'Registrar otro desliz' : 'Acreditar otro registro en esta fecha'}
                  </span>
                </button>
              )}
            </div>
          )}

          {/* Formulario de registro retroactivo */}
          {(showAddForm || matchingLogs.length === 0) && (
            <div
              className={`p-4 rounded-2xl border space-y-3 ${
                isDesliz
                  ? 'bg-[#FDF5F3] border-[#DCA195]'
                  : 'bg-[#FAF1DE] border-[#D3BE97]'
              }`}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`text-xs font-black uppercase inline-flex items-center gap-1.5 ${
                    isDesliz ? 'text-[#8F2D20]' : 'text-[#5C341A]'
                  }`}
                >
                  {isDesliz ? (
                    <AlertTriangle className="w-3.5 h-3.5 text-[#B94A38]" />
                  ) : (
                    <Zap className="w-3.5 h-3.5 text-[#C67C23]" />
                  )}
                  {isDesliz ? 'Registrar desliz' : 'Acreditar actividad'}
                </span>
                {matchingLogs.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setShowAddForm(false)}
                    className="text-xs font-bold text-[#7A5E48] hover:underline cursor-pointer"
                  >
                    Cancelar
                  </button>
                )}
              </div>

              <div className="p-2.5 rounded-xl bg-[#FDF8EC] border border-[#D8C39E] flex items-center justify-between text-xs">
                <span className="font-bold text-[#644836]">
                  {isDesliz ? 'Impacto en escudo:' : 'Premio a entregar:'}
                </span>
                {isDesliz ? (
                  <span className="font-black text-[#8F2D20]">-1 ❤️</span>
                ) : (
                  <div className="flex items-center gap-2 font-black">
                    <span className="text-[#245323]">+{habit.xpValue} XP</span>
                    {habit.coinValue > 0 && (
                      <span className="text-[#8A5416]">+{habit.coinValue} Oro</span>
                    )}
                  </div>
                )}
              </div>

              <div>
                <label className="text-[11px] font-bold text-[#5C341A] block mb-1">
                  Nota (opcional)
                </label>
                <input
                  type="text"
                  value={modalNote}
                  onChange={(e) => setModalNote(e.target.value)}
                  placeholder="Comentario breve..."
                  className="w-full px-3 py-2 rounded-xl bg-[#FDF8EC] border border-[#C8AE82] text-xs text-[#362216] focus:outline-none focus:border-[#7A4B2A]"
                />
              </div>

              <button
                type="button"
                disabled={isSubmitting}
                onClick={handleAction}
                className={`w-full py-2.5 px-4 rounded-xl font-black text-xs inline-flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50 ${
                  isDesliz
                    ? 'bg-[#B94A38] hover:bg-[#A03B2B] text-[#FFFBF2] border border-[#7D2216]'
                    : 'btn-rpg-forest'
                }`}
              >
                {isDesliz ? (
                  <AlertTriangle className="w-4 h-4" />
                ) : (
                  <Check className="w-4 h-4 stroke-[3]" />
                )}
                <span>
                  {isSubmitting
                    ? 'Guardando...'
                    : isDesliz
                    ? `Registrar desliz (${dayLabel})`
                    : `Acreditar en ${dayLabel}`}
                </span>
              </button>
            </div>
          )}
        </div>

        <div className="flex justify-end pt-2 border-t border-[#D8C39E]">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl bg-[#EFE4CE] hover:bg-[#E2D1B3] text-[#5C341A] text-xs font-black cursor-pointer"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
};
