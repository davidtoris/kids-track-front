export type HeroArchetype = 'knight' | 'monster' | 'hero' | 'wizard' | 'explorer';

export type EquipmentDisplayZone = 'hand' | 'chest' | 'back' | 'head' | 'trinket';

export type ActiveEquipmentSlot = 'weapon' | 'armor' | 'helmet' | 'wings' | 'trinket';

/** 'gloves' se conserva como slot legacy para retrocompatibilidad con héroes guardados */
export type EquipmentSlot = ActiveEquipmentSlot | 'outfit' | 'gloves';

export type EquipmentImpactTier = 'subtle' | 'major';

export interface EquipmentItem {
  id: string;
  name: string;
  slot: EquipmentSlot;
  displayZone: EquipmentDisplayZone;
  icon: string;
  requiredLevel: number;
  requiredXpAtLevel?: number;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  impact: EquipmentImpactTier;
  color: string;
  description: string;
  statBonus?: string;
  badgeArt?: string;
  pedestalOverlayArt?: string;
  legacyAccessoryId?: HeroAccessoryId;
}

export interface HeroEquipmentState {
  weapon?: string;  // displayZone: 'hand'
  armor?: string;   // displayZone: 'chest'
  helmet?: string;  // displayZone: 'head'
  wings?: string;   // displayZone: 'back' (mochilas, capas y alas)
  trinket?: string; // displayZone: 'trinket' (insignia en pedestal/HUD)
  outfit?: string;  // Variante ilustrada de equipo equipada en Armería
  /** @deprecated Conservado como legacy para no romper JSON de héroes guardados */
  gloves?: string;
}

export type HeroHairStyle = 'small' | 'curved' | 'tuft' | 'crest' | 'antlers';
export type HeroEyeStyle = 'big' | 'bold' | 'sparkle';
export type HeroPetId = 'none' | 'mini-dragon' | 'wise-owl' | 'clockwork-drone';

export type HeroAccessoryId =
  | 'none'
  | 'backpack'
  | 'scarf'
  | 'glasses'
  | 'cape'
  | 'horns'
  | 'crown'
  | 'wand'
  | 'shield';

export interface HeroAvatarConfig {
  archetype: HeroArchetype;
  colorScheme: string; // e.g. 'rose', 'emerald', 'amber', 'purple', 'sky', 'indigo'
  accessory: HeroAccessoryId;
  expression:
    | 'happy'
    | 'wink'
    | 'determined'
    | 'surprised'
    | 'playful'
    | 'focused'
    | 'annoyed'
    | 'celebrating'
    | 'tired';
  hairStyle?: HeroHairStyle;
  eyeStyle?: HeroEyeStyle;
  freckles?: boolean;
  blush?: boolean;
  fangs?: boolean;
  pet?: HeroPetId;
  equipment?: HeroEquipmentState;
}

// CAPA 1: Núcleo de Cuentas y Niños (Héroes)
export interface ChildHero {
  id: string;
  name: string;
  title: string;
  archetype: HeroArchetype;
  avatar: HeroAvatarConfig;
  level: number;
  currentXp: number;
  xpToNextLevel: number;
  coins: number;
  dailyHearts: number; // 0 to 3
  maxHearts: number;   // default 3
  currentStreak: number;
  bestStreak: number;
  lastActiveDate: string; // YYYY-MM-DD
  hasPerfectDay: boolean;
  unlockedBadgeIds: string[];
}

// CAPA 2: Catálogo y Configuración de Hábitos / Reglas
export type HabitCategory = 'school' | 'home' | 'emotional' | 'health' | 'routine';
export type HabitType = 'positive' | 'slip'; // Acierto vs Deslice

export interface HabitRule {
  id: string;
  title: string;
  description: string;
  category: HabitCategory;
  type: HabitType;
  xpValue: number;    // e.g. +50 for task, 0 for slip
  coinValue: number;  // e.g. +10 for task, 0 for slip
  heartCost: number;  // 0 for positive, 1 for slip
  icon: string;
  frequency: 'daily' | 'sporadic';
  targetPerDay: number;
  difficulty: 'easy' | 'medium' | 'epic';
}

// CAPA 3: Registro Transaccional (Logs, Historial de XP/Monedas y Rachas)
export type TransactionActionType = 
  | 'positive_habit'
  | 'slip_heart_loss'
  | 'reward_redemption'
  | 'level_up_bonus'
  | 'streak_bonus'
  | 'perfect_day_bonus'
  | 'parent_adjustment';

export interface TransactionLog {
  id: string;
  childId: string;
  childName: string;
  habitId?: string;
  habitTitle: string;
  category: HabitCategory | 'system' | 'reward';
  actionType: TransactionActionType;
  timestamp: string; // ISO string
  xpDelta: number;
  coinDelta: number;
  heartDelta: number;
  note?: string;
  parentApproved: boolean;
}

// CAPA 4: Economía de Recompensas e Insignias (Badges)
export type RewardCategory = 'treat' | 'gaming' | 'outing' | 'privilege';
export type RedemptionStatus = 'pending' | 'approved' | 'delivered' | 'cancelled';

export interface RewardItem {
  id: string;
  title: string;
  description: string;
  coinCost: number;
  icon: string;
  category: RewardCategory;
  stock?: number;
  isPopular?: boolean;
}

export interface RedemptionRecord {
  id: string;
  childId: string;
  childName: string;
  rewardId: string;
  rewardTitle: string;
  coinCost: number;
  status: RedemptionStatus;
  requestedAt: string;
  processedAt?: string;
  parentNote?: string;
}

export interface BadgeItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  category: HabitCategory | 'general';
  xpReward: number;
  coinReward: number;
  criterionType: 'streak' | 'habits_count' | 'perfect_days' | 'coins_saved';
  criterionThreshold: number;
  habitCategoryFilter?: HabitCategory;
}

// Desafío Colaborativo Familiar (Boss Battle)
export interface FamilyBossChallenge {
  id: string;
  name: string;
  title: string;
  maxHp: number;
  currentHp: number;
  icon?: string;
  description: string;
  rewardXp?: number;
  rewardCoins?: number;
  rewardTitle?: string;
  rewardDesc?: string;
  deadlineDate?: string;
  isDefeated?: boolean;
  heroesCount?: number;
  hpPerHero?: number;
  damagePerHabit?: number;
  recommendedMaxHp?: number;
}

export interface AppState {
  heroes: ChildHero[];
  activeHeroId: string;
  habits: HabitRule[];
  logs: TransactionLog[];
  rewards: RewardItem[];
  redemptions: RedemptionRecord[];
  badges: BadgeItem[];
  bossChallenge: FamilyBossChallenge;
  isParentMode: boolean;
  parentPin: string;
  soundEnabled: boolean;
}
