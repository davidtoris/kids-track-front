import { ChildHero, HeroArchetype, HeroAvatarConfig, HeroHairStyle } from '../types';

export interface HeroArchetypeArtInfo {
  archetype: HeroArchetype;
  classLabel: string;
  starterGear: string;
  cardArt: string;
  portraitArt: string;
}

export interface EvolutionStage {
  stage: 1 | 2 | 3 | 4 | 5;
  name: string;
  levelRange: string;
  minLevel: number;
  maxLevel: number;
  nextUpgradeBadge?: string;
  pedestalName: string;
  bullets: string[];
  art: string;
}

export const HERO_ARCHETYPE_ART: Record<HeroArchetype, HeroArchetypeArtInfo> = {
  monster: {
    archetype: 'monster',
    classLabel: 'Dragón Guerrero',
    starterGear: 'Daga de Madera',
    cardArt: '/art/heroes/hero-monster.jpg',
    portraitArt: '/art/portrait-monster.jpg',
  },
  hero: {
    archetype: 'hero',
    classLabel: 'Ágil Goleador / Ninja',
    starterGear: 'Botas Ligeras',
    cardArt: '/art/heroes/hero-hero.jpg',
    portraitArt: '/art/portrait-hero.jpg',
  },
  knight: {
    archetype: 'knight',
    classLabel: 'Inventor / Mago',
    starterGear: 'Lentes de Inventor',
    cardArt: '/art/heroes/hero-knight.jpg',
    portraitArt: '/art/portrait-knight.jpg',
  },
  explorer: {
    archetype: 'explorer',
    classLabel: 'Exploradora / Maga de la Naturaleza',
    starterGear: 'Arco de Madera',
    cardArt: '/art/heroes/hero-explorer.jpg',
    portraitArt: '/art/portrait-explorer.jpg',
  },
  wizard: {
    archetype: 'wizard',
    classLabel: 'Maga Estelar / Hechicera',
    starterGear: 'Vara Estelar',
    cardArt: '/art/heroes/hero-wizard.jpg',
    portraitArt: '/art/portrait-wizard.jpg',
  },
};

export const DRAGON_EVOLUTION_STAGES: EvolutionStage[] = [
  {
    stage: 1,
    name: 'Aprendiz',
    levelRange: 'Nv. 1 - 2',
    minLevel: 1,
    maxLevel: 2,
    nextUpgradeBadge: '+ Casco & Mascota',
    pedestalName: 'Pedestal de Tronco',
    bullets: ['Túnica Básica', 'Daga de Madera', 'Sin alas / Sin casco'],
    art: '/art/evolutions/dragon-stage-1.jpg',
  },
  {
    stage: 2,
    name: 'Explorador',
    levelRange: 'Nv. 3 - 5',
    minLevel: 3,
    maxLevel: 5,
    nextUpgradeBadge: '+ Alas & Escamas',
    pedestalName: 'Pedestal de Bronce',
    bullets: [
      'Espada de Bronce',
      'Gorro de Viaje',
      'Mascota Acompañante',
      'Pedestal de Bronce',
    ],
    art: '/art/evolutions/dragon-stage-2.jpg',
  },
  {
    stage: 3,
    name: 'Guerrero',
    levelRange: 'Nv. 6 - 9',
    minLevel: 6,
    maxLevel: 9,
    nextUpgradeBadge: '+ Fuego & Runa',
    pedestalName: 'Pedestal de Piedra',
    bullets: [
      'Espada de Acero',
      'Armadura de Escamas',
      'Pequeñas Alas & Capa',
      'Pedestal de Piedra',
    ],
    art: '/art/evolutions/dragon-stage-3.jpg',
  },
  {
    stage: 4,
    name: 'Maestro',
    levelRange: 'Nv. 10 - 14',
    minLevel: 10,
    maxLevel: 14,
    nextUpgradeBadge: '+ Aura Legendaria',
    pedestalName: 'Pedestal Rúnico',
    bullets: [
      'Espada Ígnea Encantada',
      'Casco de Caballero Dragón',
      'Alas de Dragón & Aura',
      'Pedestal Rúnico',
    ],
    art: '/art/evolutions/dragon-stage-4.jpg',
  },
  {
    stage: 5,
    name: 'Leyenda',
    levelRange: 'Nv. 15 - 20',
    minLevel: 15,
    maxLevel: 20,
    pedestalName: 'Pedestal Dorado',
    bullets: [
      'Mandoble Volcánico (Fuego)',
      'Armadura Legendaria Dorada',
      'Alas Majestuosas & Aura Ígnea',
      'Pedestal Dorado',
    ],
    art: '/art/evolutions/dragon-stage-5.jpg',
  },
];

export const EXPLORER_EVOLUTION_STAGES: EvolutionStage[] = [
  {
    stage: 1,
    name: 'Aprendiz',
    levelRange: 'Nv. 1 - 2',
    minLevel: 1,
    maxLevel: 2,
    nextUpgradeBadge: '+ Diadema & Mascota',
    pedestalName: 'Pedestal de Tronco',
    bullets: ['Túnica de Práctica', 'Arco de Madera Simple', 'Sin capa / Sin accesorios'],
    art: '/art/evolutions/explorer-stage-1.jpg',
  },
  {
    stage: 2,
    name: 'Explorador',
    levelRange: 'Nv. 3 - 5',
    minLevel: 3,
    maxLevel: 5,
    nextUpgradeBadge: '+ Capa & Arco de Hoja',
    pedestalName: 'Pedestal de Bronce',
    bullets: [
      'Arco de Viaje',
      'Diadema de Hojas',
      'Mascota Acompañante (Búho)',
      'Pedestal de Bronce',
    ],
    art: '/art/evolutions/explorer-stage-2.jpg',
  },
  {
    stage: 3,
    name: 'Experto',
    levelRange: 'Nv. 6 - 9',
    minLevel: 6,
    maxLevel: 9,
    nextUpgradeBadge: '+ Aura & Corona',
    pedestalName: 'Pedestal de Piedra',
    bullets: [
      'Arco de Hoja y Acero',
      'Capa del Bosque',
      'Compañero del Bosque',
      'Pedestal de Piedra',
    ],
    art: '/art/evolutions/explorer-stage-3.jpg',
  },
  {
    stage: 4,
    name: 'Maestro',
    levelRange: 'Nv. 10 - 14',
    minLevel: 10,
    maxLevel: 14,
    nextUpgradeBadge: '+ Alas de Naturaleza',
    pedestalName: 'Pedestal Rúnico',
    bullets: [
      'Arco Floreciente Encantado',
      'Corona de la Naturaleza',
      'Compañero Espiritual',
      'Pedestal Rúnico',
    ],
    art: '/art/evolutions/explorer-stage-4.jpg',
  },
  {
    stage: 5,
    name: 'Leyenda',
    levelRange: 'Nv. 15 - 20',
    minLevel: 15,
    maxLevel: 20,
    pedestalName: 'Pedestal Dorado',
    bullets: [
      'Arco Celestial del Gran Bosque',
      'Armadura de la Guardiana',
      'Alas de Naturaleza & Aura Esmeralda',
      'Pedestal Dorado',
    ],
    art: '/art/evolutions/explorer-stage-5.jpg',
  },
];

export const WIZARD_EVOLUTION_STAGES: EvolutionStage[] = [
  {
    stage: 1,
    name: 'Aprendiz',
    levelRange: 'Nv. 1 - 2',
    minLevel: 1,
    maxLevel: 2,
    nextUpgradeBadge: '+ Capa & Mini Mascota',
    pedestalName: 'Pedestal de Tronco',
    bullets: ['Túnica de Práctica', 'Vara Estelar de Madera', 'Sombrero Simple / Sin capa'],
    art: '/art/evolutions/wizard-stage-1.jpg',
  },
  {
    stage: 2,
    name: 'Exploradora',
    levelRange: 'Nv. 3 - 5',
    minLevel: 3,
    maxLevel: 5,
    nextUpgradeBadge: '+ Linterna & Bastón Luna',
    pedestalName: 'Pedestal de Bronce',
    bullets: [
      'Vara de Cristal Astral',
      'Capa de Viaje',
      'Mascota Astral (Espíritu Estelar)',
      'Pedestal de Bronce',
    ],
    art: '/art/evolutions/wizard-stage-2.jpg',
  },
  {
    stage: 3,
    name: 'Experto',
    levelRange: 'Nv. 6 - 9',
    minLevel: 6,
    maxLevel: 9,
    nextUpgradeBadge: '+ Aura & Cetro Cósmico',
    pedestalName: 'Pedestal de Piedra',
    bullets: [
      'Bastón de Luna Creciente',
      'Capa Estelar',
      'Compañero Celestial',
      'Pedestal de Piedra',
    ],
    art: '/art/evolutions/wizard-stage-3.jpg',
  },
  {
    stage: 4,
    name: 'Maestro',
    levelRange: 'Nv. 10 - 14',
    minLevel: 10,
    maxLevel: 14,
    nextUpgradeBadge: '+ Alas Celestiales',
    pedestalName: 'Pedestal Rúnico',
    bullets: [
      'Cetro del Cosmos (Estelar)',
      'Capa de Constelaciones',
      'Familiar Cósmico',
      'Pedestal Rúnico',
    ],
    art: '/art/evolutions/wizard-stage-4.jpg',
  },
  {
    stage: 5,
    name: 'Leyenda',
    levelRange: 'Nv. 15 - 20',
    minLevel: 15,
    maxLevel: 20,
    pedestalName: 'Pedestal Dorado',
    bullets: [
      'Báculo del Firmamento',
      'Túnica de la Archimaga',
      'Alas Celestiales & Aura de Constelación',
      'Pedestal Dorado',
    ],
    art: '/art/evolutions/wizard-stage-5.jpg',
  },
];

export const HERO_EVOLUTION_STAGES: EvolutionStage[] = [
  {
    stage: 1,
    name: 'Aprendiz',
    levelRange: 'Nv. 1 - 2',
    minLevel: 1,
    maxLevel: 2,
    nextUpgradeBadge: '+ Banda & Mascota',
    pedestalName: 'Pedestal de Tronco',
    bullets: ['Túnica de Práctica', 'Botas Ligeras', 'Sin capa / Sin armadura'],
    art: '/art/evolutions/hero-stage-1.jpg',
  },
  {
    stage: 2,
    name: 'Explorador',
    levelRange: 'Nv. 3 - 5',
    minLevel: 3,
    maxLevel: 5,
    nextUpgradeBadge: '+ Bufanda & Dual Hojas',
    pedestalName: 'Pedestal de Bronce',
    bullets: [
      'Hoja de Bronce',
      'Banda del Explorador',
      'Mascota Veloz (Hurón)',
      'Pedestal de Bronce',
    ],
    art: '/art/evolutions/hero-stage-2.jpg',
  },
  {
    stage: 3,
    name: 'Experto',
    levelRange: 'Nv. 6 - 9',
    minLevel: 6,
    maxLevel: 9,
    nextUpgradeBadge: '+ Rayo & Armadura',
    pedestalName: 'Pedestal de Piedra',
    bullets: [
      'Hojas de Viento',
      'Bufanda del Corredor',
      'Compañero Ágil',
      'Pedestal de Piedra',
    ],
    art: '/art/evolutions/hero-stage-3.jpg',
  },
  {
    stage: 4,
    name: 'Maestro',
    levelRange: 'Nv. 10 - 14',
    minLevel: 10,
    maxLevel: 14,
    nextUpgradeBadge: '+ Alas Legendarias',
    pedestalName: 'Pedestal Rúnico',
    bullets: [
      'Garras de Tormenta (Rayo)',
      'Bufanda de Energía',
      'Espíritu Guardián Veloz',
      'Pedestal Rúnico',
    ],
    art: '/art/evolutions/hero-stage-4.jpg',
  },
  {
    stage: 5,
    name: 'Leyenda',
    levelRange: 'Nv. 15 - 20',
    minLevel: 15,
    maxLevel: 20,
    pedestalName: 'Pedestal Dorado',
    bullets: [
      'Katanas del Rayo Celestial',
      'Armadura del Campeón',
      'Alas de Tormenta & Aura Eléctrica',
      'Pedestal Dorado',
    ],
    art: '/art/evolutions/hero-stage-5.jpg',
  },
];

export const KNIGHT_EVOLUTION_STAGES: EvolutionStage[] = [
  {
    stage: 1,
    name: 'Aprendiz',
    levelRange: 'Nv. 1 - 2',
    minLevel: 1,
    maxLevel: 2,
    nextUpgradeBadge: '+ Gafas & Mini Robot',
    pedestalName: 'Pedestal de Tronco',
    bullets: ['Túnica de Trabajo', 'Llave de Madera', 'Sin inventos / Sin capa'],
    art: '/art/evolutions/knight-stage-1.jpg',
  },
  {
    stage: 2,
    name: 'Explorador',
    levelRange: 'Nv. 3 - 5',
    minLevel: 3,
    maxLevel: 5,
    nextUpgradeBadge: '+ Capa & Dron',
    pedestalName: 'Pedestal de Bronce',
    bullets: [
      'Vara de Cristal',
      'Cinturón de Herramientas',
      'Mini Robot de Engranajes',
      'Pedestal de Bronce',
    ],
    art: '/art/evolutions/knight-stage-2.jpg',
  },
  {
    stage: 3,
    name: 'Experto',
    levelRange: 'Nv. 6 - 9',
    minLevel: 6,
    maxLevel: 9,
    nextUpgradeBadge: '+ Jetpack & Cristales',
    pedestalName: 'Pedestal de Piedra',
    bullets: [
      'Bastón Mecánico',
      'Capa de Aventurero',
      'Dron de Engranajes',
      'Pedestal de Piedra',
    ],
    art: '/art/evolutions/knight-stage-3.jpg',
  },
  {
    stage: 4,
    name: 'Maestro',
    levelRange: 'Nv. 10 - 14',
    minLevel: 10,
    maxLevel: 14,
    nextUpgradeBadge: '+ Alas Legendarias',
    pedestalName: 'Pedestal Rúnico',
    bullets: [
      'Cetro Tecnomágico',
      'Mochila Propulsora (Jetpack)',
      'Dron Robótico Avanzado',
      'Pedestal Rúnico',
    ],
    art: '/art/evolutions/knight-stage-4.jpg',
  },
  {
    stage: 5,
    name: 'Leyenda',
    levelRange: 'Nv. 15 - 20',
    minLevel: 15,
    maxLevel: 20,
    pedestalName: 'Pedestal Dorado',
    bullets: [
      'Báculo Forja Cósmica',
      'Alas Mecánicas & Propulsión',
      'Gran Dron de Combate',
      'Pedestal Dorado',
    ],
    art: '/art/evolutions/knight-stage-5.jpg',
  },
];

export const EVOLUTION_STAGES: EvolutionStage[] = DRAGON_EVOLUTION_STAGES;

export const EVOLUTION_STAGES_BY_ARCHETYPE: Partial<Record<HeroArchetype, EvolutionStage[]>> = {
  monster: DRAGON_EVOLUTION_STAGES,
  hero: HERO_EVOLUTION_STAGES,
  knight: KNIGHT_EVOLUTION_STAGES,
  explorer: EXPLORER_EVOLUTION_STAGES,
  wizard: WIZARD_EVOLUTION_STAGES,
};

export function hasCustomEvolutionArt(archetype: HeroArchetype): boolean {
  return Boolean(EVOLUTION_STAGES_BY_ARCHETYPE[archetype]);
}

export function getEvolutionStagesForArchetype(archetype: HeroArchetype): EvolutionStage[] {
  return EVOLUTION_STAGES_BY_ARCHETYPE[archetype] || DRAGON_EVOLUTION_STAGES;
}

export function getEvolutionStageForLevel(
  level: number,
  archetype: HeroArchetype = 'monster'
): EvolutionStage {
  const stages = getEvolutionStagesForArchetype(archetype);
  if (level >= 15) return stages[4];
  if (level >= 10) return stages[3];
  if (level >= 6) return stages[2];
  if (level >= 3) return stages[1];
  return stages[0];
}

// Respeta siempre el archetype elegido por el usuario en Editar Rasgos;
// solo usa el nombre como fallback si falta o es un arquetipo no reconocido.
export function resolveHeroVisualArchetype(
  hero: Pick<ChildHero, 'name' | 'archetype'> & { avatar?: Pick<HeroAvatarConfig, 'archetype'> }
): HeroArchetype {
  if (hero.archetype && HERO_ARCHETYPE_ART[hero.archetype]) {
    return hero.archetype;
  }
  if (hero.avatar?.archetype && HERO_ARCHETYPE_ART[hero.avatar.archetype]) {
    return hero.avatar.archetype;
  }
  const lower = (hero.name || '').toLowerCase();
  if (lower.includes('george') || lower.includes('jorge')) return 'monster';
  if (lower.includes('cr7')) return 'hero';
  if (lower.includes('steven') || lower.includes('doc')) return 'knight';
  if (lower.includes('sofia') || lower.includes('sofía')) return 'explorer';
  if (lower.includes('luna')) return 'wizard';
  return 'monster';
}

export function getHeroArtInfo(hero: Pick<ChildHero, 'name' | 'archetype'>): HeroArchetypeArtInfo {
  const visualArch = resolveHeroVisualArchetype(hero);
  return HERO_ARCHETYPE_ART[visualArch];
}

export interface HeroHairVariantInfo {
  id: HeroHairStyle;
  label: string;
  subtitle: string;
  art: string;
  thumb: string;
  headOverlay?: string;
}

export const HAIR_SECTION_TITLE_BY_ARCHETYPE: Record<HeroArchetype, string> = {
  monster: 'Peinado / Cuernos Básicos:',
  hero: 'Peinados y Cintas Básicos:',
  knight: 'Peinados y Gafas Básicos:',
  explorer: 'Peinados y Adornos Básicos:',
  wizard: 'Peinados y Adornos Básicos:',
};

export const HAIR_VARIANTS_BY_ARCHETYPE: Partial<Record<HeroArchetype, HeroHairVariantInfo[]>> = {
  monster: [
    {
      id: 'small',
      label: 'Cuernos Pequeños',
      subtitle: 'Clásico • Cuernos de Dragón',
      art: '/art/variants/dragon-hair-small.png',
      thumb: '/art/variants/dragon-thumb-small.jpg',
      headOverlay: '/art/variants/head-dragon-small.png',
    },
    {
      id: 'curved',
      label: 'Cuernos Curvos',
      subtitle: 'Estilo Carnero / Espiral',
      art: '/art/variants/dragon-hair-curved.png',
      thumb: '/art/variants/dragon-thumb-curved.jpg',
      headOverlay: '/art/variants/head-dragon-curved.png',
    },
    {
      id: 'tuft',
      label: 'Mechón Aventurero',
      subtitle: 'Pelo Alborotado + Cuernos',
      art: '/art/variants/dragon-hair-tuft.png',
      thumb: '/art/variants/dragon-thumb-tuft.jpg',
      headOverlay: '/art/variants/head-dragon-tuft.png',
    },
    {
      id: 'crest',
      label: 'Cresta de Dragón',
      subtitle: 'Cresta de Espinas Escamosas',
      art: '/art/variants/dragon-hair-crest.png',
      thumb: '/art/variants/dragon-thumb-crest.jpg',
      headOverlay: '/art/variants/head-dragon-crest.png',
    },
    {
      id: 'antlers',
      label: 'Cuernos Dobles',
      subtitle: 'Cuernos Bifurcados / Mágicos',
      art: '/art/variants/dragon-hair-antlers.png',
      thumb: '/art/variants/dragon-thumb-antlers.jpg',
      headOverlay: '/art/variants/head-dragon-antlers.png',
    },
  ],
  hero: [
    {
      id: 'small',
      label: 'Cinta Clásica',
      subtitle: 'Banda Roja • Atlético',
      art: '/art/variants/ninja-hair-small.png',
      thumb: '/art/variants/ninja-thumb-small.jpg',
      headOverlay: '/art/variants/head-ninja-small.png',
    },
    {
      id: 'curved',
      label: 'Bandana Ninja',
      subtitle: 'Estilo Shinobi con Emblema',
      art: '/art/variants/ninja-hair-curved.png',
      thumb: '/art/variants/ninja-thumb-curved.jpg',
      headOverlay: '/art/variants/head-ninja-curved.png',
    },
    {
      id: 'tuft',
      label: 'Mechones Cruzados',
      subtitle: 'Cabello Despeinado Aventurero',
      art: '/art/variants/ninja-hair-tuft.png',
      thumb: '/art/variants/ninja-thumb-tuft.jpg',
      headOverlay: '/art/variants/head-ninja-tuft.png',
    },
    {
      id: 'crest',
      label: 'Cinta de Campeón',
      subtitle: 'Banda Trenzada con Emblema',
      art: '/art/variants/ninja-hair-crest.png',
      thumb: '/art/variants/ninja-thumb-crest.jpg',
      headOverlay: '/art/variants/head-ninja-crest.png',
    },
    {
      id: 'antlers',
      label: 'Moño de Combate',
      subtitle: 'Coleta Alta • Estilo Guerrero',
      art: '/art/variants/ninja-hair-antlers.png',
      thumb: '/art/variants/ninja-thumb-antlers.jpg',
      headOverlay: '/art/variants/head-ninja-antlers.png',
    },
  ],
  knight: [
    {
      id: 'small',
      label: 'Gafas en la Frente',
      subtitle: 'Clásico • Cabello Revuelto',
      art: '/art/variants/inventor-hair-small.png',
      thumb: '/art/variants/inventor-thumb-small.jpg',
      headOverlay: '/art/variants/head-inventor-small.png',
    },
    {
      id: 'curved',
      label: 'Gafas de Piloto',
      subtitle: 'Lentes sobre los Ojos',
      art: '/art/variants/inventor-hair-curved.png',
      thumb: '/art/variants/inventor-thumb-curved.jpg',
      headOverlay: '/art/variants/head-inventor-curved.png',
    },
    {
      id: 'tuft',
      label: 'Boina de Taller',
      subtitle: 'Gorra de Inventor con Lupa',
      art: '/art/variants/inventor-hair-tuft.png',
      thumb: '/art/variants/inventor-thumb-tuft.jpg',
      headOverlay: '/art/variants/head-inventor-tuft.png',
    },
    {
      id: 'crest',
      label: 'Científico Despeinado',
      subtitle: 'Cabello Loco • Lupa de Relojero',
      art: '/art/variants/inventor-hair-crest.png',
      thumb: '/art/variants/inventor-thumb-crest.jpg',
      headOverlay: '/art/variants/head-inventor-crest.png',
    },
    {
      id: 'antlers',
      label: 'Gorro de Aviador',
      subtitle: 'Gorro de Cuero con Orejeras',
      art: '/art/variants/inventor-hair-antlers.png',
      thumb: '/art/variants/inventor-thumb-antlers.jpg',
      headOverlay: '/art/variants/head-inventor-antlers.png',
    },
  ],
  explorer: [
    {
      id: 'small',
      label: 'Trenzas de Viaje',
      subtitle: 'Trenzas Clásicas con Hoja',
      art: '/art/variants/explorer-hair-small.png',
      thumb: '/art/variants/explorer-thumb-small.jpg',
      headOverlay: '/art/variants/head-explorer-small.png',
    },
    {
      id: 'curved',
      label: 'Diadema de Hojas',
      subtitle: 'Corona Natural de Bosque',
      art: '/art/variants/explorer-hair-curved.png',
      thumb: '/art/variants/explorer-thumb-curved.jpg',
      headOverlay: '/art/variants/head-explorer-curved.png',
    },
    {
      id: 'tuft',
      label: 'Coleta Aventurera',
      subtitle: 'Cola de Caballo Práctica',
      art: '/art/variants/explorer-hair-tuft.png',
      thumb: '/art/variants/explorer-thumb-tuft.jpg',
      headOverlay: '/art/variants/head-explorer-tuft.png',
    },
    {
      id: 'crest',
      label: 'Dos Moños Naturales',
      subtitle: 'Chonguitos con Flores',
      art: '/art/variants/explorer-hair-crest.png',
      thumb: '/art/variants/explorer-thumb-crest.jpg',
      headOverlay: '/art/variants/head-explorer-crest.png',
    },
    {
      id: 'antlers',
      label: 'Gorro de Exploradora',
      subtitle: 'Gorro de Viaje con Pluma',
      art: '/art/variants/explorer-hair-antlers.png',
      thumb: '/art/variants/explorer-thumb-antlers.jpg',
      headOverlay: '/art/variants/head-explorer-antlers.png',
    },
  ],
  wizard: [
    {
      id: 'small',
      label: 'Sombrero Clásico',
      subtitle: 'Sombrero de Maga con Estrella',
      art: '/art/variants/wizard-hair-small.png',
      thumb: '/art/variants/wizard-thumb-small.jpg',
      headOverlay: '/art/variants/head-wizard-small.png',
    },
    {
      id: 'curved',
      label: 'Diadema Lunar',
      subtitle: 'Pelo Suelto con Corona de Luna',
      art: '/art/variants/wizard-hair-curved.png',
      thumb: '/art/variants/wizard-thumb-curved.jpg',
      headOverlay: '/art/variants/head-wizard-curved.png',
    },
    {
      id: 'tuft',
      label: 'Coletas Estelares',
      subtitle: 'Dos Coletas con Broches de Estrella',
      art: '/art/variants/wizard-hair-tuft.png',
      thumb: '/art/variants/wizard-thumb-tuft.jpg',
      headOverlay: '/art/variants/head-wizard-tuft.png',
    },
    {
      id: 'crest',
      label: 'Trenza Lateral',
      subtitle: 'Trenza de Hechicera con Estrellas',
      art: '/art/variants/wizard-hair-crest.png',
      thumb: '/art/variants/wizard-thumb-crest.jpg',
      headOverlay: '/art/variants/head-wizard-crest.png',
    },
    {
      id: 'antlers',
      label: 'Gorro de Astrónoma',
      subtitle: 'Boina Caída de Constelaciones',
      art: '/art/variants/wizard-hair-antlers.png',
      thumb: '/art/variants/wizard-thumb-antlers.jpg',
      headOverlay: '/art/variants/head-wizard-antlers.png',
    },
  ],
};

export const FALLBACK_HAIR_VARIANTS: { id: HeroHairStyle; label: string; subtitle: string }[] = [
  { id: 'small', label: 'Clásico', subtitle: 'Estilo clásico' },
  { id: 'curved', label: 'Ondulado', subtitle: 'Estilo ondulado' },
  { id: 'tuft', label: 'Mechón Rebelde', subtitle: 'Estilo despeinado' },
  { id: 'crest', label: 'Cresta Heroica', subtitle: 'Estilo audaz' },
  { id: 'antlers', label: 'Estilo Místico', subtitle: 'Estilo especial' },
];

export interface HeroGearVariant {
  id: string;
  label: string;
  subtitle: string;
  art: string;
  bodyArt?: string;
  phaseLabel: string;
  requiredLevel: number;
  requiredXpAtLevel?: number;
  statBonus: string;
  rarity: 'common' | 'rare' | 'epic';
}

export const GEAR_VARIANTS_BY_ARCHETYPE: Partial<Record<HeroArchetype, HeroGearVariant[]>> = {
  monster: [
    {
      id: 'dragon-gear-tunic',
      label: 'Túnica Básica',
      subtitle: 'Túnica verde y cuerda rústica',
      art: '/art/gear/dragon-gear-tunic.png',
      bodyArt: '/art/gear/body-dragon-tunic.png',
      phaseLabel: 'Fase Aprendiz',
      requiredLevel: 1,
      requiredXpAtLevel: 0,
      statBonus: '+5 Defensa',
      rarity: 'common',
    },
    {
      id: 'dragon-gear-bandolier',
      label: 'Bandolera de Viaje',
      subtitle: 'Tirante con cantimplora de madera',
      art: '/art/gear/dragon-gear-bandolier.png',
      bodyArt: '/art/gear/body-dragon-bandolier.png',
      phaseLabel: 'Fase Aprendiz',
      requiredLevel: 1,
      requiredXpAtLevel: 150,
      statBonus: '+8 Energía',
      rarity: 'common',
    },
    {
      id: 'dragon-gear-vest',
      label: 'Chaleco y Pañuelo',
      subtitle: 'Chaleco de tela y pañuelo rojo',
      art: '/art/gear/dragon-gear-vest.png',
      bodyArt: '/art/gear/body-dragon-vest.png',
      phaseLabel: 'Fase Aprendiz',
      requiredLevel: 2,
      requiredXpAtLevel: 0,
      statBonus: '+12 Coraje',
      rarity: 'rare',
    },
    {
      id: 'dragon-gear-pack',
      label: 'Mochila Ligera',
      subtitle: 'Pequeño morral de tela de viaje',
      art: '/art/gear/dragon-gear-pack.png',
      bodyArt: '/art/gear/body-dragon-pack.png',
      phaseLabel: 'Fase Aprendiz',
      requiredLevel: 2,
      requiredXpAtLevel: 350,
      statBonus: '+15 Orden',
      rarity: 'rare',
    },
    {
      id: 'dragon-gear-belt',
      label: 'Cinturón de Aprendiz',
      subtitle: 'Cinturón con saquito y mapa',
      art: '/art/gear/dragon-gear-belt.png',
      bodyArt: '/art/gear/body-dragon-belt.png',
      phaseLabel: 'Fase Aprendiz',
      requiredLevel: 3,
      requiredXpAtLevel: 0,
      statBonus: '+20 Aventura',
      rarity: 'epic',
    },
  ],
  hero: [
    {
      id: 'ninja-gear-wraps',
      label: 'Vendaje de Entrenamiento',
      subtitle: 'Túnica de práctica y vendas de agilidad',
      art: '/art/gear/ninja-gear-wraps.png',
      bodyArt: '/art/gear/body-ninja-wraps.png',
      phaseLabel: 'Fase Aprendiz',
      requiredLevel: 1,
      requiredXpAtLevel: 0,
      statBonus: '+5 Agilidad',
      rarity: 'common',
    },
    {
      id: 'ninja-gear-bandolier',
      label: 'Bandolera de Cancha',
      subtitle: 'Banda con balón de práctica y cantimplora',
      art: '/art/gear/ninja-gear-bandolier.png',
      bodyArt: '/art/gear/body-ninja-bandolier.png',
      phaseLabel: 'Fase Aprendiz',
      requiredLevel: 1,
      requiredXpAtLevel: 150,
      statBonus: '+8 Velocidad',
      rarity: 'common',
    },
    {
      id: 'ninja-gear-vest',
      label: 'Chaleco y Cinta',
      subtitle: 'Chaleco de combate ligero y pañuelo',
      art: '/art/gear/ninja-gear-vest.png',
      bodyArt: '/art/gear/body-ninja-vest.png',
      phaseLabel: 'Fase Aprendiz',
      requiredLevel: 2,
      requiredXpAtLevel: 0,
      statBonus: '+12 Reflejos',
      rarity: 'rare',
    },
    {
      id: 'ninja-gear-quiver',
      label: 'Carcaj Ninja',
      subtitle: 'Morral de espalda con herramientas de madera',
      art: '/art/gear/ninja-gear-quiver.png',
      bodyArt: '/art/gear/body-ninja-quiver.png',
      phaseLabel: 'Fase Aprendiz',
      requiredLevel: 2,
      requiredXpAtLevel: 350,
      statBonus: '+15 Destreza',
      rarity: 'rare',
    },
    {
      id: 'ninja-gear-belt',
      label: 'Cinturón de Agilidad',
      subtitle: 'Faja táctica con saquitos y pergamino',
      art: '/art/gear/ninja-gear-belt.png',
      bodyArt: '/art/gear/body-ninja-belt.png',
      phaseLabel: 'Fase Aprendiz',
      requiredLevel: 3,
      requiredXpAtLevel: 0,
      statBonus: '+20 Precisión',
      rarity: 'epic',
    },
  ],
  knight: [
    {
      id: 'inventor-gear-apron',
      label: 'Delantal de Taller',
      subtitle: 'Delantal de lona con bolsillo y herramientas',
      art: '/art/gear/inventor-gear-apron.png',
      bodyArt: '/art/gear/body-inventor-apron.png',
      phaseLabel: 'Fase Aprendiz',
      requiredLevel: 1,
      requiredXpAtLevel: 0,
      statBonus: '+5 Ingenio',
      rarity: 'common',
    },
    {
      id: 'inventor-gear-bandolier',
      label: 'Bandolera de Inventor',
      subtitle: 'Tirante cruzado con herramientas y cantimplora',
      art: '/art/gear/inventor-gear-bandolier.png',
      bodyArt: '/art/gear/body-inventor-bandolier.png',
      phaseLabel: 'Fase Aprendiz',
      requiredLevel: 1,
      requiredXpAtLevel: 150,
      statBonus: '+8 Inventiva',
      rarity: 'common',
    },
    {
      id: 'inventor-gear-vest',
      label: 'Chaleco de Bolsillos',
      subtitle: 'Chaleco de taller con múltiples compartimentos',
      art: '/art/gear/inventor-gear-vest.png',
      bodyArt: '/art/gear/body-inventor-vest.png',
      phaseLabel: 'Fase Aprendiz',
      requiredLevel: 2,
      requiredXpAtLevel: 0,
      statBonus: '+12 Técnica',
      rarity: 'rare',
    },
    {
      id: 'inventor-gear-pack',
      label: 'Mochila de Inventos',
      subtitle: 'Morral ligero con planos y piezas de repuesto',
      art: '/art/gear/inventor-gear-pack.png',
      bodyArt: '/art/gear/body-inventor-pack.png',
      phaseLabel: 'Fase Aprendiz',
      requiredLevel: 2,
      requiredXpAtLevel: 350,
      statBonus: '+15 Lógica',
      rarity: 'rare',
    },
    {
      id: 'inventor-gear-belt',
      label: 'Cinturón Portaherramientas',
      subtitle: 'Cinturón de mecánico con bolsitas y herramientas',
      art: '/art/gear/inventor-gear-belt.png',
      bodyArt: '/art/gear/body-inventor-belt.png',
      phaseLabel: 'Fase Aprendiz',
      requiredLevel: 3,
      requiredXpAtLevel: 0,
      statBonus: '+20 Maestría',
      rarity: 'epic',
    },
  ],
  explorer: [
    {
      id: 'explorer-gear-tunic',
      label: 'Túnica Básica',
      subtitle: 'Túnica verde de hojas y faja de cuerda',
      art: '/art/gear/explorer-gear-tunic.png',
      bodyArt: '/art/gear/body-explorer-tunic.png',
      phaseLabel: 'Fase Aprendiz',
      requiredLevel: 1,
      requiredXpAtLevel: 0,
      statBonus: '+5 Naturaleza',
      rarity: 'common',
    },
    {
      id: 'explorer-gear-quiver',
      label: 'Carcaj de Viaje',
      subtitle: 'Tirante con carcaj de corteza y cantimplora',
      art: '/art/gear/explorer-gear-quiver.png',
      bodyArt: '/art/gear/body-explorer-quiver.png',
      phaseLabel: 'Fase Aprendiz',
      requiredLevel: 1,
      requiredXpAtLevel: 150,
      statBonus: '+8 Puntería',
      rarity: 'common',
    },
    {
      id: 'explorer-gear-hood',
      label: 'Chaleco y Capucha',
      subtitle: 'Chaleco de campo y mini-capucha de hojas',
      art: '/art/gear/explorer-gear-hood.png',
      phaseLabel: 'Fase Aprendiz',
      requiredLevel: 2,
      requiredXpAtLevel: 0,
      statBonus: '+12 Sigilo',
      rarity: 'rare',
    },
    {
      id: 'explorer-gear-pack',
      label: 'Morral de Recolectora',
      subtitle: 'Mochila de tela con flores y frutos del bosque',
      art: '/art/gear/explorer-gear-pack.png',
      bodyArt: '/art/gear/body-explorer-pack.png',
      phaseLabel: 'Fase Aprendiz',
      requiredLevel: 2,
      requiredXpAtLevel: 350,
      statBonus: '+15 Cuidado',
      rarity: 'rare',
    },
    {
      id: 'explorer-gear-belt',
      label: 'Cinturón de Rastreadora',
      subtitle: 'Cinturón de campo con saquitos y mapa',
      art: '/art/gear/explorer-gear-belt.png',
      bodyArt: '/art/gear/body-explorer-belt.png',
      phaseLabel: 'Fase Aprendiz',
      requiredLevel: 3,
      requiredXpAtLevel: 0,
      statBonus: '+20 Exploración',
      rarity: 'epic',
    },
  ],
  wizard: [
    {
      id: 'wizard-gear-tunic',
      label: 'Túnica Básica',
      subtitle: 'Túnica de aprendiz y cinturón de cuerda',
      art: '/art/gear/wizard-gear-tunic.png',
      bodyArt: '/art/gear/body-wizard-tunic.png',
      phaseLabel: 'Fase Aprendiz',
      requiredLevel: 1,
      requiredXpAtLevel: 0,
      statBonus: '+5 Magia',
      rarity: 'common',
    },
    {
      id: 'wizard-gear-bandolier',
      label: 'Bandolera de Hechicera',
      subtitle: 'Tirante con saquito y frasco de pócimas',
      art: '/art/gear/wizard-gear-bandolier.png',
      bodyArt: '/art/gear/body-wizard-bandolier.png',
      phaseLabel: 'Fase Aprendiz',
      requiredLevel: 1,
      requiredXpAtLevel: 150,
      statBonus: '+8 Alquimia',
      rarity: 'common',
    },
    {
      id: 'wizard-gear-vest',
      label: 'Chaleco de Astrónoma',
      subtitle: 'Chaleco de viaje con pequeño catalejo',
      art: '/art/gear/wizard-gear-vest.png',
      bodyArt: '/art/gear/body-wizard-vest.png',
      phaseLabel: 'Fase Aprendiz',
      requiredLevel: 2,
      requiredXpAtLevel: 0,
      statBonus: '+12 Sabiduría',
      rarity: 'rare',
    },
    {
      id: 'wizard-gear-cape',
      label: 'Capa Corta Estelar',
      subtitle: 'Mini-capa de aprendiz con broche lunar',
      art: '/art/gear/wizard-gear-cape.png',
      bodyArt: '/art/gear/body-wizard-cape.png',
      phaseLabel: 'Fase Aprendiz',
      requiredLevel: 2,
      requiredXpAtLevel: 350,
      statBonus: '+15 Encanto',
      rarity: 'rare',
    },
    {
      id: 'wizard-gear-satchel',
      label: 'Morral de Hechizos',
      subtitle: 'Morral de tela con pergaminos y notas',
      art: '/art/gear/wizard-gear-satchel.png',
      bodyArt: '/art/gear/body-wizard-satchel.png',
      phaseLabel: 'Fase Aprendiz',
      requiredLevel: 3,
      requiredXpAtLevel: 0,
      statBonus: '+20 Estrella',
      rarity: 'epic',
    },
  ],
};

export function getGearVariantsForArchetype(archetype: HeroArchetype): HeroGearVariant[] {
  return GEAR_VARIANTS_BY_ARCHETYPE[archetype] || [];
}

export function isGearVariantUnlocked(
  hero: Pick<ChildHero, 'level' | 'currentXp'>,
  variant: HeroGearVariant
): boolean {
  if (hero.level > variant.requiredLevel) return true;
  if (hero.level < variant.requiredLevel) return false;
  return (hero.currentXp || 0) >= (variant.requiredXpAtLevel || 0);
}

export function getGearVariantLockLabel(variant: HeroGearVariant): string {
  if (variant.requiredXpAtLevel && variant.requiredXpAtLevel > 0) {
    return `Nv. ${variant.requiredLevel} · ${variant.requiredXpAtLevel} XP`;
  }
  return `Nivel ${variant.requiredLevel}`;
}

export function getEquippedGearVariant(
  hero: Pick<ChildHero, 'name' | 'archetype' | 'level' | 'currentXp' | 'avatar'>
): HeroGearVariant | undefined {
  const visualArch = resolveHeroVisualArchetype(hero);
  const list = getGearVariantsForArchetype(visualArch);
  if (list.length === 0) return undefined;

  const savedId = hero.avatar?.equipment?.outfit;
  if (!savedId) return undefined;

  const found = list.find((v) => v.id === savedId);
  if (found && isGearVariantUnlocked(hero, found)) {
    return found;
  }
  return undefined;
}

export const HERO_COLOR_FILTERS: Record<string, string> = {
  rose: 'none',
  emerald: 'hue-rotate(112deg) saturate(0.92)',
  sky: 'hue-rotate(205deg) saturate(0.98)',
  purple: 'hue-rotate(268deg) saturate(0.98)',
  amber: 'hue-rotate(28deg) saturate(1.12)',
  indigo: 'sepia(0.32) saturate(0.95)',
};

export function getHeroColorFilter(colorScheme?: string): string {
  if (!colorScheme) return 'none';
  return HERO_COLOR_FILTERS[colorScheme] || 'none';
}

export function getHairVariantsForArchetype(archetype: HeroArchetype): HeroHairVariantInfo[] | undefined {
  return HAIR_VARIANTS_BY_ARCHETYPE[archetype];
}

export function getHairVariantArt(
  archetype: HeroArchetype,
  hairStyle?: HeroHairStyle
): HeroHairVariantInfo | undefined {
  const list = HAIR_VARIANTS_BY_ARCHETYPE[archetype];
  if (!list || list.length === 0) return undefined;
  return list.find((v) => v.id === hairStyle) || list[0];
}

export function getHeroPortraitIllustration(
  hero: Pick<ChildHero, 'name' | 'archetype' | 'avatar'>
): string {
  const visualArch = resolveHeroVisualArchetype(hero);
  const variant = getHairVariantArt(visualArch, hero.avatar?.hairStyle);
  if (variant && hero.avatar?.hairStyle) {
    return variant.thumb;
  }
  return HERO_ARCHETYPE_ART[visualArch].portraitArt;
}

export interface HeroCompositeLayers {
  baseArt: string;
  headOverlay?: string;
  isTransparentPng: boolean;
}

/**
 * Combina en capas independientes:
 * - Cuerpo del equipo elegido en Armería (`bodyArt`) + Cabeza/Peinado/Cuernos elegidos en Rasgos (`headOverlay`)
 * Así los cambios de Editar Rasgos (peinado, cuernos, color) SIEMPRE se reflejan en Armería junto al equipo elegido.
 */
export function getHeroCompositeLayers(
  hero: Pick<ChildHero, 'name' | 'archetype' | 'level' | 'currentXp' | 'avatar'>
): HeroCompositeLayers {
  const visualArch = resolveHeroVisualArchetype(hero);
  const equippedGear = getEquippedGearVariant(hero);
  const hairVariant = getHairVariantArt(visualArch, hero.avatar?.hairStyle);

  if (equippedGear?.bodyArt && hairVariant?.headOverlay) {
    return {
      baseArt: equippedGear.bodyArt,
      headOverlay: hairVariant.headOverlay,
      isTransparentPng: true,
    };
  }

  const singleArt = getHeroCardIllustration(hero);
  return {
    baseArt: singleArt,
    isTransparentPng: singleArt.endsWith('.png'),
  };
}

export function getHeroCardIllustration(
  hero: Pick<ChildHero, 'name' | 'archetype' | 'level' | 'currentXp' | 'avatar'>
): string {
  const visualArch = resolveHeroVisualArchetype(hero);
  const equippedGear = getEquippedGearVariant(hero);
  if (equippedGear) {
    return equippedGear.art;
  }
  if (hasCustomEvolutionArt(visualArch) && hero.level >= 3) {
    return getEvolutionStageForLevel(hero.level, visualArch).art;
  }
  const variant = getHairVariantArt(visualArch, hero.avatar?.hairStyle);
  if (variant) {
    return variant.art;
  }
  return HERO_ARCHETYPE_ART[visualArch].cardArt;
}

export function getIllustrationForArchetypeAndLevel(
  archetype: HeroArchetype,
  level: number,
  hairStyle?: HeroHairStyle
): string {
  if (hasCustomEvolutionArt(archetype) && level >= 3) {
    return getEvolutionStageForLevel(level, archetype).art;
  }
  const variant = getHairVariantArt(archetype, hairStyle);
  if (variant) {
    return variant.art;
  }
  return (HERO_ARCHETYPE_ART[archetype] || HERO_ARCHETYPE_ART.monster).cardArt;
}
