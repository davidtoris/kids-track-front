'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ChildHero, HeroArchetype, HeroAvatarConfig, EquipmentSlot } from '../types';
import { useAppContext } from '../context/AppContext';
import { Navbar } from '../components/Navbar';
import { WorldPathMap } from '../components/WorldPathMap';
import { AvatarArmory } from '../components/AvatarArmory';
import { QuestList } from '../components/QuestList';
import { BossChallenge } from '../components/BossChallenge';
import { RewardsStoreModal } from '../components/RewardsStoreModal';
import { BadgesModal } from '../components/BadgesModal';
import { PinModal } from '../components/PinModal';
import { AvatarCustomizerModal } from '../components/AvatarCustomizerModal';
import { UserPlus, Sparkles, Shield, Trophy } from 'lucide-react';
import { sounds } from '../utils/sound';

export default function KidsAdventurePage() {
  const router = useRouter();
  const {
    state,
    activeHero,
    isBackendConnected,
    levelUpCelebration,
    setLevelUpCelebration,
    handleSelectHero,
    handleToggleSound,
    handleSaveHero,
    handleUpdateEquipment,
    handleCompleteQuest,
    handleRedeemReward,
    handleAttackBoss,
    handleClaimPerfectDayBonus,
  } = useAppContext();

  // Navigation & Modals
  const [kidsTab, setKidsTab] = useState<'quests' | 'armory'>('quests');
  const [isStoreOpen, setIsStoreOpen] = useState<boolean>(false);
  const [isBadgesOpen, setIsBadgesOpen] = useState<boolean>(false);
  const [isPinModalOpen, setIsPinModalOpen] = useState<boolean>(false);

  // Avatar Customizer
  const [isAvatarModalOpen, setIsAvatarModalOpen] = useState<boolean>(false);
  const [avatarModalMode, setAvatarModalMode] = useState<'create' | 'edit'>('create');
  const [heroBeingEdited, setHeroBeingEdited] = useState<ChildHero | null>(null);

  if (!state) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white">
        <div className="flex flex-col items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-500 animate-spin flex items-center justify-center text-amber-400 font-black">
            HQ
          </div>
          <p className="text-sm font-bold text-slate-400">Cargando HeroQuest Kids...</p>
        </div>
      </div>
    );
  }

  const handleToggleParentMode = () => {
    setIsPinModalOpen(true);
  };

  const handlePinSuccess = () => {
    setIsPinModalOpen(false);
    sessionStorage.setItem('heroquest_parent_auth', 'true');
    sounds.playQuestComplete();
    router.push('/padres');
  };

  const handleOpenCreateHero = () => {
    setHeroBeingEdited(null);
    setAvatarModalMode('create');
    setIsAvatarModalOpen(true);
  };

  const handleOpenEditHero = () => {
    setHeroBeingEdited(activeHero || null);
    setAvatarModalMode('edit');
    setIsAvatarModalOpen(true);
  };

  const todayStr = new Date().toISOString().split('T')[0];
  const activeHeroPositiveHabits = state.habits.filter((h) => h.type === 'positive');
  const positiveHabitsCompletedToday = state.logs.filter(
    (l) =>
      l.childId === activeHero?.id &&
      l.actionType === 'positive_habit' &&
      l.timestamp.startsWith(todayStr)
  );

  const completedAllHabitsToday =
    activeHeroPositiveHabits.length > 0 &&
    activeHeroPositiveHabits.every((habit) =>
      positiveHabitsCompletedToday.some((log) => log.habitId === habit.id)
    );

  const alreadyClaimedPerfectDayBonusToday = state.logs.some(
    (l) =>
      l.childId === activeHero?.id &&
      l.habitTitle.includes('Día Perfecto') &&
      l.timestamp.startsWith(todayStr)
  );

  const qualifiesForPerfectDayBonus = Boolean(
    activeHero &&
    activeHero.dailyHearts === 3 &&
    completedAllHabitsToday &&
    !alreadyClaimedPerfectDayBonusToday
  );

  const pendingApprovalsCount = state.logs.filter(
    (l) => l.actionType === 'positive_habit' && l.parentApproved === false
  ).length;

  return (
    <div className="min-h-dvh flex flex-col bg-slate-950 text-slate-100">
      {/* Top Game HUD Bar with Navigation */}
      <Navbar
        heroes={state.heroes}
        activeHero={activeHero}
        onSelectHero={handleSelectHero}
        isParentMode={false}
        onToggleParentMode={handleToggleParentMode}
        soundEnabled={state.soundEnabled}
        onToggleSound={handleToggleSound}
        onOpenStore={() => setIsStoreOpen(true)}
        onOpenBadges={() => setIsBadgesOpen(true)}
        onCreateHero={handleOpenCreateHero}
        isBackendConnected={isBackendConnected}
        kidsTab={kidsTab}
        onSelectKidsTab={setKidsTab}
        pendingApprovalsCount={pendingApprovalsCount}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 pwa-bottom-safe space-y-6">
        {/* Level Up Celebration Toast */}
        {levelUpCelebration && (
          <div className="p-4 sm:p-5 rounded-3xl bg-gradient-to-r from-amber-500 via-rose-500 to-indigo-600 text-white shadow-2xl flex items-center justify-between animate-in zoom-in-95 duration-300">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center text-2xl">
                ⭐
              </div>
              <div>
                <h3 className="text-xl font-black">
                  ¡SUBIDA DE NIVEL ÉPICA! 🎉
                </h3>
                <p className="text-xs sm:text-sm text-white/90">
                  {levelUpCelebration.heroName} ha alcanzado el <strong>Nivel {levelUpCelebration.newLevel}</strong>. ¡Revisa sus nuevas recompensas!
                </p>
              </div>
            </div>
            <button
              onClick={() => setLevelUpCelebration(null)}
              className="px-4 py-2 rounded-xl bg-slate-950/40 hover:bg-slate-950/60 font-black text-xs cursor-pointer"
            >
              ¡Genial!
            </button>
          </div>
        )}

        {!activeHero ? (
          /* Onboarding when 0 heroes exist */
          <div className="max-w-2xl mx-auto my-10 p-8 sm:p-12 rounded-3xl bg-slate-900/90 border-2 border-indigo-500/40 text-center space-y-6 shadow-2xl backdrop-blur-xl animate-in zoom-in-95 duration-300">
            <div className="w-20 h-20 mx-auto rounded-3xl bg-gradient-to-tr from-amber-500 via-rose-500 to-indigo-600 flex items-center justify-center text-4xl shadow-lg shadow-indigo-500/30 animate-bounce">
              🚀
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl sm:text-3xl font-black text-white">¡Comencemos la Aventura!</h2>
              <p className="text-sm text-slate-300 max-w-md mx-auto">
                Aún no tienes ningún héroe registrado. Da de alta a tu primer héroe familiar para comenzar a ganar XP, monedas y equipamiento con sus hábitos diarios.
              </p>
            </div>
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                onClick={handleOpenCreateHero}
                className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 hover:opacity-95 text-slate-950 font-black text-sm flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/30 transition-all hover:scale-105 cursor-pointer"
              >
                <UserPlus className="w-5 h-5" />
                <span>✨ Dar de Alta a Mi Primer Niño/Héroe</span>
              </button>
              <button
                onClick={handleToggleParentMode}
                className="px-5 py-3.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-indigo-300 hover:text-white font-extrabold text-xs flex items-center justify-center gap-2 border border-slate-700 cursor-pointer"
              >
                <Shield className="w-4 h-4" />
                <span>Acceder a Zona Padres</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Column: S-Curve Path Map */}
            <div className="lg:col-span-5 xl:col-span-5 order-2 lg:order-1">
              <WorldPathMap
                hero={activeHero}
                onPlayCurrentQuest={() => setKidsTab('quests')}
              />
            </div>

            {/* Right Column: Quests & Armory */}
            <div className="lg:col-span-7 xl:col-span-7 order-1 lg:order-2 space-y-6">
              {kidsTab === 'armory' ? (
                <div className="space-y-6">
                  <AvatarArmory
                    hero={activeHero}
                    onUpdateEquipment={handleUpdateEquipment}
                    onOpenCustomizer={handleOpenEditHero}
                  />

                  <BossChallenge
                    boss={state.bossChallenge}
                    heroes={state.heroes}
                    logs={state.logs}
                    onAttackBoss={handleAttackBoss}
                  />
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Daily Quests Board */}
                  <QuestList
                    habits={state.habits}
                    activeHero={activeHero}
                    logs={state.logs}
                    onCompleteQuest={handleCompleteQuest}
                  />

                  {/* Perfect Day Bonus Banner */}
                  {qualifiesForPerfectDayBonus && (
                    <div className="p-4 rounded-3xl glass-panel-gold border border-amber-500/40 flex flex-col sm:flex-row items-center justify-between gap-3 animate-in fade-in duration-300">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-2xl bg-amber-500/20 flex items-center justify-center text-amber-300 text-xl shrink-0">
                          👑
                        </div>
                        <div>
                          <h4 className="text-sm font-black text-amber-300">
                            ¡Escudo Intacto! Calificas para el Bono de Día Perfecto
                          </h4>
                          <p className="text-xs text-slate-300">
                            ¡Completaste todas tus actividades de hoy con tus 3 vidas completas!
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={handleClaimPerfectDayBonus}
                        className="px-4 py-2.5 rounded-2xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-black text-xs flex items-center gap-1.5 shadow-lg shadow-amber-500/30 cursor-pointer shrink-0"
                      >
                        <Sparkles className="w-4 h-4 fill-slate-950" />
                        <span>Reclamar +50 XP & +3 🪙</span>
                      </button>
                    </div>
                  )}

                  {/* Boss Challenge preview */}
                  <BossChallenge
                    boss={state.bossChallenge}
                    heroes={state.heroes}
                    logs={state.logs}
                    onAttackBoss={handleAttackBoss}
                  />
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      {/* Rewards Store Modal */}
      {activeHero && (
        <>
          <RewardsStoreModal
            isOpen={isStoreOpen}
            onClose={() => setIsStoreOpen(false)}
            rewards={state.rewards}
            activeHero={activeHero}
            redemptions={state.redemptions}
            onRedeemReward={handleRedeemReward}
          />

          {/* Badges Modal */}
          <BadgesModal
            isOpen={isBadgesOpen}
            onClose={() => setIsBadgesOpen(false)}
            badges={state.badges}
            activeHero={activeHero}
          />
        </>
      )}

      {/* Parent PIN Security Gate -> Redirects to /padres on success */}
      <PinModal
        isOpen={isPinModalOpen}
        onClose={() => setIsPinModalOpen(false)}
        correctPin={state.parentPin || '1234'}
        onSuccess={handlePinSuccess}
      />

      {/* Avatar Creator & Customizer Modal */}
      <AvatarCustomizerModal
        isOpen={isAvatarModalOpen}
        mode={avatarModalMode}
        heroToEdit={heroBeingEdited}
        onClose={() => setIsAvatarModalOpen(false)}
        onSave={(data) => handleSaveHero(data, avatarModalMode === 'edit', heroBeingEdited?.id)}
      />
    </div>
  );
}
