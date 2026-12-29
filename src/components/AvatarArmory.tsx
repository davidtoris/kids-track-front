import React, { useState } from 'react';
import { ChildHero, EquipmentItem, EquipmentSlot } from '../types';
import {
  EQUIPMENT_CATALOG,
  getEquipmentById,
  getEquipmentLockLabel,
  isEquipmentItemUnlocked,
  resolveHeroEquipment,
} from '../data/equipmentData';
import {
  getEquippedGearVariant,
  getEvolutionStageForLevel,
  getEvolutionStagesForArchetype,
  getGearVariantLockLabel,
  getGearVariantsForArchetype,
  getHeroArtInfo,
  getHeroColorFilter,
  getHeroCompositeLayers,
  hasCustomEvolutionArt,
  HeroGearVariant,
  isGearVariantUnlocked,
  resolveHeroVisualArchetype,
} from '../data/heroEvolutionData';
import { sounds } from '../utils/sound';
import { triggerConfetti } from '../utils/confetti';
import {
  Lock,
  Check,
  Settings,
  Star,
  Sparkles,
  ArrowLeft,
  ChevronRight,
} from 'lucide-react';

interface AvatarArmoryProps {
  hero: ChildHero;
  heroes: ChildHero[];
  onSelectHero: (heroId: string) => void;
  onCreateHero?: () => void;
  onUpdateEquipment: (slot: EquipmentSlot, itemId: string) => void;
  onOpenCustomizer: (targetHero?: ChildHero) => void;
}

type ArmoryTab = 'outfit' | 'trinket';

const RARITY_LABELS: Record<
  EquipmentItem['rarity'],
  { text: string; badgeClass: string }
> = {
  common: {
    text: 'COMÚN',
    badgeClass: 'bg-[#3E773B] text-[#FFFBF2] border-[#264A23]',
  },
  rare: {
    text: 'RARO',
    badgeClass: 'bg-[#34699A] text-[#FFFBF2] border-[#1F4263]',
  },
  epic: {
    text: 'ÉPICO',
    badgeClass: 'bg-[#7351A1] text-[#FFFBF2] border-[#452D66]',
  },
  legendary: {
    text: 'LEGENDARIO',
    badgeClass: 'bg-[#CE852B] text-[#FFFBF2] border-[#824E11]',
  },
};

const INSIGNIA_ITEMS = EQUIPMENT_CATALOG.filter((item) => item.slot === 'trinket');

export const AvatarArmory: React.FC<AvatarArmoryProps> = ({
  hero,
  onUpdateEquipment,
  onOpenCustomizer,
}) => {
  const [armoryView, setArmoryView] = useState<'armory' | 'evolution'>('armory');
  const [selectedTab, setSelectedTab] = useState<ArmoryTab>('outfit');

  const resolvedEquipment = resolveHeroEquipment(hero.avatar, hero.level);
  const activeArtInfo = getHeroArtInfo(hero);
  const activeVisualArchetype = resolveHeroVisualArchetype(hero);
  const activeEvolutionStages = getEvolutionStagesForArchetype(activeVisualArchetype);
  const activeHasEvolutionArt = hasCustomEvolutionArt(activeVisualArchetype);
  const activeStage = getEvolutionStageForLevel(hero.level, activeVisualArchetype);
  const heroLayers = getHeroCompositeLayers(hero);
  const activeColorFilter = getHeroColorFilter(hero.avatar?.colorScheme);
  const activeTrinket = getEquipmentById(resolvedEquipment.trinket);

  const gearVariants = getGearVariantsForArchetype(activeVisualArchetype);
  const hasGearVariants = gearVariants.length > 0;
  const equippedGearVariant = getEquippedGearVariant(hero);
  const activeOutfitId = equippedGearVariant?.id || gearVariants[0]?.id;

  const effectiveTab: ArmoryTab =
    selectedTab === 'outfit' && !hasGearVariants ? 'trinket' : selectedTab;

  const handleEquipTrinket = (item: EquipmentItem) => {
    if (!isEquipmentItemUnlocked(hero, item)) return;
    sounds.playCoin();
    if (item.rarity === 'legendary' || item.rarity === 'epic') {
      sounds.playQuestComplete();
      triggerConfetti({ count: 40, type: 'gold' });
    }
    onUpdateEquipment(item.slot, item.id);
  };

  const handleEquipGearVariant = (variant: HeroGearVariant) => {
    if (!isGearVariantUnlocked(hero, variant)) return;
    sounds.playCoin();
    if (variant.rarity === 'epic') {
      sounds.playQuestComplete();
      triggerConfetti({ count: 35, type: 'gold' });
    }
    onUpdateEquipment('outfit', variant.id);
  };

  const showPedestalOverlay = Boolean(
    activeTrinket?.pedestalOverlayArt && (hero.level < 3 || Boolean(equippedGearVariant))
  );

  return (
    <div className="wood-frame rounded-3xl p-2 sm:p-3 shadow-2xl">
      <div
        className="rounded-2xl border-2 border-[#B89768] relative overflow-hidden"
        style={{
          backgroundColor: '#FDF8EC',
          backgroundImage: "url('/art/parchment-bg.jpg')",
          backgroundSize: 'cover',
        }}
      >
        <div className="pointer-events-none absolute inset-2.5 rounded-xl border border-[#B89B6E]/45 z-0" />

        {armoryView === 'armory' ? (
          /* ================================================================ */
          /* ARMERÍA LIMPIA: SOLO EQUIPO E INSIGNIA                           */
          /* ================================================================ */
          <div className="relative z-10">
            {/* Compact Armory Header */}
            <div className="px-4 sm:px-6 pt-4 pb-3 border-b border-[#D8C39E] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-xl sm:text-2xl font-black text-[#362216] tracking-tight">
                  Armería de {hero.name}
                </h2>
                <p className="text-xs sm:text-sm text-[#644836]">
                  Equipa a tu héroe y personaliza su insignia de base conforme ganas XP y subes de nivel.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    sounds.playCoin();
                    setArmoryView('evolution');
                  }}
                  className="px-3.5 py-2 rounded-xl btn-rpg-forest text-xs font-black inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Fases de Evolución</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    sounds.playCoin();
                    onOpenCustomizer(hero);
                  }}
                  className="px-3.5 py-2 rounded-xl btn-rpg-amber text-xs font-black inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Settings className="w-3.5 h-3.5" />
                  <span>Editar Rasgos</span>
                </button>
              </div>
            </div>

            {/* 2-Column Armory Studio */}
            <div className="p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              {/* LEFT: FIXED ACTIVE HERO PREVIEW + PEDESTAL INSIGNIA */}
              <div className="lg:col-span-4">
                <div className="rounded-2xl border-[3px] border-[#8C5A2B] bg-gradient-to-b from-[#F5E4BE] via-[#FBF1D7] to-[#E6D1A1] p-4 flex flex-col items-center text-center relative overflow-hidden shadow-[0_4px_0_#6B411E]">
                  {/* Sunburst inside same stacking context so mix-blend-multiply melts cleanly */}
                  <div
                    className="absolute inset-0 opacity-40 pointer-events-none"
                    style={{
                      backgroundImage:
                        'repeating-conic-gradient(from 0deg at 50% 42%, rgba(255,252,242,0.75) 0deg 14deg, transparent 14deg 28deg)',
                    }}
                  />

                  <span className="relative px-3 py-0.5 rounded-full bg-[#5C341A] border border-[#D4A56A] text-[#F8DDA4] text-[10.5px] font-black inline-flex items-center gap-1">
                    <Star className="w-3 h-3 fill-[#FDE047] text-[#FDE047]" />
                    Nivel {hero.level} • {activeStage.name}
                  </span>

                  {/* Capas combinadas: Cuerpo de Equipo + Cabeza/Peinado de Rasgos + Insignia de Pedestal */}
                  <div className="relative mt-2 w-full flex items-end justify-center min-h-[225px]">
                    <div className="relative w-[158px] h-[225px]">
                      <img
                        src={heroLayers.baseArt}
                        alt={hero.name}
                        className={`w-full h-full object-contain object-bottom transition-all duration-300 ${
                          heroLayers.isTransparentPng ? '' : 'mix-blend-multiply'
                        }`}
                        style={
                          activeColorFilter !== 'none' ? { filter: activeColorFilter } : undefined
                        }
                      />
                      {heroLayers.headOverlay && (
                        <img
                          src={heroLayers.headOverlay}
                          alt={`${hero.name} rasgos`}
                          className="absolute inset-0 w-full h-full object-contain object-bottom pointer-events-none transition-all duration-300"
                          style={
                            activeColorFilter !== 'none' ? { filter: activeColorFilter } : undefined
                          }
                        />
                      )}
                      {showPedestalOverlay && activeTrinket?.pedestalOverlayArt && (
                        <img
                          src={activeTrinket.pedestalOverlayArt}
                          alt={activeTrinket.name}
                          className="absolute inset-x-0 bottom-0 w-full h-[24.4%] object-contain object-bottom pointer-events-none transition-all duration-300"
                        />
                      )}
                    </div>
                  </div>

                  {/* Wooden Pedestal Plaque */}
                  <div className="relative -mt-2 w-full rounded-xl bg-gradient-to-b from-[#8A5630] to-[#63381B] border-2 border-[#4A2812] px-3.5 py-2 shadow-md">
                    <div className="text-xl font-black text-[#FFFBF2] leading-tight truncate">
                      {hero.name}
                    </div>
                    {hero.title && (
                      <div className="text-[11px] text-[#F5DEB3] font-bold italic truncate mt-0.5">
                        &ldquo;{hero.title}&rdquo;
                      </div>
                    )}
                    <div className="text-[10px] text-[#E6C58F] font-extrabold truncate mt-0.5">
                      {equippedGearVariant ? equippedGearVariant.label : activeArtInfo.classLabel}
                    </div>
                  </div>

                  {/* Insignia de Base */}
                  <button
                    type="button"
                    onClick={() => {
                      sounds.playCoin();
                      setSelectedTab('trinket');
                    }}
                    className={`relative mt-2.5 w-full px-3 py-2 rounded-xl border-2 flex items-center justify-between gap-2 transition-all cursor-pointer ${
                      effectiveTab === 'trinket'
                        ? 'bg-[#FBEAC2] border-[#C67C23] shadow-[0_2px_0_#9A5B14]'
                        : 'bg-[#FDF8EC] border-[#C8AE82] hover:border-[#8C5A2B]'
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="w-9 h-9 rounded-full bg-[#F5EBD6] border border-[#C8AE82] flex items-center justify-center text-base shrink-0 overflow-hidden">
                        {activeTrinket?.badgeArt ? (
                          <img
                            src={activeTrinket.badgeArt}
                            alt={activeTrinket.name}
                            className="w-8 h-8 object-contain"
                          />
                        ) : (
                          activeTrinket?.icon || '🧭'
                        )}
                      </span>
                      <div className="text-left min-w-0">
                        <div className="text-[9.5px] font-black uppercase tracking-wide text-[#7A5E48]">
                          Insignia de Base
                        </div>
                        <div className="text-xs font-black text-[#362216] truncate">
                          {activeTrinket ? activeTrinket.name : 'Brújula de Orientación'}
                        </div>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-[#8C5A2B] shrink-0" />
                  </button>
                </div>
              </div>

              {/* RIGHT: ONLY EQUIPO + INSIGNIA */}
              <div className="lg:col-span-8">
                <div className="rounded-2xl bg-[#FAF1DE] border-2 border-[#D3BE97] overflow-hidden">
                  {/* 2-Tab Wooden Bar: Equipo & Insignia */}
                  <div className="px-3.5 py-2.5 bg-gradient-to-b from-[#8A5630] to-[#63381B] border-b-2 border-[#4A2812] flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        sounds.playCoin();
                        setSelectedTab('outfit');
                      }}
                      className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-black whitespace-nowrap cursor-pointer transition-all ${
                        effectiveTab === 'outfit'
                          ? 'btn-rpg-amber'
                          : 'btn-rpg-wood opacity-95 hover:opacity-100'
                      }`}
                    >
                      <span>🧥</span>
                      <span>Equipo</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        sounds.playCoin();
                        setSelectedTab('trinket');
                      }}
                      className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-black whitespace-nowrap cursor-pointer transition-all ${
                        effectiveTab === 'trinket'
                          ? 'btn-rpg-amber'
                          : 'btn-rpg-wood opacity-95 hover:opacity-100'
                      }`}
                    >
                      <span>🧭</span>
                      <span>Insignia</span>
                    </button>
                  </div>

                  {/* TAB 1: EQUIPO (Variantes ilustradas desbloqueables) */}
                  {effectiveTab === 'outfit' ? (
                    <div className="p-4 sm:p-5 space-y-3.5">
                      <div className="flex items-center justify-between flex-wrap gap-2">
                        <h4 className="text-sm font-black text-[#362216] flex items-center gap-1.5">
                          <span>🧥</span>
                          <span>Equipo de {hero.name} ({activeStage.name})</span>
                        </h4>
                        <span className="text-[11px] font-bold text-[#6D4C41]">
                          Se desbloquean ganando XP y subiendo de nivel
                        </span>
                      </div>

                      {hasGearVariants ? (
                        <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-2.5">
                          {gearVariants.map((variant) => {
                            const isUnlocked = isGearVariantUnlocked(hero, variant);
                            const isEquipped = isUnlocked && activeOutfitId === variant.id;
                            const rarityInfo = RARITY_LABELS[variant.rarity];
                            const lockLabel = getGearVariantLockLabel(variant);

                            return (
                              <div
                                key={variant.id}
                                className={`p-2.5 rounded-2xl border-2 transition-all flex flex-col justify-between ${
                                  isEquipped
                                    ? 'bg-[#EEF6EC] border-[#3E773B] shadow-[0_3px_0_#264A23]'
                                    : isUnlocked
                                    ? 'bg-[#FDF8EC] border-[#D3BE97] hover:border-[#8C5A2B] shadow-xs'
                                    : 'bg-[#F1E6CE] border-[#D3BE97] opacity-80'
                                }`}
                              >
                                <div className="flex items-center justify-between gap-1 mb-1">
                                  <span
                                    className={`text-[8px] uppercase font-black px-1.5 py-0.5 rounded-full border ${rarityInfo.badgeClass}`}
                                  >
                                    {rarityInfo.text}
                                  </span>
                                  <span className="text-[10px] font-black text-[#7A4B2A]">
                                    Nv.{variant.requiredLevel}
                                  </span>
                                </div>

                                <div className="text-center my-0.5">
                                  <div className="h-[118px] flex items-end justify-center">
                                    <img
                                      src={variant.art}
                                      alt={variant.label}
                                      className={`max-h-[116px] w-auto object-contain object-bottom transition-all ${
                                        variant.art.endsWith('.png') ? '' : 'mix-blend-multiply'
                                      } ${isUnlocked ? '' : 'opacity-65 grayscale-[0.45]'}`}
                                      style={
                                        isUnlocked && activeColorFilter !== 'none'
                                          ? { filter: activeColorFilter }
                                          : undefined
                                      }
                                    />
                                  </div>
                                  <h5 className="text-xs font-black text-[#362216] mt-1.5 leading-tight line-clamp-2">
                                    {variant.label}
                                  </h5>
                                  <p className="text-[9.5px] font-bold text-[#7A5E48] leading-snug line-clamp-2 mt-0.5">
                                    {variant.subtitle}
                                  </p>
                                </div>

                                <div className="mt-2.5">
                                  {isEquipped ? (
                                    <div className="w-full py-1.5 rounded-lg bg-[#DCECD5] border border-[#3E773B] text-[#245323] font-black text-[10px] flex items-center justify-center gap-1">
                                      <Check className="w-3 h-3" />
                                      <span>Equipado</span>
                                    </div>
                                  ) : isUnlocked ? (
                                    <button
                                      type="button"
                                      onClick={() => handleEquipGearVariant(variant)}
                                      className="w-full py-1.5 rounded-lg btn-rpg-forest font-black text-[10px] cursor-pointer"
                                    >
                                      Equipar
                                    </button>
                                  ) : (
                                    <div className="w-full py-1.5 px-1 rounded-lg bg-[#E6D5B8] border border-[#C8AE82] text-[#6D4C41] font-extrabold text-[9.5px] flex items-center justify-center gap-1">
                                      <Lock className="w-3 h-3 shrink-0" />
                                      <span className="truncate">{lockLabel}</span>
                                    </div>
                                  )}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      ) : (
                        <div className="rounded-xl bg-[#FDF8EC] border border-[#D3BE97] p-6 text-center space-y-1">
                          <p className="text-sm font-black text-[#362216]">
                            Variantes de equipo de {hero.name} en preparación
                          </p>
                          <p className="text-xs font-bold text-[#6D4C41]">
                            Mientras tanto puedes equipar y desbloquear sus Insignias de Base.
                          </p>
                        </div>
                      )}
                    </div>
                  ) : (
                    /* TAB 2: INSIGNIA DE BASE (Solo cambia el tronco) */
                    <div className="p-4 sm:p-5 space-y-3.5">
                      <div className="flex items-center justify-between flex-wrap gap-2">
                        <h4 className="text-sm font-black text-[#362216] flex items-center gap-1.5">
                          <span>🧭</span>
                          <span>Insignia de Base</span>
                        </h4>
                        <span className="text-[11px] font-bold text-[#6D4C41]">
                          Tallada en el tronco • Se desbloquean ganando XP
                        </span>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-2.5">
                        {INSIGNIA_ITEMS.map((item) => {
                          const isUnlocked = isEquipmentItemUnlocked(hero, item);
                          const isEquipped = resolvedEquipment.trinket === item.id;
                          const rarityInfo = RARITY_LABELS[item.rarity];
                          const lockLabel = getEquipmentLockLabel(item);

                          return (
                            <div
                              key={item.id}
                              className={`p-3 rounded-2xl border-2 transition-all flex flex-col justify-between ${
                                isEquipped
                                  ? 'bg-[#EEF6EC] border-[#3E773B] shadow-[0_3px_0_#264A23]'
                                  : isUnlocked
                                  ? 'bg-[#FDF8EC] border-[#D3BE97] hover:border-[#8C5A2B] shadow-xs'
                                  : 'bg-[#F1E6CE] border-[#D3BE97] opacity-80'
                              }`}
                            >
                              <div className="flex items-center justify-between gap-1 mb-1.5">
                                <span
                                  className={`text-[8px] uppercase font-black px-1.5 py-0.5 rounded-full border ${rarityInfo.badgeClass}`}
                                >
                                  {rarityInfo.text}
                                </span>
                                <span className="text-[10px] font-black text-[#7A4B2A]">
                                  Nv.{item.requiredLevel}
                                </span>
                              </div>

                              <div className="text-center my-1">
                                {item.badgeArt ? (
                                  <div className="h-16 mx-auto flex items-center justify-center">
                                    <img
                                      src={item.badgeArt}
                                      alt={item.name}
                                      className={`max-h-16 w-auto object-contain transition-all ${
                                        isUnlocked ? '' : 'opacity-60 grayscale-[0.45]'
                                      }`}
                                    />
                                  </div>
                                ) : (
                                  <div className="w-12 h-12 mx-auto rounded-xl bg-[#F6EEDB] border border-[#DFCFAF] flex items-center justify-center text-2xl">
                                    {item.icon}
                                  </div>
                                )}
                                <h5 className="text-xs font-black text-[#362216] mt-1.5 leading-tight line-clamp-2">
                                  {item.name}
                                </h5>
                                <p className="text-[10px] font-extrabold text-[#2F6832] mt-0.5">
                                  {item.statBonus}
                                </p>
                              </div>

                              <div className="mt-2.5">
                                {isEquipped ? (
                                  <div className="w-full py-1.5 rounded-lg bg-[#DCECD5] border border-[#3E773B] text-[#245323] font-black text-[10px] flex items-center justify-center gap-1">
                                    <Check className="w-3 h-3" />
                                    <span>Equipado</span>
                                  </div>
                                ) : isUnlocked ? (
                                  <button
                                    type="button"
                                    onClick={() => handleEquipTrinket(item)}
                                    className="w-full py-1.5 rounded-lg btn-rpg-forest font-black text-[10px] cursor-pointer"
                                  >
                                    Equipar
                                  </button>
                                ) : (
                                  <div className="w-full py-1.5 px-1 rounded-lg bg-[#E6D5B8] border border-[#C8AE82] text-[#6D4C41] font-extrabold text-[9.5px] flex items-center justify-center gap-1">
                                    <Lock className="w-3 h-3 shrink-0" />
                                    <span className="truncate">{lockLabel}</span>
                                  </div>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* ================================================================ */
          /* VIEW 2: FASES DE EVOLUCIÓN                                       */
          /* ================================================================ */
          <div className="relative z-10 px-4 sm:px-6 pb-6 pt-0 space-y-5">
            <div className="flex flex-col items-center text-center relative">
              <div className="inline-block px-7 py-1.5 rounded-b-xl bg-gradient-to-b from-[#8A5630] to-[#63381B] border-x-2 border-b-2 border-[#4A2812] text-[#FFFBF2] font-black text-xs sm:text-base tracking-wide shadow-md">
                Fases de Evolución: {hero.name} ({activeArtInfo.classLabel})
              </div>

              <p className="text-xs sm:text-sm font-bold text-[#644836] mt-2.5">
                ¡Cumple tus misiones, sube de nivel y evoluciona tu héroe!
              </p>

              <div className="mt-3 flex items-center justify-center">
                <button
                  type="button"
                  onClick={() => {
                    sounds.playCoin();
                    setArmoryView('armory');
                  }}
                  className="px-4 py-1.5 rounded-xl btn-rpg-wood text-xs font-black inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Volver a Armería</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 items-end pt-2">
              {activeEvolutionStages.map((stage, idx) => {
                const isCurrentStage = stage.stage === activeStage.stage;
                const isUnlocked = hero.level >= stage.minLevel;
                const levelsNeeded = Math.max(0, stage.minLevel - hero.level);
                const spriteSrc = activeHasEvolutionArt ? stage.art : activeArtInfo.cardArt;

                const stageScale = [
                  'h-[175px]',
                  'h-[192px]',
                  'h-[210px]',
                  'h-[228px]',
                  'h-[246px]',
                ][idx];

                return (
                  <div
                    key={stage.stage}
                    className={`rounded-2xl p-3 flex flex-col items-center text-center border-2 transition-all ${
                      isCurrentStage
                        ? 'bg-[#FFF7E2] border-[#C67C23] shadow-[0_4px_0_#9A5B14]'
                        : isUnlocked
                        ? 'bg-[#FAF1DE] border-[#8C5A2B] shadow-[0_3px_0_#7A4B2A]'
                        : 'bg-[#F4E9D2]/90 border-[#C8AE82]'
                    }`}
                  >
                    {/* Rango de nivel */}
                    <div className="mb-2 flex items-center justify-center gap-1.5 flex-wrap">
                      <span
                        className={`inline-block text-[11px] font-black px-2.5 py-0.5 rounded-lg border ${
                          isCurrentStage
                            ? 'bg-[#D97706] text-[#FFFBF2] border-[#8A5112]'
                            : isUnlocked
                            ? 'bg-[#DCECD5] text-[#245323] border-[#9BC294]'
                            : 'bg-[#EFE3CA] text-[#6D4C41] border-[#C8AE82]'
                        }`}
                      >
                        {stage.levelRange}
                      </span>
                      {isCurrentStage && (
                        <span className="text-[9.5px] font-black uppercase px-2 py-0.5 rounded-full bg-[#3E773B] text-[#FFFBF2] border border-[#264A23]">
                          ★ Actual
                        </span>
                      )}
                    </div>

                    {/* Imagen limpia de la fase */}
                    <div className={`w-full flex items-end justify-center px-1 ${stageScale}`}>
                      <img
                        src={spriteSrc}
                        alt={`${hero.name} - Fase ${stage.name}`}
                        className={`max-h-full w-auto object-contain object-bottom mix-blend-multiply transition-all ${
                          isUnlocked ? '' : 'opacity-85 saturate-[0.85]'
                        }`}
                      />
                    </div>

                    {/* Nombre + Estado / Faltante */}
                    <div className="mt-2.5 pt-2.5 w-full border-t border-[#E6D5B8] space-y-1">
                      <h3 className="text-base font-black text-[#362216] leading-tight">
                        {stage.name}
                      </h3>

                      <div>
                        {isCurrentStage ? (
                          <span className="text-[11px] font-black text-[#2F6832]">
                            ✅ Fase Activa
                          </span>
                        ) : isUnlocked ? (
                          <span className="text-[11px] font-extrabold text-[#3E773B]">
                            ✓ Completada
                          </span>
                        ) : (
                          <span className="text-[11px] font-extrabold text-[#7A6146] inline-flex items-center gap-1">
                            <Lock className="w-3 h-3" />
                            {levelsNeeded === 1
                              ? 'Falta 1 nivel'
                              : `Faltan ${levelsNeeded} niveles`}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {!activeHasEvolutionArt && (
              <p className="text-center text-xs font-bold text-[#7A5E48] bg-[#F5EBD6]/90 border border-[#D4BF99] rounded-xl py-2 px-4 max-w-2xl mx-auto">
                ✨ Arte de evolución exclusivo de <strong>{activeArtInfo.classLabel}</strong> en preparación: sus hitos, bonos y pedestales ya funcionan por nivel.
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
