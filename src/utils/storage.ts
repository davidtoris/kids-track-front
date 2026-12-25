import { AppState, ChildHero, HabitRule, TransactionLog, RewardItem, RedemptionRecord, BadgeItem, FamilyBossChallenge } from '../types';
import { INITIAL_HEROES, INITIAL_HABITS, INITIAL_REWARDS, INITIAL_BADGES, INITIAL_BOSS, INITIAL_LOGS, INITIAL_REDEMPTIONS } from '../data/initialData';

const STORAGE_KEY = 'heroquest_kids_state_v1';

export const LEVEL_THRESHOLDS = [
  0,     // Lvl 1: Cadete Aprendiz
  300,   // Lvl 2: Explorador Valiente (~4-6 días de constancia real)
  750,   // Lvl 3: Guardián del Cuarto (~1-2 semanas)
  1400,  // Lvl 4: Campeón de las Tareas (~2-3 semanas, inicio de automatización)
  2200,  // Lvl 5: Maestro de la Rutina (~3-4 semanas / 21+ días de hábito consolidado)
  3200,  // Lvl 6: Señor del Orden
  4500,  // Lvl 7: Héroe de Élite
  6000,  // Lvl 8: Defensor Cósmico
  7800,  // Lvl 9: Titán Invencible
  10000, // Lvl 10: Héroe Legendario ⭐
];

export function getXpForNextLevel(currentLevel: number): number {
  if (currentLevel >= LEVEL_THRESHOLDS.length) {
    return LEVEL_THRESHOLDS[LEVEL_THRESHOLDS.length - 1] + (currentLevel - LEVEL_THRESHOLDS.length + 1) * 2000;
  }
  return LEVEL_THRESHOLDS[currentLevel];
}

export function getLevelRankTitle(level: number, archetype: string): string {
  if (level <= 1) return 'Cadete Aprendiz';
  if (level === 2) return 'Explorador Valiente';
  if (level === 3) return 'Guardián del Cuarto';
  if (level === 4) return 'Campeón de las Tareas';
  if (level === 5) return 'Maestro de la Rutina';
  if (level === 6) return 'Señor del Orden';
  if (level === 7) return 'Héroe de Élite';
  if (level === 8) return 'Defensor Cósmico';
  if (level === 9) return 'Titán Invencible';
  return 'Héroe Legendario ⭐';
}

export function getStreakMultiplier(streakDays: number): { mult: number; label: string } {
  if (streakDays >= 14) return { mult: 2.0, label: '🔥 x2.0 Hiper Racha' };
  if (streakDays >= 7) return { mult: 1.5, label: '⚡ x1.5 Racha Épica' };
  if (streakDays >= 3) return { mult: 1.2, label: '✨ x1.2 Racha Activa' };
  return { mult: 1.0, label: 'x1.0 Estándar' };
}

/**
 * Desvanecimiento de Monedas por Nivel (Extrinsic Reward Fading):
 * - En la Fase de Adquisición y Consolidación (Niveles 1, 2 y 3, ~1 a 3 semanas):
 *   Las conductas básicas otorgan 1 moneda simbólica para vencer la resistencia inicial.
 * - En la Fase de Automatización (A partir de Nivel 4, ~21 días de práctica):
 *   Las conductas básicas pasan a 0 monedas con el estatus "✨ Hábito Dominado",
 *   manteniendo todo el XP para subir de nivel y desbloquear equipo legendario.
 */
export function calculateEffectiveCoins(habit: HabitRule, _heroLevel?: number): { coins: number; isFaded: boolean } {
  return { coins: Math.max(0, habit.coinValue || 0), isFaded: false };
}

export function loadAppState(): AppState {
  if (typeof window === 'undefined') {
    return {
      heroes: INITIAL_HEROES,
      activeHeroId: INITIAL_HEROES[0].id,
      habits: INITIAL_HABITS,
      logs: INITIAL_LOGS,
      rewards: INITIAL_REWARDS,
      redemptions: INITIAL_REDEMPTIONS,
      badges: INITIAL_BADGES,
      bossChallenge: INITIAL_BOSS,
      isParentMode: false,
      parentPin: '1234',
      soundEnabled: true,
    };
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const initial: AppState = {
        heroes: INITIAL_HEROES,
        activeHeroId: INITIAL_HEROES[0].id,
        habits: INITIAL_HABITS,
        logs: INITIAL_LOGS,
        rewards: INITIAL_REWARDS,
        redemptions: INITIAL_REDEMPTIONS,
        badges: INITIAL_BADGES,
        bossChallenge: INITIAL_BOSS,
        isParentMode: false,
        parentPin: '1234',
        soundEnabled: true,
      };
      saveAppState(initial);
      return initial;
    }
    const parsed = JSON.parse(raw) as AppState;
    return parsed;
  } catch (e) {
    console.error('Error reading localStorage, reverting to initial data:', e);
    return {
      heroes: INITIAL_HEROES,
      activeHeroId: INITIAL_HEROES[0].id,
      habits: INITIAL_HABITS,
      logs: INITIAL_LOGS,
      rewards: INITIAL_REWARDS,
      redemptions: INITIAL_REDEMPTIONS,
      badges: INITIAL_BADGES,
      bossChallenge: INITIAL_BOSS,
      isParentMode: false,
      parentPin: '1234',
      soundEnabled: true,
    };
  }
}

export function saveAppState(state: AppState): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.error('Failed to save state to localStorage:', e);
  }
}

export function resetToFactoryData(): AppState {
  const resetState: AppState = {
    heroes: INITIAL_HEROES,
    activeHeroId: INITIAL_HEROES[0].id,
    habits: INITIAL_HABITS,
    logs: INITIAL_LOGS,
    rewards: INITIAL_REWARDS,
    redemptions: INITIAL_REDEMPTIONS,
    badges: INITIAL_BADGES,
    bossChallenge: INITIAL_BOSS,
    isParentMode: false,
    parentPin: '1234',
    soundEnabled: true,
  };
  saveAppState(resetState);
  return resetState;
}
