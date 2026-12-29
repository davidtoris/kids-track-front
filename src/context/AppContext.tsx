'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  AppState, 
  ChildHero, 
  HabitRule, 
  RewardItem, 
  RedemptionRecord, 
  TransactionLog, 
  HeroArchetype, 
  HeroAvatarConfig, 
  EquipmentSlot 
} from '../types';
import { 
  loadAppState, 
  saveAppState, 
  getXpForNextLevel, 
  getStreakMultiplier, 
  calculateEffectiveCoins 
} from '../utils/storage';
import { getEquipmentById } from '../data/equipmentData';
import { 
  fetchAppState, 
  apiUpdateHero, 
  apiCreateHero, 
  apiClaimPerfectDay, 
  apiCompleteHabit, 
  apiLogSlip, 
  apiCreateHabit, 
  apiUpdateHabit,
  apiDeleteHabit, 
  apiClaimHabit,
  apiApproveHabitLog,
  apiRejectHabitLog,
  apiDeleteLog,
  apiRedeemReward, 
  apiCreateReward, 
  apiUpdateReward,
  apiDeleteReward,
  apiApproveRedemption, 
  apiRejectRedemption, 
  apiLogCustom, 
  apiAttackBoss, 
  apiResetBoss,
  apiDeleteHero,
  apiClearDemoData
} from '../utils/api';
import { sounds } from '../utils/sound';
import { triggerConfetti } from '../utils/confetti';

interface AppContextType {
  state: AppState | null;
  activeHero: ChildHero | undefined;
  isBackendConnected: boolean;
  levelUpCelebration: { heroName: string; newLevel: number } | null;
  setLevelUpCelebration: (val: { heroName: string; newLevel: number } | null) => void;
  updateState: (newState: AppState) => void;
  refreshFromBackend: () => Promise<void>;
  handleSelectHero: (heroId: string) => void;
  handleToggleSound: () => void;
  handleSaveHero: (heroData: { name: string; title: string; archetype: HeroArchetype; avatar: HeroAvatarConfig }, isEdit?: boolean, targetHeroId?: string) => Promise<void>;
  handleDeleteHero: (heroId: string) => Promise<void>;
  handleUpdateEquipment: (slot: EquipmentSlot, itemId: string) => Promise<void>;
  handleClearDemoData: (wipeHabits?: boolean) => Promise<void>;
  handleCompleteQuest: (habit: HabitRule) => Promise<void>;
  handleApproveHabitLog: (logId: string) => Promise<void>;
  handleRejectHabitLog: (logId: string) => Promise<void>;
  handleParentLogHabit: (childId: string, habit: HabitRule, customNote?: string, targetDate?: string) => Promise<void>;
  handleDeleteLog: (logId: string) => Promise<void>;
  handleParentLogCustom: (childId: string, title: string, xpDelta: number, coinDelta: number, heartDelta: number, note?: string) => Promise<void>;
  handleRedeemReward: (reward: RewardItem) => Promise<void>;
  handleApproveRedemption: (redemptionId: string) => Promise<void>;
  handleRejectRedemption: (redemptionId: string) => Promise<void>;
  handleAddHabit: (habit: HabitRule) => Promise<void>;
  handleUpdateHabit: (habit: HabitRule) => Promise<void>;
  handleDeleteHabit: (habitId: string) => Promise<void>;
  handleAddReward: (reward: RewardItem) => Promise<void>;
  handleUpdateReward: (reward: RewardItem) => Promise<void>;
  handleDeleteReward: (rewardId: string) => Promise<void>;
  handleAttackBoss: (dmg?: number) => Promise<void>;
  handleResetBoss: (options?: { maxHp?: number; difficultyMult?: number }) => Promise<void>;
  handleClaimPerfectDayBonus: () => Promise<void>;
}

const AppContext = createContext<AppContextType | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AppState | null>(null);
  const [isBackendConnected, setIsBackendConnected] = useState<boolean>(false);
  const [levelUpCelebration, setLevelUpCelebration] = useState<{ heroName: string; newLevel: number } | null>(null);

  // Load state on mount (prioritizing Neon PostgreSQL, falling back to localStorage)
  useEffect(() => {
    async function init() {
      try {
        const remoteState = await fetchAppState();
        if (remoteState && Array.isArray(remoteState.heroes)) {
          setState(remoteState);
          setIsBackendConnected(true);
          sounds.enabled = remoteState.soundEnabled;
          saveAppState(remoteState);
          return;
        }
      } catch (err) {
        console.warn('Backend unavailable, using local storage', err);
      }
      const loaded = loadAppState();
      setState(loaded);
      sounds.enabled = loaded.soundEnabled;
      setIsBackendConnected(false);
    }
    init();
  }, []);

  // Save state on change
  const updateState = (newState: AppState) => {
    setState(newState);
    saveAppState(newState);
  };

  // Re-sync with Neon PostgreSQL preserving active view context
  const refreshFromBackend = async () => {
    try {
      const refreshed = await fetchAppState();
      if (refreshed && refreshed.heroes) {
        setState((current) => {
          if (!current) return refreshed;
          return {
            ...refreshed,
            isParentMode: current.isParentMode, // Never kick user out of parent mode
            activeHeroId: current.activeHeroId || refreshed.activeHeroId,
          };
        });
        setIsBackendConnected(true);
        saveAppState(refreshed);
      }
    } catch {
      // Keep optimistic state
    }
  };

  const activeHero = state?.heroes.find((h) => h.id === state.activeHeroId) || state?.heroes[0];

  const handleToggleSound = () => {
    if (!state) return;
    const nextSound = !state.soundEnabled;
    sounds.enabled = nextSound;
    updateState({ ...state, soundEnabled: nextSound });
  };

  const handleSelectHero = (heroId: string) => {
    if (!state) return;
    updateState({ ...state, activeHeroId: heroId });
  };

  const handleSaveHero = async (
    heroData: { name: string; title: string; archetype: HeroArchetype; avatar: HeroAvatarConfig },
    isEdit: boolean = false,
    targetHeroId?: string
  ) => {
    if (!state) return;
    if (isEdit) {
      const targetHero = state.heroes.find((h) => h.id === targetHeroId) || activeHero;
      if (!targetHero) return;

      const updatedHeroes = state.heroes.map((h) =>
        h.id === targetHero.id
          ? { ...h, name: heroData.name, title: heroData.title, archetype: heroData.archetype, avatar: heroData.avatar }
          : h
      );

      const newLog: TransactionLog = {
        id: `log-${Date.now()}`,
        childId: targetHero.id,
        childName: heroData.name,
        habitTitle: `🎨 Avatar personalizado: ${heroData.name}`,
        category: 'system',
        actionType: 'parent_adjustment',
        timestamp: new Date().toISOString(),
        xpDelta: 0,
        coinDelta: 0,
        heartDelta: 0,
        note: `Apariencia y clase actualizadas a ${heroData.archetype}`,
        parentApproved: true,
      };

      updateState({
        ...state,
        heroes: updatedHeroes,
        logs: [newLog, ...state.logs],
      });

      try {
        await apiUpdateHero(targetHero.id, heroData);
        await refreshFromBackend();
      } catch (err) {
        console.error('Error al actualizar héroe en base de datos:', err);
      }
    } else {
      const newHeroId = `hero-${Date.now()}`;
      const newHero: ChildHero = {
        id: newHeroId,
        name: heroData.name,
        title: heroData.title,
        archetype: heroData.archetype,
        avatar: heroData.avatar,
        level: 1,
        currentXp: 0,
        xpToNextLevel: 300,
        coins: 0,
        dailyHearts: 3,
        maxHearts: 3,
        currentStreak: 1,
        bestStreak: 1,
        lastActiveDate: new Date().toISOString().split('T')[0],
        hasPerfectDay: true,
        unlockedBadgeIds: [],
      };

      const newLog: TransactionLog = {
        id: `log-${Date.now()}`,
        childId: newHeroId,
        childName: heroData.name,
        habitTitle: `✨ ¡Bienvenido(a) a HeroQuest, ${heroData.name}!`,
        category: 'system',
        actionType: 'parent_adjustment',
        timestamp: new Date().toISOString(),
        xpDelta: 0,
        coinDelta: 0,
        heartDelta: 0,
        note: 'Inicio de la aventura de héroe',
        parentApproved: true,
      };

      updateState({
        ...state,
        heroes: [...state.heroes, newHero],
        activeHeroId: newHeroId,
        logs: [newLog, ...state.logs],
      });

      try {
        await apiCreateHero(heroData);
        await refreshFromBackend();
      } catch (err) {
        console.error('Error al crear héroe en base de datos:', err);
      }
    }
  };

  const handleUpdateEquipment = async (slot: EquipmentSlot, itemId: string) => {
    if (!state || !activeHero) return;
    const safeAvatar = activeHero.avatar || {
      archetype: activeHero.archetype || 'knight',
      colorScheme: 'purple',
      accessory: 'crown',
      expression: 'happy',
      equipment: {},
    };

    const item = getEquipmentById(itemId);
    const nextEquipment = { ...(safeAvatar.equipment || {}), [slot]: itemId };
    const updatedAvatar: HeroAvatarConfig = {
      ...safeAvatar,
      ...(item?.legacyAccessoryId ? { accessory: item.legacyAccessoryId } : {}),
      equipment: nextEquipment,
    };
    const updatedHeroes = state.heroes.map((h) =>
      h.id === activeHero.id ? { ...h, avatar: updatedAvatar } : h
    );

    updateState({
      ...state,
      heroes: updatedHeroes,
    });

    try {
      await apiUpdateHero(activeHero.id, { avatar: updatedAvatar });
      await refreshFromBackend();
    } catch (err) {
      console.error('Error al guardar equipamiento:', err);
    }
  };

  const handleDeleteHero = async (heroId: string) => {
    if (!state) return;
    const heroToDelete = state.heroes.find((h) => h.id === heroId);
    if (!confirm(`¿Estás seguro de eliminar al héroe "${heroToDelete?.name || heroId}"?`)) return;

    const remainingHeroes = state.heroes.filter((h) => h.id !== heroId);
    const nextActiveId = remainingHeroes[0]?.id || '';
    updateState({
      ...state,
      heroes: remainingHeroes,
      activeHeroId: nextActiveId,
    });

    try {
      await apiDeleteHero(heroId);
      await refreshFromBackend();
    } catch (err) {
      console.error('Error al eliminar héroe en backend:', err);
    }
    sounds.playHeartLost();
  };

  const handleClearDemoData = async (wipeHabits: boolean = false) => {
    if (!state) return;
    if (!confirm('¿Deseas eliminar los datos de demostración para empezar de cero con tus propios hijos?')) return;

    try {
      await apiClearDemoData({ wipeHabits });
    } catch (err) {
      console.warn('Backend clear failed', err);
    }

    const cleanState: AppState = {
      ...state,
      heroes: [],
      activeHeroId: '',
      logs: [],
      redemptions: [],
      habits: wipeHabits ? [] : state.habits,
      isParentMode: state.isParentMode,
    };

    updateState(cleanState);
    await refreshFromBackend();
    sounds.playLevelUp();
  };

  const handleCompleteQuest = async (habit: HabitRule) => {
    if (!state || !activeHero) return;
    const streakInfo = getStreakMultiplier(activeHero.currentStreak);
    const addedXp = Math.round(habit.xpValue * streakInfo.mult);
    const { coins: effectiveBaseCoins } = calculateEffectiveCoins(habit, activeHero.level);
    const addedCoins = Math.round(effectiveBaseCoins * streakInfo.mult);

    const newLog: TransactionLog = {
      id: `log-${Date.now()}`,
      childId: activeHero.id,
      childName: activeHero.name,
      habitId: habit.id,
      habitTitle: habit.title,
      category: habit.category,
      actionType: 'positive_habit',
      timestamp: new Date().toISOString(),
      xpDelta: addedXp,
      coinDelta: addedCoins,
      heartDelta: 0,
      note: 'Esperando validación de papá/mamá',
      parentApproved: false,
    };

    updateState({
      ...state,
      logs: [newLog, ...state.logs],
    });

    try {
      await apiClaimHabit(habit.id, activeHero.id);
      await refreshFromBackend();
    } catch (err) {
      console.error('Error al solicitar aprobación de hábito:', err);
    }
  };

  const handleApproveHabitLog = async (logId: string) => {
    if (!state) return;
    const targetLog = state.logs.find((l) => l.id === logId);
    if (!targetLog) return;

    sounds.playLevelUp();
    sounds.playCoin();
    triggerConfetti({ count: 70, type: 'gold' });

    const targetHero = state.heroes.find((h) => h.id === targetLog.childId);
    if (!targetHero) return;

    let nextXp = targetHero.currentXp + targetLog.xpDelta;
    let nextLevel = targetHero.level;
    let nextXpToNext = targetHero.xpToNextLevel;

    if (nextXp >= nextXpToNext) {
      nextLevel += 1;
      nextXp = nextXp - nextXpToNext;
      nextXpToNext = getXpForNextLevel(nextLevel);
      setLevelUpCelebration({ heroName: targetHero.name, newLevel: nextLevel });
    }

    const nextBossHp = Math.max(0, state.bossChallenge.currentHp - 10);
    const nextBoss = {
      ...state.bossChallenge,
      currentHp: nextBossHp,
      isDefeated: nextBossHp === 0,
    };

    const updatedHeroes = state.heroes.map((h) =>
      h.id === targetHero.id
        ? {
            ...h,
            level: nextLevel,
            currentXp: nextXp,
            xpToNextLevel: nextXpToNext,
            coins: h.coins + targetLog.coinDelta,
          }
        : h
    );

    const updatedLogs = state.logs.map((l) =>
      l.id === logId
        ? { ...l, parentApproved: true, note: 'Validado y aprobado por los padres' }
        : l
    );

    updateState({
      ...state,
      heroes: updatedHeroes,
      logs: updatedLogs,
      bossChallenge: nextBoss,
    });

    try {
      await apiApproveHabitLog(logId);
      await refreshFromBackend();
    } catch (err) {
      console.error('Error al aprobar hábito en backend:', err);
    }
  };

  const handleRejectHabitLog = async (logId: string) => {
    if (!state) return;
    sounds.playHeartLost();
    updateState({
      ...state,
      logs: state.logs.filter((l) => l.id !== logId),
    });

    try {
      await apiRejectHabitLog(logId);
      await refreshFromBackend();
    } catch (err) {
      console.error('Error al rechazar hábito en backend:', err);
    }
  };

  const handleParentLogHabit = async (childId: string, habit: HabitRule, customNote?: string, targetDate?: string) => {
    if (!state) return;
    const targetHero = state.heroes.find((h) => h.id === childId);
    if (!targetHero) return;

    const logTimestamp = targetDate 
      ? new Date(`${targetDate}T12:00:00`).toISOString() 
      : new Date().toISOString();

    if (habit.type === 'positive') {
      const addedXp = habit.xpValue;
      const { coins: effectiveBaseCoins } = calculateEffectiveCoins(habit, targetHero.level);
      const addedCoins = effectiveBaseCoins;

      let nextXp = targetHero.currentXp + addedXp;
      let nextLevel = targetHero.level;
      let nextXpToNext = targetHero.xpToNextLevel;

      if (nextXp >= nextXpToNext) {
        nextLevel += 1;
        nextXp = nextXp - nextXpToNext;
        nextXpToNext = getXpForNextLevel(nextLevel);
        sounds.playLevelUp();
        triggerConfetti({ count: 80, type: 'gold' });
      }

      const newLog: TransactionLog = {
        id: `log-${Date.now()}`,
        childId: targetHero.id,
        childName: targetHero.name,
        habitId: habit.id,
        habitTitle: habit.title,
        category: habit.category,
        actionType: 'positive_habit',
        timestamp: logTimestamp,
        xpDelta: addedXp,
        coinDelta: addedCoins,
        heartDelta: 0,
        note: customNote,
        parentApproved: true,
      };

      const updatedHeroes = state.heroes.map((h) =>
        h.id === targetHero.id
          ? {
              ...h,
              level: nextLevel,
              currentXp: nextXp,
              xpToNextLevel: nextXpToNext,
              coins: h.coins + addedCoins,
            }
          : h
      );

      const nextBossHp = Math.max(0, state.bossChallenge.currentHp - 10);
      const nextBoss = {
        ...state.bossChallenge,
        currentHp: nextBossHp,
        isDefeated: nextBossHp === 0,
      };

      updateState({
        ...state,
        heroes: updatedHeroes,
        logs: [newLog, ...state.logs],
        bossChallenge: nextBoss,
      });

      try {
        await apiCompleteHabit(habit.id, targetHero.id, customNote, logTimestamp);
        await refreshFromBackend();
      } catch (err) {
        console.error('Error al registrar acierto en backend:', err);
      }
    } else {
      const nextHearts = Math.max(0, targetHero.dailyHearts - (habit.heartCost || 1));
      const newLog: TransactionLog = {
        id: `log-${Date.now()}`,
        childId: targetHero.id,
        childName: targetHero.name,
        habitId: habit.id,
        habitTitle: habit.title,
        category: habit.category,
        actionType: 'slip_heart_loss',
        timestamp: logTimestamp,
        xpDelta: 0,
        coinDelta: 0,
        heartDelta: -1,
        note: customNote,
        parentApproved: true,
      };

      const updatedHeroes = state.heroes.map((h) =>
        h.id === targetHero.id
          ? { ...h, dailyHearts: nextHearts, hasPerfectDay: false }
          : h
      );

      updateState({
        ...state,
        heroes: updatedHeroes,
        logs: [newLog, ...state.logs],
      });

      try {
        await apiLogSlip(habit.id, targetHero.id, customNote, logTimestamp);
        await refreshFromBackend();
      } catch (err) {
        console.error('Error al registrar desliz en backend:', err);
      }
    }
  };

  const handleDeleteLog = async (logId: string) => {
    if (!state) return;
    const logToDelete = state.logs.find((l) => l.id === logId);
    if (!logToDelete) return;

    let updatedHeroes = state.heroes;
    if (logToDelete.childId && logToDelete.parentApproved) {
      const hero = state.heroes.find((h) => h.id === logToDelete.childId);
      if (hero) {
        const nextCoins = Math.max(0, hero.coins - (logToDelete.coinDelta || 0));
        const nextXp = Math.max(0, hero.currentXp - (logToDelete.xpDelta || 0));
        const nextHearts = logToDelete.heartDelta < 0
          ? Math.min(3, hero.dailyHearts + Math.abs(logToDelete.heartDelta))
          : hero.dailyHearts;

        updatedHeroes = state.heroes.map((h) =>
          h.id === hero.id
            ? { ...h, coins: nextCoins, currentXp: nextXp, dailyHearts: nextHearts }
            : h
        );
      }
    }

    let updatedBoss = state.bossChallenge;
    if (logToDelete.actionType === 'positive_habit' && logToDelete.parentApproved) {
      const restoredHp = Math.min(state.bossChallenge.maxHp, state.bossChallenge.currentHp + 10);
      updatedBoss = {
        ...state.bossChallenge,
        currentHp: restoredHp,
        isDefeated: false,
      };
    }

    updateState({
      ...state,
      heroes: updatedHeroes,
      logs: state.logs.filter((l) => l.id !== logId),
      bossChallenge: updatedBoss,
    });

    try {
      await apiDeleteLog(logId);
      await refreshFromBackend();
    } catch (err) {
      console.error('Error al eliminar registro en backend:', err);
    }
  };

  const handleParentLogCustom = async (
    childId: string,
    title: string,
    xpDelta: number,
    coinDelta: number,
    heartDelta: number,
    note?: string
  ) => {
    if (!state) return;
    const targetHero = state.heroes.find((h) => h.id === childId);
    if (!targetHero) return;

    let nextXp = Math.max(0, targetHero.currentXp + xpDelta);
    let nextLevel = targetHero.level;
    let nextXpToNext = targetHero.xpToNextLevel;

    if (nextXp >= nextXpToNext) {
      nextLevel += 1;
      nextXp = nextXp - nextXpToNext;
      nextXpToNext = getXpForNextLevel(nextLevel);
    }

    const nextHearts = Math.min(3, Math.max(0, targetHero.dailyHearts + heartDelta));

    const newLog: TransactionLog = {
      id: `log-${Date.now()}`,
      childId: targetHero.id,
      childName: targetHero.name,
      habitTitle: title,
      category: 'system',
      actionType: 'parent_adjustment',
      timestamp: new Date().toISOString(),
      xpDelta,
      coinDelta,
      heartDelta,
      note,
      parentApproved: true,
    };

    const updatedHeroes = state.heroes.map((h) =>
      h.id === targetHero.id
        ? {
            ...h,
            level: nextLevel,
            currentXp: nextXp,
            xpToNextLevel: nextXpToNext,
            coins: Math.max(0, h.coins + coinDelta),
            dailyHearts: nextHearts,
            hasPerfectDay: nextHearts === 3 ? true : (heartDelta < 0 ? false : h.hasPerfectDay),
          }
        : h
    );

    updateState({
      ...state,
      heroes: updatedHeroes,
      logs: [newLog, ...state.logs],
    });

    try {
      await apiLogCustom({ childId, title, xpDelta, coinDelta, heartDelta, note });
      await refreshFromBackend();
    } catch (err) {
      console.error('Error al registrar ajuste en backend:', err);
    }
  };

  const handleRedeemReward = async (reward: RewardItem) => {
    if (!state || !activeHero || activeHero.coins < reward.coinCost) return;

    const newRedemption: RedemptionRecord = {
      id: `redemption-${Date.now()}`,
      childId: activeHero.id,
      childName: activeHero.name,
      rewardId: reward.id,
      rewardTitle: reward.title,
      coinCost: reward.coinCost,
      status: 'pending',
      requestedAt: new Date().toISOString(),
    };

    const newLog: TransactionLog = {
      id: `log-${Date.now()}`,
      childId: activeHero.id,
      childName: activeHero.name,
      habitTitle: `Canje: ${reward.title}`,
      category: 'reward',
      actionType: 'reward_redemption',
      timestamp: new Date().toISOString(),
      xpDelta: 0,
      coinDelta: -reward.coinCost,
      heartDelta: 0,
      parentApproved: false,
    };

    const updatedHeroes = state.heroes.map((h) =>
      h.id === activeHero.id ? { ...h, coins: h.coins - reward.coinCost } : h
    );

    updateState({
      ...state,
      heroes: updatedHeroes,
      redemptions: [newRedemption, ...state.redemptions],
      logs: [newLog, ...state.logs],
    });

    try {
      await apiRedeemReward(reward.id, activeHero.id);
      await refreshFromBackend();
    } catch (err) {
      console.error('Error al canjear recompensa:', err);
    }
  };

  const handleApproveRedemption = async (redemptionId: string) => {
    if (!state) return;
    const updated = state.redemptions.map((r) =>
      r.id === redemptionId
        ? { ...r, status: 'approved' as const, processedAt: new Date().toISOString() }
        : r
    );
    updateState({ ...state, redemptions: updated });

    try {
      await apiApproveRedemption(redemptionId);
      await refreshFromBackend();
    } catch (err) {
      console.error('Error al aprobar canje en backend:', err);
    }
  };

  const handleRejectRedemption = async (redemptionId: string) => {
    if (!state) return;
    const targetRed = state.redemptions.find((r) => r.id === redemptionId);
    if (!targetRed) return;

    const updated = state.redemptions.map((r) =>
      r.id === redemptionId
        ? { ...r, status: 'cancelled' as const, processedAt: new Date().toISOString() }
        : r
    );

    const updatedHeroes = state.heroes.map((h) =>
      h.id === targetRed.childId ? { ...h, coins: h.coins + targetRed.coinCost } : h
    );

    updateState({
      ...state,
      heroes: updatedHeroes,
      redemptions: updated,
    });

    try {
      await apiRejectRedemption(redemptionId);
      await refreshFromBackend();
    } catch (err) {
      console.error('Error al rechazar canje en backend:', err);
    }
  };

  const handleAddHabit = async (habit: HabitRule) => {
    if (!state) return;
    updateState({ ...state, habits: [habit, ...state.habits] });
    try {
      await apiCreateHabit(habit);
      await refreshFromBackend();
    } catch (err) {
      console.error('Error al crear hábito en backend:', err);
    }
  };

  const handleUpdateHabit = async (habit: HabitRule) => {
    if (!state) return;
    const updatedHabits = state.habits.map((h) => (h.id === habit.id ? habit : h));
    updateState({ ...state, habits: updatedHabits });
    try {
      await apiUpdateHabit(habit.id, habit);
      await refreshFromBackend();
    } catch (err) {
      console.error('Error al actualizar hábito en backend:', err);
    }
  };

  const handleDeleteHabit = async (habitId: string) => {
    if (!state) return;
    updateState({ ...state, habits: state.habits.filter((h) => h.id !== habitId) });
    try {
      await apiDeleteHabit(habitId);
      await refreshFromBackend();
    } catch (err) {
      console.error('Error al eliminar hábito en backend:', err);
    }
  };

  const handleAddReward = async (reward: RewardItem) => {
    if (!state) return;
    updateState({ ...state, rewards: [reward, ...state.rewards] });
    try {
      await apiCreateReward(reward);
      await refreshFromBackend();
    } catch (err) {
      console.error('Error al crear recompensa en backend:', err);
    }
  };

  const handleUpdateReward = async (reward: RewardItem) => {
    if (!state) return;
    const updated = state.rewards.map((r) => (r.id === reward.id ? reward : r));
    updateState({ ...state, rewards: updated });
    try {
      await apiUpdateReward(reward.id, reward);
      await refreshFromBackend();
    } catch (err) {
      console.error('Error al actualizar recompensa en backend:', err);
    }
  };

  const handleDeleteReward = async (rewardId: string) => {
    if (!state) return;
    updateState({ ...state, rewards: state.rewards.filter((r) => r.id !== rewardId) });
    try {
      await apiDeleteReward(rewardId);
      await refreshFromBackend();
    } catch (err) {
      console.error('Error al eliminar recompensa en backend:', err);
    }
  };

  const handleAttackBoss = async (dmg: number = 10) => {
    if (!state) return;
    const nextHp = Math.max(0, state.bossChallenge.currentHp - dmg);
    updateState({
      ...state,
      bossChallenge: {
        ...state.bossChallenge,
        currentHp: nextHp,
        isDefeated: nextHp === 0,
      },
    });

    try {
      await apiAttackBoss(dmg);
      await refreshFromBackend();
    } catch (err) {
      console.error('Error al atacar jefe en backend:', err);
    }
  };

  const handleResetBoss = async (options?: { maxHp?: number; difficultyMult?: number }) => {
    if (!state) return;
    const heroesCount = state.heroes.length || 1;
    const calculatedMaxHp = options?.maxHp 
      ? options.maxHp 
      : Math.round(Math.max(250, heroesCount * 250) * (options?.difficultyMult || 1.0));

    updateState({
      ...state,
      bossChallenge: {
        ...state.bossChallenge,
        maxHp: calculatedMaxHp,
        currentHp: calculatedMaxHp,
        isDefeated: false,
      },
    });

    try {
      await apiResetBoss({ maxHp: calculatedMaxHp, difficultyMult: options?.difficultyMult || 1.0 });
      await refreshFromBackend();
      sounds.playCoin();
    } catch (err) {
      console.error('Error al reiniciar jefe en backend:', err);
    }
  };

  const handleClaimPerfectDayBonus = async () => {
    if (!state || !activeHero || activeHero.dailyHearts < 3) return;
    sounds.playLevelUp();
    triggerConfetti({ count: 80, type: 'gold' });

    const addedXp = 50;
    const addedCoins = 3;
    let nextXp = activeHero.currentXp + addedXp;
    let nextLevel = activeHero.level;
    let nextXpToNext = activeHero.xpToNextLevel;

    if (nextXp >= nextXpToNext) {
      nextLevel += 1;
      nextXp = nextXp - nextXpToNext;
      nextXpToNext = getXpForNextLevel(nextLevel);
    }

    const updatedHeroes = state.heroes.map((h) =>
      h.id === activeHero.id
        ? {
            ...h,
            level: nextLevel,
            currentXp: nextXp,
            xpToNextLevel: nextXpToNext,
            coins: h.coins + addedCoins,
            hasPerfectDay: false,
            currentStreak: h.currentStreak + 1,
            bestStreak: Math.max(h.bestStreak, h.currentStreak + 1),
          }
        : h
    );

    updateState({
      ...state,
      heroes: updatedHeroes,
    });

    try {
      await apiClaimPerfectDay(activeHero.id);
      await refreshFromBackend();
    } catch (err) {
      console.error('Error al reclamar bono de día perfecto:', err);
    }
  };

  return (
    <AppContext.Provider
      value={{
        state,
        activeHero,
        isBackendConnected,
        levelUpCelebration,
        setLevelUpCelebration,
        updateState,
        refreshFromBackend,
        handleSelectHero,
        handleToggleSound,
        handleSaveHero,
        handleDeleteHero,
        handleUpdateEquipment,
        handleClearDemoData,
        handleCompleteQuest,
        handleApproveHabitLog,
        handleRejectHabitLog,
        handleParentLogHabit,
        handleDeleteLog,
        handleParentLogCustom,
        handleRedeemReward,
        handleApproveRedemption,
        handleRejectRedemption,
        handleAddHabit,
        handleUpdateHabit,
        handleDeleteHabit,
        handleAddReward,
        handleUpdateReward,
        handleDeleteReward,
        handleAttackBoss,
        handleResetBoss,
        handleClaimPerfectDayBonus,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useAppContext(): AppContextType {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}
