import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { PinModal } from '../components/PinModal';
import { ParentWeeklyMatrix } from '../components/ParentWeeklyMatrix';
import { ParentOneTapLogger } from '../components/ParentOneTapLogger';
import { ParentApprovalQueue } from '../components/ParentApprovalQueue';
import { ParentHabitManager } from '../components/ParentHabitManager';
import { ParentRewardsManager } from '../components/ParentRewardsManager';
import { ParentTimeline } from '../components/ParentTimeline';
import { ParentBossManager } from '../components/ParentBossManager';
import {
  ArrowLeft,
  Lock,
  FileSpreadsheet,
  Zap,
  Clock,
  Settings,
  Gift,
  RotateCcw,
  History,
  Trash2,
  Swords,
} from 'lucide-react';

export default function PadresPage() {
  const navigate = useNavigate();
  const {
    state,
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

  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(
    () => typeof window !== 'undefined' && sessionStorage.getItem('heroquest_parent_auth') === 'true'
  );
  const [isPinModalOpen, setIsPinModalOpen] = useState<boolean>(
    () => typeof window !== 'undefined' && sessionStorage.getItem('heroquest_parent_auth') !== 'true'
  );
  const [parentSubTab, setParentSubTab] = useState<
    'matrix' | 'logger' | 'approval' | 'habits' | 'rewards' | 'timeline' | 'boss'
  >('matrix');

  const handlePinSuccess = () => {
    setIsAuthenticated(true);
    setIsPinModalOpen(false);
    sessionStorage.setItem('heroquest_parent_auth', 'true');
  };

  const handleExitParentMode = () => {
    sessionStorage.removeItem('heroquest_parent_auth');
    setIsAuthenticated(false);
    navigate('/');
  };

  if (!state) {
    return (
      <div className="min-h-dvh flex items-center justify-center bg-[#EFE4CE] text-[#3E2723]">
        <div className="flex flex-col items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-[#7A4B2A] border-2 border-[#4A2812] animate-bounce flex items-center justify-center text-[#FDE68A] font-black">
            HQ
          </div>
          <p className="text-sm font-extrabold text-[#5C341A]">
            Cargando Centro de Control Parental...
          </p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-dvh bg-[#EFE4CE] flex items-center justify-center p-4">
        <PinModal
          isOpen={isPinModalOpen}
          onClose={() => navigate('/')}
          correctPin={state.parentPin || '1234'}
          onSuccess={handlePinSuccess}
        />
        <div className="parchment-panel-strong rounded-3xl p-8 text-center space-y-4 max-w-sm w-full">
          <div className="w-16 h-16 rounded-2xl bg-[#6D4C9E] border-2 border-[#3A245B] flex items-center justify-center text-[#FFFBF2] mx-auto">
            <Lock className="w-8 h-8" />
          </div>
          <h2 className="text-xl font-black text-[#3E2723]">Zona Parental Bloqueada</h2>
          <p className="text-sm text-[#6D4C41]">Se requiere el PIN familiar para acceder.</p>
          <button
            onClick={() => setIsPinModalOpen(true)}
            className="px-5 py-2.5 rounded-xl btn-rpg-plum font-black text-xs cursor-pointer"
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
    <div className="min-h-dvh bg-[#EFE4CE] text-[#3E2723] flex flex-col">
      {/* PARENT CARVED WOOD HEADER */}
      <header className="sticky top-0 z-40 w-full wood-header pb-3 pwa-header-safe px-4 sm:px-6 text-[#FFFBF2]">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl btn-rpg-wood text-xs font-black cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Vista Niños</span>
            </button>

            <div className="flex items-center gap-2.5">
              <img
                src="/art/heroquest-logo.png"
                alt="HeroQuest"
                className="w-9 h-10 object-contain shrink-0 drop-shadow-[0_2px_4px_rgba(24,11,3,0.65)]"
              />
              <div>
                <h1 className="text-base sm:text-lg font-black tracking-tight flex items-center gap-2 flex-wrap">
                  <span className="font-serif bg-gradient-to-b from-[#FFF9E6] via-[#FAD98B] to-[#D99B43] bg-clip-text text-transparent">
                    HeroQuest
                  </span>
                  <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-gradient-to-b from-[#69496B] to-[#4A304E] text-[#FBF2FF] border border-[#D4A662]/80">
                    Modo Padres
                  </span>
                </h1>
                <p className="text-[11px] text-[#E6D1B0]">
                  Control de misiones, recompensas y auditoría semanal
                </p>
              </div>
            </div>
          </div>

          <button
            onClick={handleExitParentMode}
            title="Bloquear y salir a la vista de niños"
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl btn-rpg-plum text-xs font-black cursor-pointer"
          >
            <Lock className="w-3.5 h-3.5" />
            <span>Bloquear</span>
          </button>
        </div>
      </header>

      {/* MAIN CONTAINER */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 pwa-bottom-safe space-y-6">
        {/* Tactile Parchment / Wood Navigation Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-none pb-2.5 border-b-2 border-[#C8A97E]">
          {[
            { id: 'matrix', label: 'Sábana Semanal', icon: <FileSpreadsheet className="w-4 h-4" /> },
            { id: 'logger', label: 'Registro Rápido', icon: <Zap className="w-4 h-4" /> },
            {
              id: 'approval',
              label: 'Por Aprobar',
              icon: <Clock className="w-4 h-4" />,
              badge: pendingApprovalsCount,
            },
            { id: 'habits', label: 'Hábitos', icon: <Settings className="w-4 h-4" /> },
            {
              id: 'rewards',
              label: 'Premios y Canjes',
              icon: <Gift className="w-4 h-4" />,
              badge: pendingRedemptionsCount,
            },
            { id: 'boss', label: 'Jefe Gólem', icon: <Swords className="w-4 h-4" /> },
            { id: 'timeline', label: 'Historial', icon: <History className="w-4 h-4" /> },
          ].map((tab) => {
            const isActive = parentSubTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() =>
                  setParentSubTab(
                    tab.id as
                      | 'matrix'
                      | 'logger'
                      | 'approval'
                      | 'habits'
                      | 'rewards'
                      | 'timeline'
                      | 'boss'
                  )
                }
                className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-black transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'btn-rpg-amber'
                    : 'bg-[#FDF8EC] hover:bg-[#F5EBD6] text-[#5C341A] border-[1.5px] border-[#C8A97E]'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
                {tab.badge && tab.badge > 0 ? (
                  <span className="ml-1 px-1.5 py-0.5 rounded-full bg-[#B94A38] text-[#FFFBF2] text-[10px] font-black">
                    {tab.badge}
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>

        {/* Scoped Parchment Anchor Frame for Parent Sub-panels */}
        <div className="parchment-parent-scope parchment-page-frame rounded-3xl p-4 sm:p-6 bg-[#F6ECDA]/75">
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
            <ParentTimeline logs={state.logs} heroes={state.heroes} />
          )}
        </div>

        {/* System Settings Footer */}
        <div className="pt-6 border-t-2 border-[#C8A97E] flex flex-wrap items-center justify-between gap-4 text-xs text-[#6D4C41]">
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={() => handleResetBoss()}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#FFFBF2] hover:bg-[#F6ECD7] text-[#5C341A] font-bold border-2 border-[#C8A97E] transition-all cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reiniciar Jefe Semanal ({state.bossChallenge?.maxHp || 750} HP)</span>
            </button>

            <button
              onClick={() => handleClearDemoData(false)}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#FBE3DF] hover:bg-[#F7D1CB] text-[#9A2D20] font-bold border-2 border-[#D98B80] transition-all cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Limpiar Datos Demo</span>
            </button>
          </div>

          <span className="font-bold">HeroQuest Kids • Panel de Control Familiar</span>
        </div>
      </main>
    </div>
  );
}
