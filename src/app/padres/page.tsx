'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAppContext } from '../../context/AppContext';
import { PinModal } from '../../components/PinModal';
import { ParentWeeklyMatrix } from '../../components/ParentWeeklyMatrix';
import { ParentOneTapLogger } from '../../components/ParentOneTapLogger';
import { ParentApprovalQueue } from '../../components/ParentApprovalQueue';
import { ParentHabitManager } from '../../components/ParentHabitManager';
import { ParentRewardsManager } from '../../components/ParentRewardsManager';
import { ParentTimeline } from '../../components/ParentTimeline';
import { ParentBossManager } from '../../components/ParentBossManager';
import { 
  ArrowLeft, 
  Lock, 
  ShieldCheck, 
  FileSpreadsheet, 
  Zap, 
  Clock, 
  Settings, 
  Gift, 
  RotateCcw, 
  History, 
  Trash2, 
  AlertTriangle,
  Swords
} from 'lucide-react';

export default function PadresPage() {
  const router = useRouter();
  const {
    state,
    isBackendConnected,
    handleApproveHabitLog,
    handleRejectHabitLog,
    handleParentLogHabit,
    handleDeleteLog,
    handleParentLogCustom,
    handleAddHabit,
    handleUpdateHabit,
    handleDeleteHabit,
    handleApproveRedemption,
    handleRejectRedemption,
    handleAddReward,
    handleUpdateReward,
    handleDeleteReward,
    handleClearDemoData,
    handleResetBoss,
    handleAttackBoss,
  } = useAppContext();

  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [isPinModalOpen, setIsPinModalOpen] = useState<boolean>(false);
  const [parentSubTab, setParentSubTab] = useState<'matrix' | 'logger' | 'approval' | 'habits' | 'rewards' | 'timeline' | 'boss'>('matrix');

  useEffect(() => {
    const auth = sessionStorage.getItem('heroquest_parent_auth');
    if (auth === 'true') {
      setIsAuthenticated(true);
    } else {
      setIsPinModalOpen(true);
    }
  }, []);

  const handlePinSuccess = () => {
    setIsAuthenticated(true);
    setIsPinModalOpen(false);
    sessionStorage.setItem('heroquest_parent_auth', 'true');
  };

  const handleExitParentMode = () => {
    sessionStorage.removeItem('heroquest_parent_auth');
    setIsAuthenticated(false);
    router.push('/');
  };

  if (!state) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white">
        <div className="flex flex-col items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-500 animate-spin flex items-center justify-center text-amber-400 font-black">
            HQ
          </div>
          <p className="text-sm font-bold text-slate-400">Cargando Centro de Control Parental...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
        <PinModal
          isOpen={isPinModalOpen}
          onClose={() => router.push('/')}
          correctPin={state.parentPin || '1234'}
          onSuccess={handlePinSuccess}
        />
        <div className="text-center space-y-4">
          <div className="w-16 h-16 rounded-3xl bg-indigo-500/20 border border-indigo-500/40 flex items-center justify-center text-indigo-400 mx-auto">
            <Lock className="w-8 h-8" />
          </div>
          <h2 className="text-xl font-black text-white">Zona Parental Bloqueada</h2>
          <p className="text-sm text-slate-400">Se requiere el PIN familiar para acceder.</p>
          <button
            onClick={() => setIsPinModalOpen(true)}
            className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-black text-xs transition-all cursor-pointer shadow-lg shadow-indigo-500/30"
          >
            Ingresar PIN
          </button>
        </div>
      </div>
    );
  }

  const pendingApprovalsCount = state.logs.filter(
    (l) => l.actionType === 'positive_habit' && l.parentApproved === false
  ).length;
  const pendingRedemptionsCount = state.redemptions.filter((r) => r.status === 'pending').length;

  return (
    <div className="min-h-dvh bg-slate-950 text-slate-100 flex flex-col">
      {/* PARENT TOP HEADER */}
      <header className="sticky top-0 z-40 w-full glass-panel border-b border-indigo-500/30 backdrop-blur-xl pb-3 pwa-header-safe px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          {/* Back & Brand */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => router.push('/')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 text-xs font-bold transition-all cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Vista Niños</span>
            </button>

            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center text-white font-black shadow-md shadow-indigo-500/20">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h1 className="text-base sm:text-lg font-black text-white tracking-tight flex items-center gap-2">
                  <span>HeroQuest • Modo Padres</span>
                  <span className="text-[9px] uppercase font-bold tracking-wider px-2 py-0.2 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 hidden sm:inline-block">
                    Ruta Dedicada
                  </span>
                </h1>
                <p className="text-[11px] text-slate-400">Control de misiones, recompensas y auditoría semanal</p>
              </div>
            </div>
          </div>

          {/* Quick Actions & Logout */}
          <div className="flex items-center gap-2">
            <button
              onClick={handleExitParentMode}
              title="Bloquear y salir a la vista de niños"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-rose-950/50 hover:text-rose-300 text-slate-300 border border-slate-700 text-xs font-bold transition-all cursor-pointer"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>Bloquear</span>
            </button>
          </div>
        </div>
      </header>

      {/* MAIN CONTAINER */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 pwa-bottom-safe space-y-6">
        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-none pb-2 border-b border-slate-800">
          <button
            onClick={() => setParentSubTab('matrix')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-black transition-all cursor-pointer whitespace-nowrap ${
              parentSubTab === 'matrix'
                ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/25 scale-102'
                : 'bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            <FileSpreadsheet className="w-4 h-4 text-indigo-300" />
            <span>📊 Sábana Semanal</span>
          </button>

          <button
            onClick={() => setParentSubTab('logger')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-black transition-all cursor-pointer whitespace-nowrap ${
              parentSubTab === 'logger'
                ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/25 scale-102'
                : 'bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            <Zap className="w-4 h-4 text-amber-400" />
            <span>⚡ Registro Rápido</span>
          </button>

          <button
            onClick={() => setParentSubTab('approval')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-black transition-all cursor-pointer whitespace-nowrap relative ${
              parentSubTab === 'approval'
                ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/25 scale-102'
                : 'bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            <Clock className="w-4 h-4 text-amber-300" />
            <span>⏳ Por Aprobar</span>
            {pendingApprovalsCount > 0 && (
              <span className="w-5 h-5 rounded-full bg-rose-500 text-white text-[10px] font-black flex items-center justify-center animate-pulse">
                {pendingApprovalsCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setParentSubTab('habits')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-black transition-all cursor-pointer whitespace-nowrap ${
              parentSubTab === 'habits'
                ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/25 scale-102'
                : 'bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            <Settings className="w-4 h-4 text-slate-300" />
            <span>⚙️ Gestionar Hábitos</span>
          </button>

          <button
            onClick={() => setParentSubTab('rewards')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-black transition-all cursor-pointer whitespace-nowrap relative ${
              parentSubTab === 'rewards'
                ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/25 scale-102'
                : 'bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            <Gift className="w-4 h-4 text-amber-400" />
            <span>🎁 Premios y Canjes</span>
            {pendingRedemptionsCount > 0 && (
              <span className="w-5 h-5 rounded-full bg-amber-500 text-slate-950 text-[10px] font-black flex items-center justify-center">
                {pendingRedemptionsCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setParentSubTab('boss')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-black transition-all cursor-pointer whitespace-nowrap ${
              parentSubTab === 'boss'
                ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/25 scale-102'
                : 'bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            <Swords className="w-4 h-4 text-purple-400" />
            <span>👾 Jefe Gólem</span>
          </button>

          <button
            onClick={() => setParentSubTab('timeline')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-black transition-all cursor-pointer whitespace-nowrap ${
              parentSubTab === 'timeline'
                ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/25 scale-102'
                : 'bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            <History className="w-4 h-4 text-cyan-400" />
            <span>📜 Historial y Auditoría</span>
          </button>
        </div>

        {/* Tab Views */}
        <div>
          {parentSubTab === 'matrix' && (
            <ParentWeeklyMatrix
              heroes={state.heroes}
              habits={state.habits}
              logs={state.logs}
              onApproveLog={handleApproveHabitLog}
              onRejectLog={handleRejectHabitLog}
              onDeleteLog={handleDeleteLog}
              onQuickLogHabit={handleParentLogHabit}
            />
          )}

          {parentSubTab === 'logger' && (
            <ParentOneTapLogger
              heroes={state.heroes}
              habits={state.habits}
              onLogHabit={handleParentLogHabit}
              onLogCustom={handleParentLogCustom}
            />
          )}

          {parentSubTab === 'approval' && (
            <ParentApprovalQueue
              logs={state.logs}
              heroes={state.heroes}
              onApproveLog={handleApproveHabitLog}
              onRejectLog={handleRejectHabitLog}
              pendingRedemptionsCount={pendingRedemptionsCount}
              onGoToRewards={() => setParentSubTab('rewards')}
            />
          )}

          {parentSubTab === 'habits' && (
            <ParentHabitManager
              habits={state.habits}
              onAddHabit={handleAddHabit}
              onUpdateHabit={handleUpdateHabit}
              onDeleteHabit={handleDeleteHabit}
            />
          )}

          {parentSubTab === 'rewards' && (
            <ParentRewardsManager
              rewards={state.rewards}
              redemptions={state.redemptions}
              onAddReward={handleAddReward}
              onUpdateReward={handleUpdateReward}
              onDeleteReward={handleDeleteReward}
              onApproveRedemption={handleApproveRedemption}
              onRejectRedemption={handleRejectRedemption}
            />
          )}

          {parentSubTab === 'boss' && (
            <ParentBossManager
              boss={state.bossChallenge}
              heroes={state.heroes}
              logs={state.logs}
              onResetBoss={handleResetBoss}
              onAttackBoss={handleAttackBoss}
            />
          )}

          {parentSubTab === 'timeline' && (
            <ParentTimeline
              logs={state.logs}
              heroes={state.heroes}
            />
          )}
        </div>

        {/* System Settings Footer */}
        <div className="pt-8 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-3">
            <button
              onClick={() => handleResetBoss()}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800 transition-all cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reiniciar Jefe Semanal ({state.bossChallenge?.maxHp || 750} HP)</span>
            </button>

            <button
              onClick={() => handleClearDemoData(false)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-rose-950/40 text-slate-400 hover:text-rose-300 border border-slate-800 transition-all cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5 text-rose-400" />
              <span>Limpiar Datos Demo</span>
            </button>
          </div>

          <span>HeroQuest Kids v2.0 • Sistema de Hábitos Basado en Paidopsiquiatría</span>
        </div>
      </main>
    </div>
  );
}
