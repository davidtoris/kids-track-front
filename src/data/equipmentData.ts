import {
  ActiveEquipmentSlot,
  ChildHero,
  EquipmentDisplayZone,
  EquipmentItem,
  HeroAccessoryId,
  HeroAvatarConfig,
  HeroEquipmentState,
} from '../types';

export interface EquipmentZoneMeta {
  zone: EquipmentDisplayZone;
  slot: ActiveEquipmentSlot;
  label: string;
  shortLabel: string;
  emoji: string;
  placementHint: string;
  isPrimaryAnchor: boolean;
}

/**
 * 4 anclas principales en el avatar (hand, chest, back, head)
 * + 1 ranura secundaria en pedestal/HUD (trinket) para detalles pequeños (brújula, linterna, medallón).
 */
export const EQUIPMENT_ZONES: EquipmentZoneMeta[] = [
  {
    zone: 'hand',
    slot: 'weapon',
    label: 'Arma',
    shortLabel: 'Arma',
    emoji: '🗡️',
    placementHint: 'Arma',
    isPrimaryAnchor: true,
  },
  {
    zone: 'chest',
    slot: 'armor',
    label: 'Armadura',
    shortLabel: 'Armadura',
    emoji: '🛡️',
    placementHint: 'Armadura',
    isPrimaryAnchor: true,
  },
  {
    zone: 'back',
    slot: 'wings',
    label: 'Capa / Mochila',
    shortLabel: 'Capa / Mochila',
    emoji: '🎒',
    placementHint: 'Capa / Mochila',
    isPrimaryAnchor: true,
  },
  {
    zone: 'head',
    slot: 'helmet',
    label: 'Casco',
    shortLabel: 'Casco',
    emoji: '👑',
    placementHint: 'Casco',
    isPrimaryAnchor: true,
  },
  {
    zone: 'trinket',
    slot: 'trinket',
    label: 'Insignia de Base',
    shortLabel: 'Insignia',
    emoji: '🧭',
    placementHint: 'Insignia de Base',
    isPrimaryAnchor: false,
  },
];

export const EQUIPMENT_ZONE_BY_SLOT: Record<ActiveEquipmentSlot, EquipmentZoneMeta> = {
  weapon: EQUIPMENT_ZONES[0],
  armor: EQUIPMENT_ZONES[1],
  wings: EQUIPMENT_ZONES[2],
  helmet: EQUIPMENT_ZONES[3],
  trinket: EQUIPMENT_ZONES[4],
};

/**
 * Catálogo alineado a las 5 fases de evolución: Nv. 1, 3, 6, 10 y 15.
 * - Nv. 1 y 3: progresión sutil (herramientas, mochilas, gafas, insignias de pedestal).
 * - Nv. 6, 10 y 15: hitos visuales mayores (armaduras metálicas, capas/alas, yelmos, coronas y reliquias).
 */
export const EQUIPMENT_CATALOG: EquipmentItem[] = [
  // ===================== HAND (MANO: ARMAS / HERRAMIENTAS) =====================
  {
    id: 'weapon-wood',
    name: 'Daga de Madera',
    slot: 'weapon',
    displayZone: 'hand',
    icon: '🗡️',
    requiredLevel: 1,
    rarity: 'common',
    impact: 'subtle',
    color: '#2E7D32',
    description: 'El arma clásica tallada en roble para iniciar tu viaje.',
    statBonus: '+5 Poder',
  },
  {
    id: 'weapon-steel',
    name: 'Espada de Bronce',
    slot: 'weapon',
    displayZone: 'hand',
    icon: '⚔️',
    requiredLevel: 3,
    rarity: 'rare',
    impact: 'subtle',
    color: '#2563EB',
    description: 'Herramienta equilibrada para exploradores de misiones diarias.',
    statBonus: '+15 Poder',
  },
  {
    id: 'weapon-forged',
    name: 'Espada de Acero Forjado',
    slot: 'weapon',
    displayZone: 'hand',
    icon: '🗡️',
    requiredLevel: 6,
    rarity: 'rare',
    impact: 'major',
    color: '#2563EB',
    description: 'Acero templado digno de un guerrero experto del reino.',
    statBonus: '+28 Poder',
  },
  {
    id: 'weapon-laser',
    name: 'Espada Rúnica del Sol',
    slot: 'weapon',
    displayZone: 'hand',
    icon: '🔱',
    requiredLevel: 10,
    rarity: 'epic',
    impact: 'major',
    color: '#7C3AED',
    description: 'Hoja encantada con runas antiguas que brilla con valor.',
    statBonus: '+45 Poder Rúnico',
  },
  {
    id: 'weapon-cosmic',
    name: 'Espada Dorada del Reino',
    slot: 'weapon',
    displayZone: 'hand',
    icon: '🌟',
    requiredLevel: 15,
    rarity: 'legendary',
    impact: 'major',
    color: '#D97706',
    description: 'Reliquia legendaria forjada con oro de la montaña real.',
    statBonus: '+80 Poder Real',
  },

  // ===================== CHEST (PECHERA: ARMADURAS) =====================
  {
    id: 'armor-tunic',
    name: 'Túnica Básica',
    slot: 'armor',
    displayZone: 'chest',
    icon: '🥋',
    requiredLevel: 1,
    rarity: 'common',
    impact: 'subtle',
    color: '#2E7D32',
    description: 'Ligera, cómoda y cosida para las primeras misiones.',
    statBonus: '+5 Defensa',
  },
  {
    id: 'armor-scout',
    name: 'Chaleco de Explorador',
    slot: 'armor',
    displayZone: 'chest',
    icon: '🧥',
    requiredLevel: 3,
    rarity: 'rare',
    impact: 'subtle',
    color: '#2563EB',
    description: 'Tela reforzada con bolsillos de cuero para el camino.',
    statBonus: '+14 Defensa',
  },
  {
    id: 'armor-iron',
    name: 'Pechera de Escamas y Acero',
    slot: 'armor',
    displayZone: 'chest',
    icon: '🛡️',
    requiredLevel: 6,
    rarity: 'rare',
    impact: 'major',
    color: '#2563EB',
    description: 'Placas de acero pulido que resisten cualquier berrinche.',
    statBonus: '+30 Defensa',
  },
  {
    id: 'armor-cyber',
    name: 'Armadura de Plata Rúnica',
    slot: 'armor',
    displayZone: 'chest',
    icon: '🦺',
    requiredLevel: 10,
    rarity: 'epic',
    impact: 'major',
    color: '#7C3AED',
    description: 'Cota de malla encantada con grabados de protección.',
    statBonus: '+55 Defensa Rúnica',
  },
  {
    id: 'armor-dragon',
    name: 'Armadura Legendaria Dorada',
    slot: 'armor',
    displayZone: 'chest',
    icon: '🐉',
    requiredLevel: 15,
    rarity: 'legendary',
    impact: 'major',
    color: '#D97706',
    description: 'Escamas doradas impenetrables de los antiguos guardianes.',
    statBonus: '+90 Escudo Definitivo',
  },

  // ===================== BACK (ESPALDA: MOCHILAS, CAPAS Y ALAS) =====================
  {
    id: 'back-backpack',
    name: 'Mochila de Viaje',
    slot: 'wings',
    displayZone: 'back',
    icon: '🎒',
    requiredLevel: 1,
    rarity: 'common',
    impact: 'subtle',
    color: '#2E7D32',
    description: 'Mochila ligera de cuero para llevar cuadernos y provisiones.',
    statBonus: '+5 Organización',
    legacyAccessoryId: 'backpack',
  },
  {
    id: 'back-backpack-compass',
    name: 'Mochila con Brújula',
    slot: 'wings',
    displayZone: 'back',
    icon: '🧭',
    requiredLevel: 3,
    rarity: 'rare',
    impact: 'subtle',
    color: '#2563EB',
    description: 'Variante de mochila de explorador equipada con brújula lateral.',
    statBonus: '+15 Orientación',
    legacyAccessoryId: 'backpack',
  },
  {
    id: 'wings-cape',
    name: 'Capa de Explorador',
    slot: 'wings',
    displayZone: 'back',
    icon: '🧣',
    requiredLevel: 6,
    rarity: 'rare',
    impact: 'major',
    color: '#B91C1C',
    description: 'Capa heroica que ondea con orgullo al cumplir cada tarea.',
    statBonus: '+25 Carisma',
    legacyAccessoryId: 'cape',
  },
  {
    id: 'wings-cyber',
    name: 'Alas de Guardián',
    slot: 'wings',
    displayZone: 'back',
    icon: '🪽',
    requiredLevel: 10,
    rarity: 'epic',
    impact: 'major',
    color: '#7C3AED',
    description: 'Alas maestras de plumas y energía para cruzar montañas.',
    statBonus: '+50 Vuelo Ágil',
  },
  {
    id: 'wings-celestial',
    name: 'Alas Doradas & Aura',
    slot: 'wings',
    displayZone: 'back',
    icon: '🦅',
    requiredLevel: 15,
    rarity: 'legendary',
    impact: 'major',
    color: '#D97706',
    description: 'Plumas doradas majestuosas que envuelven al héroe en luz solar.',
    statBonus: '+85 Bendición Solar',
  },

  // ===================== HEAD (CABEZA: BANDANAS, GAFAS, CASCOS Y CORONAS) =====================
  {
    id: 'helm-bandana',
    name: 'Bandana de Aprendiz',
    slot: 'helmet',
    displayZone: 'head',
    icon: '🎀',
    requiredLevel: 1,
    rarity: 'common',
    impact: 'subtle',
    color: '#2E7D32',
    description: 'Mantiene la frente fresca durante el estudio y la lectura.',
    statBonus: '+5 Concentración',
  },
  {
    id: 'helm-glasses',
    name: 'Gafas de Sabio',
    slot: 'helmet',
    displayZone: 'head',
    icon: '👓',
    requiredLevel: 3,
    rarity: 'rare',
    impact: 'subtle',
    color: '#2563EB',
    description: 'Lentes de precisión para leer, inventar y resolver retos.',
    statBonus: '+15 Enfoque',
    legacyAccessoryId: 'glasses',
  },
  {
    id: 'helm-steel',
    name: 'Yelmo de Acero',
    slot: 'helmet',
    displayZone: 'head',
    icon: '🪖',
    requiredLevel: 6,
    rarity: 'rare',
    impact: 'major',
    color: '#2563EB',
    description: 'Protección clásica de caballero con visera firme.',
    statBonus: '+28 Firmeza',
  },
  {
    id: 'helm-visor',
    name: 'Cuernos y Visor Rúnico',
    slot: 'helmet',
    displayZone: 'head',
    icon: '🔥',
    requiredLevel: 10,
    rarity: 'epic',
    impact: 'major',
    color: '#7C3AED',
    description: 'Distintivo maestro de fuego y visión táctica avanzada.',
    statBonus: '+48 Visión Táctica',
    legacyAccessoryId: 'horns',
  },
  {
    id: 'helm-crown',
    name: 'Corona Real de Oro',
    slot: 'helmet',
    displayZone: 'head',
    icon: '👑',
    requiredLevel: 15,
    rarity: 'legendary',
    impact: 'major',
    color: '#D97706',
    description: 'Símbolo indiscutible de honor y hábitos legendarios.',
    statBonus: '+80 Aura de Líder',
    legacyAccessoryId: 'crown',
  },

  // ===================== TRINKET (INSIGNIAS DE PEDESTAL: SOLO CAMBIA LA BASE) =====================
  {
    id: 'trinket-compass',
    name: 'Brújula de Orientación',
    slot: 'trinket',
    displayZone: 'trinket',
    icon: '🧭',
    requiredLevel: 1,
    requiredXpAtLevel: 0,
    rarity: 'common',
    impact: 'subtle',
    color: '#2E7D32',
    description: 'Insignia de Exploración tallada en la base del tronco.',
    statBonus: '+10% XP Rápidas',
    badgeArt: '/art/pedestals/badge-compass.png',
    pedestalOverlayArt: '/art/pedestals/overlay-compass.png',
    legacyAccessoryId: 'scarf',
  },
  {
    id: 'trinket-clover',
    name: 'Trébol del Esfuerzo',
    slot: 'trinket',
    displayZone: 'trinket',
    icon: '🍀',
    requiredLevel: 1,
    requiredXpAtLevel: 120,
    rarity: 'common',
    impact: 'subtle',
    color: '#2E7D32',
    description: 'Insignia de Hábitos que protege tu racha diaria.',
    statBonus: '+1 Comodín Racha',
    badgeArt: '/art/pedestals/badge-clover.png',
    pedestalOverlayArt: '/art/pedestals/overlay-clover.png',
  },
  {
    id: 'trinket-lantern',
    name: 'Farol del Guardián',
    slot: 'trinket',
    displayZone: 'trinket',
    icon: '🏮',
    requiredLevel: 2,
    requiredXpAtLevel: 0,
    rarity: 'rare',
    impact: 'subtle',
    color: '#2563EB',
    description: 'Insignia de Responsabilidad tallada con luz cálida.',
    statBonus: '+15% XP Hogar',
    badgeArt: '/art/pedestals/badge-lantern.png',
    pedestalOverlayArt: '/art/pedestals/overlay-lantern.png',
  },
  {
    id: 'trinket-scroll',
    name: 'Pergamino de Sabiduría',
    slot: 'trinket',
    displayZone: 'trinket',
    icon: '📜',
    requiredLevel: 2,
    requiredXpAtLevel: 300,
    rarity: 'epic',
    impact: 'subtle',
    color: '#7C3AED',
    description: 'Insignia de Aprendizaje para lectura y deberes.',
    statBonus: '+15% XP Lectura',
    badgeArt: '/art/pedestals/badge-scroll.png',
    pedestalOverlayArt: '/art/pedestals/overlay-scroll.png',
  },
  {
    id: 'trinket-heart',
    name: 'Medalla de Corazón',
    slot: 'trinket',
    displayZone: 'trinket',
    icon: '💛',
    requiredLevel: 2,
    requiredXpAtLevel: 550,
    rarity: 'legendary',
    impact: 'major',
    color: '#D97706',
    description: 'Insignia de Amistad por ayudar a la familia.',
    statBonus: '+1 Moneda Ayuda',
    badgeArt: '/art/pedestals/badge-heart.png',
    pedestalOverlayArt: '/art/pedestals/overlay-heart.png',
  },
];

/**
 * Ítems legacy de 'gloves' conservados fuera del catálogo principal para mantener
 * 100% retrocompatibilidad si un héroe guardado en BD todavía los referencia.
 */
export const LEGACY_EQUIPMENT_ITEMS: EquipmentItem[] = [
  {
    id: 'gloves-leather',
    name: 'Guantes de Cuero',
    slot: 'gloves',
    displayZone: 'trinket',
    icon: '🧤',
    requiredLevel: 1,
    rarity: 'common',
    impact: 'subtle',
    color: '#2E7D32',
    description: 'Reliquia clásica de destreza (equipo legacy).',
    statBonus: '+5 Destreza',
  },
  {
    id: 'gloves-power',
    name: 'Guantes de Guardián',
    slot: 'gloves',
    displayZone: 'trinket',
    icon: '🥊',
    requiredLevel: 3,
    rarity: 'rare',
    impact: 'subtle',
    color: '#2563EB',
    description: 'Reforzados con latón para cumplir misiones con gran agilidad.',
    statBonus: '+20 Rapidez',
  },
  {
    id: 'gloves-gauntlet',
    name: 'Brazales de Titán',
    slot: 'gloves',
    displayZone: 'trinket',
    icon: '🛡️',
    requiredLevel: 6,
    rarity: 'epic',
    impact: 'major',
    color: '#7C3AED',
    description: 'Brazaletes forjados capaces de levantar montañas de ropa.',
    statBonus: '+45 Fuerza Titánica',
  },
];

const LEGACY_GLOVES_FALLBACK_TRINKET: Record<string, string> = {
  'gloves-leather': 'trinket-compass',
  'gloves-power': 'trinket-clover',
  'gloves-gauntlet': 'trinket-lantern',
};

const LEGACY_TRINKET_ALIAS: Record<string, string> = {
  'trinket-scarf': 'trinket-compass',
  'trinket-medallion': 'trinket-scroll',
  'trinket-relic': 'trinket-heart',
};

const LEGACY_ACCESSORY_TO_EQUIPMENT: Partial<
  Record<HeroAccessoryId, { slot: ActiveEquipmentSlot; itemId: string }>
> = {
  backpack: { slot: 'wings', itemId: 'back-backpack' },
  cape: { slot: 'wings', itemId: 'wings-cape' },
  glasses: { slot: 'helmet', itemId: 'helm-glasses' },
  horns: { slot: 'helmet', itemId: 'helm-visor' },
  crown: { slot: 'helmet', itemId: 'helm-crown' },
  scarf: { slot: 'trinket', itemId: 'trinket-compass' },
};

export function isEquipmentItemUnlocked(
  hero: Pick<ChildHero, 'level' | 'currentXp'>,
  item: Pick<EquipmentItem, 'requiredLevel' | 'requiredXpAtLevel'>
): boolean {
  if (hero.level > item.requiredLevel) return true;
  if (hero.level < item.requiredLevel) return false;
  return (hero.currentXp || 0) >= (item.requiredXpAtLevel || 0);
}

export function getEquipmentLockLabel(
  item: Pick<EquipmentItem, 'requiredLevel' | 'requiredXpAtLevel'>
): string {
  if (item.requiredXpAtLevel && item.requiredXpAtLevel > 0) {
    return `Nv. ${item.requiredLevel} · ${item.requiredXpAtLevel} XP`;
  }
  return `Nivel ${item.requiredLevel}`;
}

export function getEquipmentById(id?: string): EquipmentItem | undefined {
  if (!id) return undefined;
  const normalizedId = LEGACY_TRINKET_ALIAS[id] || id;
  return (
    EQUIPMENT_CATALOG.find((item) => item.id === normalizedId) ||
    LEGACY_EQUIPMENT_ITEMS.find((item) => item.id === normalizedId)
  );
}

const STARTER_EQUIPMENT_DEFAULTS: Record<ActiveEquipmentSlot, string> = {
  weapon: 'weapon-wood',
  armor: 'armor-tunic',
  wings: 'back-backpack',
  helmet: 'helm-bandana',
  trinket: 'trinket-compass',
};

/**
 * Resuelve el equipo activo del héroe combinando:
 * 1) Las ranuras guardadas en `avatar.equipment`
 * 2) Retrocompatibilidad con `avatar.equipment.gloves` (legacy -> trinket si trinket está vacío)
 * 3) Retrocompatibilidad con `avatar.accessory` legacy (solo si el slot está vacío y cumple el nivel)
 * 4) Equipo inicial de Nv. 1 equipado por defecto en cualquier ranura vacía
 */
export function resolveHeroEquipment(
  avatar?: HeroAvatarConfig,
  heroLevel: number = 1
): HeroEquipmentState {
  const raw: HeroEquipmentState = { ...(avatar?.equipment || {}) };

  if (raw.trinket && LEGACY_TRINKET_ALIAS[raw.trinket]) {
    raw.trinket = LEGACY_TRINKET_ALIAS[raw.trinket];
  }

  if (!raw.trinket && raw.gloves) {
    raw.trinket = LEGACY_GLOVES_FALLBACK_TRINKET[raw.gloves] || raw.gloves;
  }

  if (avatar?.accessory && avatar.accessory !== 'none') {
    const mapped = LEGACY_ACCESSORY_TO_EQUIPMENT[avatar.accessory];
    if (mapped && !raw[mapped.slot]) {
      const targetItem = getEquipmentById(mapped.itemId);
      if (targetItem && heroLevel >= targetItem.requiredLevel) {
        raw[mapped.slot] = mapped.itemId;
      }
    }
  }

  // En Nv. 1 el equipo inicial queda equipado por defecto en cada ranura
  (Object.keys(STARTER_EQUIPMENT_DEFAULTS) as ActiveEquipmentSlot[]).forEach((slot) => {
    if (!raw[slot]) {
      raw[slot] = STARTER_EQUIPMENT_DEFAULTS[slot];
    }
  });

  return raw;
}

export function getDefaultEquipmentForLevel(level: number): HeroEquipmentState {
  return {
    weapon:
      level >= 15
        ? 'weapon-cosmic'
        : level >= 10
        ? 'weapon-laser'
        : level >= 6
        ? 'weapon-forged'
        : level >= 3
        ? 'weapon-steel'
        : 'weapon-wood',
    armor:
      level >= 15
        ? 'armor-dragon'
        : level >= 10
        ? 'armor-cyber'
        : level >= 6
        ? 'armor-iron'
        : level >= 3
        ? 'armor-scout'
        : 'armor-tunic',
    wings:
      level >= 15
        ? 'wings-celestial'
        : level >= 10
        ? 'wings-cyber'
        : level >= 6
        ? 'wings-cape'
        : level >= 3
        ? 'back-backpack-compass'
        : 'back-backpack',
    helmet:
      level >= 15
        ? 'helm-crown'
        : level >= 10
        ? 'helm-visor'
        : level >= 6
        ? 'helm-steel'
        : level >= 3
        ? 'helm-glasses'
        : 'helm-bandana',
    trinket:
      level >= 3
        ? 'trinket-heart'
        : level >= 2
        ? 'trinket-lantern'
        : 'trinket-compass',
  };
}
