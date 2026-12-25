'use client';

import React, { useState } from 'react';
import { FamilyBossChallenge, ChildHero, TransactionLog } from '../types';
import { BossChallenge } from './BossChallenge';
import { 
  RotateCcw, 
  Sparkles, 
  Sliders, 
  Users, 
  Swords, 
  ShieldCheck, 
  Check, 
  AlertCircle 
} from 'lucide-react';

interface ParentBossManagerProps {
  boss: FamilyBossChallenge;
  heroes: ChildHero[];
  logs: TransactionLog[];
  onResetBoss: (options?: { maxHp?: number; difficultyMult?: number }) => Promise<void>;
  onAttackBoss?: (damage: number) => Promise<void>;
}

export const ParentBossManager: React.FC<ParentBossManagerProps> = ({
  boss,
  heroes,
  logs,
  onResetBoss,
  onAttackBoss,
}) => {
  const [selectedDifficulty, setSelectedDifficulty] = useState<number>(1.0);
  const [isResetting, setIsResetting] = useState<boolean>(false);
  const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null);

  const heroesCount = Math.max(1, heroes.length);
  const baseHpPerHero = 250;

  const difficultyOptions = [
    {
      mult: 0.7,
      name: 'Relajado',
      hpPerHero: 175,
      totalHp: Math.round(heroesCount * 175),
      missionsPerDay: '~2.5 misiones/día',
      desc: 'Ideal para semanas de exámenes, viajes o vacaciones.',
    },
    {
      mult: 1.0,
      name: 'Equilibrado (Recomendado)',
      hpPerHero: 250,
      totalHp: Math.round(heroesCount * 250),
      missionsPerDay: '~3.5 a 4 misiones/día',
      desc: 'Calibrado para que todos los niños participen activamente de lunes a domingo.',
    },
    {
      mult: 1.4,
      name: 'Desafiante / Épico',
      hpPerHero: 350,
      totalHp: Math.round(heroesCount * 350),
      missionsPerDay: '~5 misiones/día',
      desc: 'Para semanas donde se busca máxima disciplina y hábitos constantes.',
    },
  ];

  const currentOption = difficultyOptions.find((d) => d.mult === selectedDifficulty) || difficultyOptions[1];

  const handleApplyReset = async () => {
    setIsResetting(true);
    setFeedbackMsg(null);
    try {
      await onResetBoss({ maxHp: currentOption.totalHp, difficultyMult: selectedDifficulty });
      setFeedbackMsg(`¡Gólem reiniciado con éxito a ${currentOption.totalHp} HP (${currentOption.name})!`);
      setTimeout(() => setFeedbackMsg(null), 4000);
    } catch {
      setFeedbackMsg('Error al reiniciar el Gólem');
    } finally {
      setIsResetting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Live Preview of the Boss Challenge */}
      <BossChallenge
        boss={boss}
        heroes={heroes}
        logs={logs}
        onAttackBoss={onAttackBoss}
      />

      {/* Parental Calibration Controls */}
      <div className="rounded-3xl p-6 bg-slate-900 border border-slate-800 shadow-xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
          <div>
            <h3 className="text-lg font-black text-white flex items-center gap-2">
              <Sliders className="w-5 h-5 text-indigo-400" />
              <span>Calibración de Dificultad del Gólem Semanal</span>
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Ajusta la vida total según la cantidad de hijos registrados ({heroesCount} niños) para que el desafío dure exactamente 7 días.
            </p>
          </div>

          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-purple-950/60 border border-purple-500/30 text-purple-200 text-xs font-bold shrink-0">
            <Users className="w-4 h-4 text-purple-400" />
            <span>{heroesCount} héroes registrados</span>
          </div>
        </div>

        {/* Difficulty Selector Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {difficultyOptions.map((opt) => {
            const isSelected = selectedDifficulty === opt.mult;
            return (
              <div
                key={opt.mult}
                onClick={() => setSelectedDifficulty(opt.mult)}
                className={`p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between gap-3 ${
                  isSelected
                    ? 'bg-purple-950/60 border-purple-500 shadow-lg shadow-purple-500/10 scale-102 ring-1 ring-purple-400'
                    : 'bg-slate-950/60 border-slate-800 hover:border-slate-700 hover:bg-slate-800/40'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-sm font-black text-white">{opt.name}</h4>
                    {isSelected && (
                      <span className="w-5 h-5 rounded-full bg-purple-500 text-white flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3 stroke-[3]" />
                      </span>
                    )}
                  </div>
                  <div className="text-2xl font-black text-purple-300 mt-2">
                    {opt.totalHp} <span className="text-xs font-bold text-slate-400">HP Totales</span>
                  </div>
                  <div className="text-xs font-bold text-amber-300 mt-0.5">
                    {opt.missionsPerDay} por niño
                  </div>
                  <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                    {opt.desc}
                  </p>
                </div>

                <div className="text-[11px] text-slate-500 border-t border-slate-800/80 pt-2 flex justify-between">
                  <span>Por héroe:</span>
                  <strong className="text-slate-300">{opt.hpPerHero} HP</strong>
                </div>
              </div>
            );
          })}
        </div>

        {/* Action Panel */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
          <div className="text-xs text-slate-400 max-w-lg">
            <span className="text-white font-bold block mb-0.5">¿Cuándo reiniciar?</span>
            Recomendado cada <strong>Lunes en la mañana</strong> o cuando desees iniciar un nuevo ciclo semanal con tu familia.
          </div>

          <button
            onClick={handleApplyReset}
            disabled={isResetting}
            className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-black text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-purple-500/25 transition-all cursor-pointer disabled:opacity-50"
          >
            <RotateCcw className={`w-4 h-4 ${isResetting ? 'animate-spin' : ''}`} />
            <span>
              {isResetting
                ? 'Calibrando y Reiniciando...'
                : `Reiniciar Gólem a ${currentOption.totalHp} HP (${currentOption.name})`}
            </span>
          </button>
        </div>

        {feedbackMsg && (
          <div className="p-3 rounded-xl bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 text-xs font-bold flex items-center gap-2 animate-in fade-in duration-300">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{feedbackMsg}</span>
          </div>
        )}
      </div>
    </div>
  );
};
