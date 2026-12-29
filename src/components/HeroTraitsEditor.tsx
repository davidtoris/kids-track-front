import React, { useState } from 'react';
import {
  ChildHero,
  HeroArchetype,
  HeroAvatarConfig,
  HeroHairStyle,
} from '../types';
import {
  FALLBACK_HAIR_VARIANTS,
  getEquippedGearVariant,
  getEvolutionStageForLevel,
  getHairVariantArt,
  getHairVariantsForArchetype,
  getHeroColorFilter,
  getIllustrationForArchetypeAndLevel,
  HAIR_SECTION_TITLE_BY_ARCHETYPE,
  HERO_ARCHETYPE_ART,
  resolveHeroVisualArchetype,
} from '../data/heroEvolutionData';
import { sounds } from '../utils/sound';
import { triggerConfetti } from '../utils/confetti';
import {
  Undo2,
  User,
  Sparkles,
  Scissors,
  Star,
  RotateCcw,
  Check,
  Palette,
  Shield,
} from 'lucide-react';

interface HeroTraitsEditorProps {
  mode: 'edit' | 'create';
  heroToEdit?: ChildHero | null;
  onBack: () => void;
  onSave: (heroData: {
    name: string;
    title: string;
    archetype: HeroArchetype;
    avatar: HeroAvatarConfig;
  }) => void;
}

const ARCHETYPES: { id: HeroArchetype; label: string; defaultTitle: string }[] = [
  { id: 'monster', label: 'Dragón', defaultTitle: 'El Dragón Aventurero' },
  { id: 'hero', label: 'Ninja / Campeón', defaultTitle: 'Ágil Goleador Ninja' },
  { id: 'knight', label: 'Inventor', defaultTitle: 'El Inventor Genial' },
  { id: 'explorer', label: 'Exploradora', defaultTitle: 'Exploradora del Bosque' },
  { id: 'wizard', label: 'Maga Estelar', defaultTitle: 'Hechicera de Estrellas' },
];

const COLORS: { id: string; label: string; hex: string }[] = [
  { id: 'rose', label: 'Original', hex: '#E04843' },
  { id: 'emerald', label: 'Bosque', hex: '#3B8A44' },
  { id: 'sky', label: 'Océano', hex: '#3474A8' },
  { id: 'purple', label: 'Místico', hex: '#7855A8' },
  { id: 'amber', label: 'Dorado', hex: '#DF8A24' },
  { id: 'indigo', label: 'Tierra', hex: '#9A6334' },
];

/* Fallback SVG icons if an archetype ever lacks cropped variant thumbnails */
const HairIconSvg: React.FC<{ styleId: HeroHairStyle }> = ({ styleId }) => {
  const ink = '#4A2812';
  if (styleId === 'small') {
    return (
      <svg viewBox="0 0 48 34" className="w-11 h-8">
        <path d="M 10 29 Q 24 14 38 29 Z" fill="#E04843" stroke={ink} strokeWidth="2" />
        <path d="M 14 21 Q 10 9 16 7 Q 20 12 20 19 Z" fill="#F3DFBA" stroke={ink} strokeWidth="1.8" />
        <path d="M 34 21 Q 38 9 32 7 Q 28 12 28 19 Z" fill="#F3DFBA" stroke={ink} strokeWidth="1.8" />
      </svg>
    );
  }
  if (styleId === 'curved') {
    return (
      <svg viewBox="0 0 48 34" className="w-11 h-8">
        <path d="M 10 29 Q 24 14 38 29 Z" fill="#E04843" stroke={ink} strokeWidth="2" />
        <path d="M 13 21 Q 3 12 8 3 Q 15 8 19 19 Z" fill="#F3DFBA" stroke={ink} strokeWidth="1.8" />
        <path d="M 35 21 Q 45 12 40 3 Q 33 8 29 19 Z" fill="#F3DFBA" stroke={ink} strokeWidth="1.8" />
      </svg>
    );
  }
  if (styleId === 'tuft') {
    return (
      <svg viewBox="0 0 48 34" className="w-11 h-8">
        <path d="M 10 29 Q 24 16 38 29 Z" fill="#E04843" stroke={ink} strokeWidth="2" />
        <path d="M 13 22 Q 20 5 26 14 Q 32 4 36 20 Q 26 24 13 22 Z" fill="#7A4222" stroke={ink} strokeWidth="2" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 48 34" className="w-11 h-8">
      <path d="M 10 29 Q 24 16 38 29 Z" fill="#E04843" stroke={ink} strokeWidth="2" />
      <path d="M 16 21 L 20 8 L 25 16 L 29 6 L 34 20 Z" fill="#A92C25" stroke={ink} strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
};

export const HeroTraitsEditor: React.FC<HeroTraitsEditorProps> = ({
  mode,
  heroToEdit,
  onBack,
  onSave,
}) => {
  const heroLevel = mode === 'edit' && heroToEdit ? heroToEdit.level : 1;

  const getInitialValues = () => {
    if (mode === 'edit' && heroToEdit) {
      const resolvedArch = resolveHeroVisualArchetype(heroToEdit);
      return {
        name: heroToEdit.name,
        title: heroToEdit.title,
        archetype: resolvedArch,
        colorScheme: heroToEdit.avatar?.colorScheme || 'rose',
        hairStyle: heroToEdit.avatar?.hairStyle || 'small',
      };
    }
    return {
      name: '',
      title: ARCHETYPES[0].defaultTitle,
      archetype: 'monster' as HeroArchetype,
      colorScheme: 'rose',
      hairStyle: 'small' as HeroHairStyle,
    };
  };

  const initial = getInitialValues();

  const [name, setName] = useState<string>(initial.name);
  const [title, setTitle] = useState<string>(initial.title);
  const [archetype, setArchetype] = useState<HeroArchetype>(initial.archetype);
  const [colorScheme, setColorScheme] = useState<string>(initial.colorScheme);
  const [hairStyle, setHairStyle] = useState<HeroHairStyle>(initial.hairStyle);
  const [error, setError] = useState<string | null>(null);

  const handleRestoreOriginal = () => {
    sounds.playCoin();
    const reset = getInitialValues();
    setName(reset.name);
    setTitle(reset.title);
    setArchetype(reset.archetype);
    setColorScheme(reset.colorScheme);
    setHairStyle(reset.hairStyle);
    setError(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    if (!cleanName) {
      setError('Escribe el nombre de tu héroe antes de guardar.');
      return;
    }

    sounds.playQuestComplete();
    triggerConfetti({ count: 55, type: 'gold' });

    // Conserva accessory, pet y equipment (incluyendo gloves legacy), limpiando outfit solo si cambió de personaje base
    const prevEquipment = heroToEdit?.avatar?.equipment || {};
    const changedArchetype = Boolean(heroToEdit && resolveHeroVisualArchetype(heroToEdit) !== archetype);
    const nextEquipment = changedArchetype
      ? { ...prevEquipment, outfit: undefined }
      : prevEquipment;

    onSave({
      name: cleanName,
      title: title.trim() || `El Gran ${cleanName}`,
      archetype,
      avatar: {
        archetype,
        colorScheme,
        hairStyle,
        eyeStyle: heroToEdit?.avatar?.eyeStyle || 'big',
        expression: heroToEdit?.avatar?.expression || 'happy',
        freckles: heroToEdit?.avatar?.freckles ?? false,
        blush: heroToEdit?.avatar?.blush ?? true,
        fangs: heroToEdit?.avatar?.fangs ?? true,
        accessory: heroToEdit?.avatar?.accessory || 'none',
        pet: heroToEdit?.avatar?.pet || 'none',
        equipment: nextEquipment,
      },
    });
  };

  const activeArchetypeInfo = ARCHETYPES.find((a) => a.id === archetype) || ARCHETYPES[0];
  const activeColorFilter = getHeroColorFilter(colorScheme);
  const activeStage = getEvolutionStageForLevel(heroLevel, archetype);
  const heroArtSrc = getIllustrationForArchetypeAndLevel(archetype, heroLevel, hairStyle);
  const selectedHairInfo = getHairVariantArt(archetype, hairStyle);
  const equippedGearInEdit =
    mode === 'edit' && heroToEdit && resolveHeroVisualArchetype(heroToEdit) === archetype
      ? getEquippedGearVariant(heroToEdit)
      : undefined;
  const previewBaseArt =
    equippedGearInEdit?.bodyArt && selectedHairInfo?.headOverlay
      ? equippedGearInEdit.bodyArt
      : heroArtSrc;
  const previewHeadOverlay =
    equippedGearInEdit?.bodyArt && selectedHairInfo?.headOverlay
      ? selectedHairInfo.headOverlay
      : undefined;
  const previewIsPng = previewBaseArt.endsWith('.png');
  const archetypeVariants = getHairVariantsForArchetype(archetype);
  const hairSectionTitle = HAIR_SECTION_TITLE_BY_ARCHETYPE[archetype] || 'Peinado / Estilo Básico:';

  return (
    <div className="wood-frame rounded-3xl p-2 sm:p-3 shadow-2xl">
      {/* Inner Parchment Scroll Canvas */}
      <form
        onSubmit={handleSubmit}
        className="rounded-2xl bg-[#FDF8EC] border-2 border-[#B89768] p-4 sm:p-6 space-y-5 relative overflow-hidden"
        style={{
          backgroundImage: "url('/art/parchment-bg.jpg')",
          backgroundSize: 'cover',
        }}
      >
        <div className="pointer-events-none absolute inset-2.5 rounded-xl border border-[#B89B6E]/45" />

        {/* TOP HEADER ROW */}
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#D8C39E]">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-[#362216] tracking-tight">
              {mode === 'create'
                ? 'Crear Nuevo Héroe - Identidad Física'
                : 'Editar Rasgos Físicos - Identidad de tu Héroe'}
            </h2>
            <p className="text-xs sm:text-sm text-[#644836] mt-0.5">
              Personaliza libremente el nombre, apodo, peinado y colores. El equipo, capas e insignias se equipan en la Armería según tu nivel.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              sounds.playCoin();
              onBack();
            }}
            className="self-start sm:self-auto px-4 py-2 rounded-xl btn-rpg-wood text-xs sm:text-sm font-black inline-flex items-center gap-1.5 cursor-pointer shrink-0"
          >
            <span>Volver a Armería</span>
            <Undo2 className="w-4 h-4" />
          </button>
        </div>

        {error && (
          <div className="relative z-10 p-3 rounded-xl bg-[#FBE3DF] border-2 border-[#C0563B] text-[#9A2D20] text-xs font-black">
            ⚠️ {error}
          </div>
        )}

        {/* MAIN 2-COLUMN STUDIO GRID */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* LEFT COLUMN: PURE LIVE ILLUSTRATED PREVIEW */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border-[4px] border-[#8C5A2B] bg-gradient-to-b from-[#F5E4BE] via-[#FBF1D7] to-[#E6D1A1] p-4 sm:p-5 flex flex-col items-center text-center relative overflow-hidden shadow-[0_5px_0_#6B411E]">
              {/* Sunburst Light Rays */}
              <div
                className="absolute inset-0 opacity-45 pointer-events-none"
                style={{
                  backgroundImage:
                    'repeating-conic-gradient(from 0deg at 50% 44%, rgba(255,252,242,0.78) 0deg 14deg, transparent 14deg 28deg)',
                }}
              />

              {/* Corner Brass Nails */}
              <span className="absolute top-2 left-2 w-2.5 h-2.5 rounded-full bg-[#B37E44] border border-[#5C341A]" />
              <span className="absolute top-2 right-2 w-2.5 h-2.5 rounded-full bg-[#B37E44] border border-[#5C341A]" />
              <span className="absolute bottom-2 left-2 w-2.5 h-2.5 rounded-full bg-[#B37E44] border border-[#5C341A]" />
              <span className="absolute bottom-2 right-2 w-2.5 h-2.5 rounded-full bg-[#B37E44] border border-[#5C341A]" />

              {/* Blue "VISTA PREVIA EN VIVO" Pill */}
              <span className="relative z-10 px-4 py-1 rounded-full bg-[#3E76A8] border border-[#254B6E] text-[#FFFBF2] text-[11px] font-black tracking-wider uppercase shadow-sm">
                VISTA PREVIA EN VIVO
              </span>

              {/* Clean Illustrated Storybook Hero Artwork */}
              <div className="relative mt-3 mb-1 w-full flex items-center justify-center min-h-[285px] sm:min-h-[310px]">
                <span className="absolute top-4 left-6 text-[#E2A246] text-lg pointer-events-none">✦</span>
                <span className="absolute top-10 right-8 text-[#E2A246] text-base pointer-events-none">✦</span>

                <div className="relative w-[200px] sm:w-[218px] h-[285px] sm:h-[310px]">
                  <img
                    src={previewBaseArt}
                    alt={name.trim() || activeArchetypeInfo.label}
                    className={`w-full h-full object-contain object-bottom transition-all duration-300 ${
                      previewIsPng ? '' : 'mix-blend-multiply'
                    }`}
                    style={activeColorFilter !== 'none' ? { filter: activeColorFilter } : undefined}
                  />
                  {previewHeadOverlay && (
                    <img
                      src={previewHeadOverlay}
                      alt={`${name.trim() || activeArchetypeInfo.label} rasgos`}
                      className="absolute inset-0 w-full h-full object-contain object-bottom pointer-events-none transition-all duration-300"
                      style={activeColorFilter !== 'none' ? { filter: activeColorFilter } : undefined}
                    />
                  )}
                </div>
              </div>

              {/* Wooden Hero Nameplate Plaque */}
              <div className="relative z-10 -mt-3 w-full max-w-[285px] rounded-xl bg-gradient-to-b from-[#8A5630] to-[#63381B] border-2 border-[#4A2812] px-4 py-2.5 shadow-md">
                <h3 className="text-2xl font-black text-[#FFFBF2] leading-tight truncate">
                  {name.trim() || 'Tu Héroe'}
                </h3>
                <p className="text-xs text-[#F5DEB3] font-bold italic truncate mt-0.5">
                  &ldquo;{title.trim() || activeArchetypeInfo.defaultTitle}&rdquo;
                </p>
              </div>

              <span className="relative z-10 -mt-2.5 px-3 py-0.5 rounded-full bg-[#5C341A] border border-[#D4A56A] text-[#F8DDA4] text-[11px] font-black shadow-sm inline-flex items-center gap-1">
                <Star className="w-3 h-3 fill-[#FDE047] text-[#FDE047]" />
                Nivel {heroLevel} • {activeArchetypeInfo.label} • {activeStage.name}
              </span>
            </div>
          </div>

          {/* RIGHT COLUMN: PURE PHYSICAL IDENTITY ONLY */}
          <div className="lg:col-span-7 space-y-4">
            {/* ROW 1: Name & Nickname */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="parchment-panel rounded-2xl p-3.5 space-y-2">
                <label className="text-[11px] font-black uppercase tracking-wider text-[#5C341A] flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-[#7A4B2A]" />
                  <span>Nombre del Niño / Héroe:</span>
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="ej. George, Sofía, Luna..."
                  maxLength={18}
                  className="w-full px-3.5 py-2 rounded-xl bg-[#F6EDD9] border border-[#C8AE82] focus:border-[#7A4B2A] focus:outline-none text-[#362216] font-extrabold text-sm"
                />
              </div>

              <div className="parchment-panel rounded-2xl p-3.5 space-y-2">
                <label className="text-[11px] font-black uppercase tracking-wider text-[#5C341A] flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#C67C23]" />
                  <span>Apodo o Título Épico:</span>
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="ej. El Dragón Aventurero"
                  maxLength={36}
                  className="w-full px-3.5 py-2 rounded-xl bg-[#F6EDD9] border border-[#C8AE82] focus:border-[#7A4B2A] focus:outline-none text-[#362216] font-bold text-sm"
                />
              </div>
            </div>

            {/* ROW 2: Hair / Basic Variants (5 Illustrated Variants) */}
            <div className="parchment-panel rounded-2xl p-3.5 space-y-2.5">
              <label className="text-[11px] font-black uppercase tracking-wider text-[#5C341A] flex items-center gap-1.5">
                <Scissors className="w-3.5 h-3.5 text-[#7A4B2A]" />
                <span>{hairSectionTitle}</span>
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                {(archetypeVariants || FALLBACK_HAIR_VARIANTS).map((style) => {
                  const isSelected = hairStyle === style.id;
                  const thumbSrc =
                    'thumb' in style && typeof style.thumb === 'string' ? style.thumb : undefined;
                  return (
                    <button
                      key={style.id}
                      type="button"
                      title={style.subtitle}
                      onClick={() => {
                        sounds.playCoin();
                        setHairStyle(style.id);
                      }}
                      className={`p-2 rounded-xl border-2 flex flex-col items-center justify-between gap-1.5 text-center transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-[#FBEAC2] border-[#C67C23] shadow-[0_2px_0_#9A5B14]'
                          : 'bg-[#FAF3E3] hover:bg-[#FFFBF2] border-[#D8C39E]'
                      }`}
                    >
                      {thumbSrc ? (
                        <img
                          src={thumbSrc}
                          alt={style.label}
                          className="w-12 h-12 object-contain rounded-lg mix-blend-multiply"
                          style={{ filter: activeColorFilter }}
                        />
                      ) : (
                        <HairIconSvg styleId={style.id} />
                      )}
                      <span className="text-[10px] font-extrabold text-[#362216] leading-tight">
                        {style.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* ROW 3: Free Physical Identity (Hero Base, Palette, Eyes & Facial Features) */}
            <div className="parchment-panel rounded-2xl p-3.5 space-y-3">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
                {/* 5 Illustrated Hero Bases */}
                <div className="md:col-span-7 space-y-1.5">
                  <span className="text-[10.5px] font-black uppercase tracking-wider text-[#5C341A] block">
                    Personaje Base (Libre):
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {ARCHETYPES.map((arch) => {
                      const isSelected = archetype === arch.id;
                      const portrait = HERO_ARCHETYPE_ART[arch.id].portraitArt;
                      return (
                        <button
                          key={arch.id}
                          type="button"
                          onClick={() => {
                            sounds.playCoin();
                            setArchetype(arch.id);
                          }}
                          className={`pl-1 pr-2.5 py-1 rounded-full text-xs font-extrabold border-2 flex items-center gap-1.5 transition-all cursor-pointer ${
                            isSelected
                              ? 'bg-[#FBEAC2] border-[#8C5A2B] text-[#362216] shadow-xs'
                              : 'bg-[#FAF3E3] border-[#D8C39E] text-[#644836] hover:bg-[#FFFBF2]'
                          }`}
                        >
                          <img
                            src={portrait}
                            alt={arch.label}
                            className="w-5 h-5 rounded-full object-cover border border-[#8C5A2B]"
                          />
                          <span>{arch.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Color Palette */}
                <div className="md:col-span-5 space-y-1.5">
                  <span className="text-[10.5px] font-black uppercase tracking-wider text-[#5C341A] flex items-center gap-1">
                    <Palette className="w-3.5 h-3.5 text-[#C0563B]" />
                    <span>Color de Escamas / Traje:</span>
                  </span>
                  <div className="flex items-center gap-2 flex-wrap">
                    {COLORS.map((col) => {
                      const isSelected = colorScheme === col.id;
                      return (
                        <button
                          key={col.id}
                          type="button"
                          title={col.label}
                          onClick={() => {
                            sounds.playCoin();
                            setColorScheme(col.id);
                          }}
                          className={`w-7 h-7 rounded-full border-2 flex items-center justify-center transition-all cursor-pointer ${
                            isSelected
                              ? 'border-[#362216] ring-2 ring-[#C67C23] scale-110'
                              : 'border-[#8C5A2B] hover:scale-105'
                          }`}
                          style={{ backgroundColor: col.hex }}
                        >
                          {isSelected && <Check className="w-3.5 h-3.5 text-[#FFFBF2] stroke-[3]" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* INFO NOTE: Equipment & Unlocks Unified in Armería */}
            <div className="rounded-2xl bg-[#F5EBD6]/90 border-2 border-[#D4BF99] px-4 py-3 flex items-center justify-between gap-3">
              <div className="flex items-start gap-2.5">
                <Shield className="w-4 h-4 text-[#7A4B2A] shrink-0 mt-0.5" />
                <p className="text-xs font-bold text-[#5C341A] leading-snug">
                  El equipo inicial y las insignias de base se equipan desde la{' '}
                  <strong className="text-[#362216]">Armería RPG</strong> conforme ganas XP y subes de nivel.
                </p>
              </div>
            </div>

            {/* BOTTOM ACTION BAR */}
            <div className="pt-1 flex flex-wrap items-center justify-end gap-3">
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl btn-rpg-forest font-black text-sm inline-flex items-center gap-2 cursor-pointer"
              >
                <span>{mode === 'create' ? '¡Crear Héroe!' : '¡Guardar Héroe!'}</span>
                <Sparkles className="w-4 h-4 text-[#FDE68A]" />
              </button>

              <button
                type="button"
                onClick={handleRestoreOriginal}
                className="px-4 py-2.5 rounded-xl btn-rpg-wood font-black text-xs sm:text-sm inline-flex items-center gap-1.5 cursor-pointer"
              >
                <span>Restaurar Original</span>
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};
