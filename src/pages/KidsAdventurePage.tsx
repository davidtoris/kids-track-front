import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChildHero } from '../types';
import { useAppContext } from '../context/AppContext';
import { Navbar } from '../components/Navbar';
import { WorldPathMap, MapNodeAction } from '../components/WorldPathMap';
import { AvatarArmory } from '../components/AvatarArmory';
import { HeroTraitsEditor } from '../components/HeroTraitsEditor';
import { QuestList } from '../components/QuestList';
import { BossChallenge } from '../components/BossChallenge';
import { RewardsStoreModal } from '../components/RewardsStoreModal';
import { BadgesModal } from '../components/BadgesModal';
import { PinModal } from '../components/PinModal';
import { UserPlus, Sparkles, Shield } from 'lucide-react';
import { sounds } from '../utils/sound';

export default function KidsAdventurePage() {
  const navigate = useNavigate();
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

  const [kidsTab, setKidsTab] = useState<'quests' | 'armory' | 'editor'>('quests');
  const [isStoreOpen, setIsStoreOpen] = useState<boolean>(false);
  const [isBadgesOpen, setIsBadgesOpen] = useState<boolean>(false);
  const [isPinModalOpen, setIsPinModalOpen] = useState<boolean>(false);

  const [editorMode, setEditorMode] = useState<'create' | 'edit'>('edit');
  const [heroBeingEdited, setHeroBeingEdited] = useState<ChildHero | null>(null);

  const [questCategory, setQuestCategory] = useState<string>('all');
  const [highlightedHabitId, setHighlightedHabitId] = useState<string | null>(null);
  const [mapContextLabel, setMapContextLabel] = useState<string | null>(null);
  const questColumnRef = useRef<HTMLDivElement>(null);
  const highlightTimerRef = useRef<number | null>(null);

  if (!state) {
    return (
      <div className="min-h-dvh flex items-center justify-center bg-[#EFE4CE] text-[#3E2723]">
        <div className="flex flex-col items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-[#7A4B2A] border-2 border-[#4A2812] animate-bounce flex items-center justify-center text-[#FDE68A] font-black shadow-md">
            HQ
          </div>
          <p className="text-sm font-extrabold text-[#5C341A]">Cargando HeroQuest Kids...</p>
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
    navigate('/padres');
  };

  const handleOpenCreateHero = () => {
    setHeroBeingEdited(null);
    setEditorMode('create');
    setKidsTab('editor');
  };

  const handleOpenEditHero = (targetHero?: ChildHero) => {
    setHeroBeingEdited(targetHero || activeHero || null);
    setEditorMode('edit');
    setKidsTab('editor');
  };

  const focusQuestSection = (category: string, contextLabel: string | null) => {
    setKidsTab('quests');

    const positiveHabits = state.habits.filter((h) => h.type === 'positive');
    const matchingHabits =
      category === 'all'
        ? positiveHabits
        : positiveHabits.filter((h) => h.category === category);

    // Si la categoría no tiene misiones configuradas, mostrar todas
    const effectiveCategory = matchingHabits.length > 0 ? category : 'all';
    const pool = matchingHabits.length > 0 ? matchingHabits : positiveHabits;

    setQuestCategory(effectiveCategory);
    setMapContextLabel(contextLabel);

    const today = new Date().toISOString().split('T')[0];
    const heroLogsToday = state.logs.filter(
      (l) =>
        l.childId === activeHero?.id &&
        l.actionType === 'positive_habit' &&
        l.timestamp.startsWith(today)
    );
    const nextPending =
      pool.find((h) => !heroLogsToday.some((l) => l.habitId === h.id)) || pool[0];

    if (highlightTimerRef.current) {
      window.clearTimeout(highlightTimerRef.current);
    }

    if (nextPending) {
      setHighlightedHabitId(nextPending.id);
      highlightTimerRef.current = window.setTimeout(() => {
        setHighlightedHabitId(null);
      }, 2500);
    }

    window.requestAnimationFrame(() => {
      const targetCard = nextPending
        ? document.getElementById(`quest-card-${nextPending.id}`)
        : null;
      if (targetCard) {
        targetCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
      } else if (questColumnRef.current) {
        questColumnRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  };

  const handlePlayCurrentQuest = () => {
    sounds.playCoin();
    focusQuestSection('all', null);
  };

  const handlePlayMapNode = (node: MapNodeAction) => {
    focusQuestSection(node.category, `${node.title} (Nv. ${node.level})`);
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

  const isQuestsView = Boolean(activeHero) && kidsTab === 'quests';
  const navbarTab: 'quests' | 'armory' = kidsTab === 'quests' ? 'quests' : 'armory';

  return (
    <div
      className={`min-h-dvh flex flex-col text-[#362216] ${
        isQuestsView ? 'lg:h-dvh lg:overflow-hidden' : ''
      }`}
    >
      {/* Carved Wood Top Header */}
      <Navbar
        heroes={state.heroes}
        activeHero={activeHero}
        onSelectHero={(id) => {
          handleSelectHero(id);
          if (kidsTab === 'editor' && editorMode === 'edit') {
            const nextHero = state.heroes.find((h) => h.id === id) || null;
            setHeroBeingEdited(nextHero);
          }
        }}
        isParentMode={false}
        onToggleParentMode={handleToggleParentMode}
        soundEnabled={state.soundEnabled}
        onToggleSound={handleToggleSound}
        onOpenStore={() => setIsStoreOpen(true)}
        onOpenBadges={() => setIsBadgesOpen(true)}
        onCreateHero={handleOpenCreateHero}
        isBackendConnected={isBackendConnected}
        kidsTab={navbarTab}
        onSelectKidsTab={(tab) => setKidsTab(tab)}
        pendingApprovalsCount={pendingApprovalsCount}
      />

      {/* Main Parchment Scroll Workspace */}
      <main
        className={`flex-1 max-w-[1440px] w-full mx-auto p-2.5 sm:p-4 lg:p-5 ${
          isQuestsView ? 'lg:min-h-0 lg:flex lg:flex-col lg:pb-4' : 'pwa-bottom-safe'
        }`}
      >
        {kidsTab === 'editor' ? (
          <HeroTraitsEditor
            key={`${editorMode}-${heroBeingEdited?.id || 'new'}`}
            mode={editorMode}
            heroToEdit={editorMode === 'edit' ? heroBeingEdited || activeHero : null}
            onBack={() => setKidsTab(activeHero ? 'armory' : 'quests')}
            onSave={(data) => {
              handleSaveHero(
                data,
                editorMode === 'edit',
                editorMode === 'edit' ? (heroBeingEdited?.id || activeHero?.id) : undefined
              );
              setKidsTab('armory');
            }}
          />
        ) : (
          <div
            className={`parchment-page-frame rounded-2xl p-3 sm:p-4 lg:p-5 bg-[#F6ECDA]/55 relative ${
              isQuestsView ? 'flex-1 min-h-0 flex flex-col gap-4' : 'space-y-6'
            }`}
          >
            {/* Level Up Celebration Banner */}
            {levelUpCelebration && (
              <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-[#D97706] via-[#E59824] to-[#B45309] border-2 border-[#78350F] text-[#FFFBF2] shadow-lg flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-[#FFFBF2]/20 border border-[#FFFBF2]/40 flex items-center justify-center text-2xl shrink-0">
                    ⭐
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-black">¡SUBIDA DE NIVEL ÉPICA! 🎉</h3>
                    <p className="text-xs sm:text-sm text-[#FFF7E0]">
                      {levelUpCelebration.heroName} ha alcanzado el{' '}
                      <strong>Nivel {levelUpCelebration.newLevel}</strong>. ¡Revisa sus nuevos accesorios y equipo en la Armería!
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setLevelUpCelebration(null)}
                  className="px-4 py-2 rounded-xl bg-[#5C341A] hover:bg-[#4A2812] text-[#FFFBF2] font-black text-xs cursor-pointer shrink-0"
                >
                  ¡Genial!
                </button>
              </div>
            )}

            {!activeHero ? (
              /* Onboarding Scroll */
              <div className="max-w-2xl mx-auto my-8 p-8 sm:p-10 rounded-3xl parchment-panel-strong text-center space-y-5">
                <div className="w-20 h-20 mx-auto rounded-2xl wood-frame flex items-center justify-center text-4xl">
                  🛡️
                </div>
                <div className="space-y-2">
                  <h2 className="text-2xl sm:text-3xl font-black text-[#3E2723]">
                    ¡Comencemos la Aventura!
                  </h2>
                  <p className="text-sm text-[#6D4C41] max-w-md mx-auto">
                    Aún no tienes ningún héroe registrado. Crea tu primer héroe familiar para empezar a ganar XP, oro y equipo medieval.
                  </p>
                </div>
                <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <button
                    onClick={handleOpenCreateHero}
                    className="px-6 py-3 rounded-xl btn-rpg-forest font-black text-sm flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <UserPlus className="w-5 h-5" />
                    <span>Dar de Alta a Mi Primer Héroe</span>
                  </button>
                  <button
                    onClick={handleToggleParentMode}
                    className="px-5 py-3 rounded-xl btn-rpg-plum font-black text-xs flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Shield className="w-4 h-4" />
                    <span>Acceder a Zona Padres</span>
                  </button>
                </div>
              </div>
            ) : kidsTab === 'armory' ? (
              /* FULL-WIDTH 5-HERO GALLERY + EVOLUTION ROADMAP + EQUIPMENT BAR */
              <AvatarArmory
                hero={activeHero}
                heroes={state.heroes}
                onSelectHero={handleSelectHero}
                onCreateHero={handleOpenCreateHero}
                onUpdateEquipment={handleUpdateEquipment}
                onOpenCustomizer={handleOpenEditHero}
              />
            ) : (
              /* FULL-HEIGHT ILLUSTRATED MAP + SCROLLABLE QUEST BOARD */
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch flex-1 min-h-0">
                <div className="lg:col-span-5 xl:col-span-5 order-2 lg:order-1 lg:h-full min-h-0 flex flex-col">
                  <WorldPathMap
                    hero={activeHero}
                    onPlayCurrentQuest={handlePlayCurrentQuest}
                    onPlayNode={handlePlayMapNode}
                    onOpenArmory={() => setKidsTab('armory')}
                  />
                </div>

                <div
                  ref={questColumnRef}
                  className="lg:col-span-7 xl:col-span-7 order-1 lg:order-2 lg:h-full min-h-0 flex flex-col"
                >
                  <QuestList
                    habits={state.habits}
                    activeHero={activeHero}
                    logs={state.logs}
                    onCompleteQuest={handleCompleteQuest}
                    selectedCategory={questCategory}
                    onSelectCategory={setQuestCategory}
                    highlightedHabitId={highlightedHabitId}
                    contextBannerLabel={mapContextLabel}
                    onClearContextBanner={() => setMapContextLabel(null)}
                    bossBanner={
                      <BossChallenge
                        boss={state.bossChallenge}
                        heroes={state.heroes}
                        logs={state.logs}
                        onAttackBoss={handleAttackBoss}
                      />
                    }
                    perfectDayClaimAction={
                      qualifiesForPerfectDayBonus ? (
                        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 pt-1">
                          <span className="text-xs font-bold text-[#92400E]">
                            ¡Escudo intacto! Ya puedes reclamar tu Bono de Día Perfecto.
                          </span>
                          <button
                            type="button"
                            onClick={handleClaimPerfectDayBonus}
                            className="px-3.5 py-1.5 rounded-xl btn-rpg-amber font-black text-xs flex items-center gap-1.5 cursor-pointer shrink-0"
                          >
                            <Sparkles className="w-3.5 h-3.5" />
                            <span>Reclamar +50 XP & +3 🪙</span>
                          </button>
                        </div>
                      ) : undefined
                    }
                  />
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Modals */}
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

          <BadgesModal
            isOpen={isBadgesOpen}
            onClose={() => setIsBadgesOpen(false)}
            badges={state.badges}
            activeHero={activeHero}
          />
        </>
      )}

      <PinModal
        isOpen={isPinModalOpen}
        onClose={() => setIsPinModalOpen(false)}
        correctPin={state.parentPin || '1234'}
        onSuccess={handlePinSuccess}
      />
    </div>
  );
}
