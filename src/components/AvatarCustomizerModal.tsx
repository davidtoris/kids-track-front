import React, { useState, useEffect } from 'react';
import { HeroArchetype, HeroAvatarConfig, ChildHero } from '../types';
import { AvatarIllustration } from './AvatarIllustration';
import { sounds } from '../utils/sound';
import { triggerConfetti } from '../utils/confetti';
import {
  X,
  Sparkles,
  Shield,
  Crown,
  Check,
  User,
  Palette,
  Smile,
  PlusCircle,
  Save,
} from 'lucide-react';

interface AvatarCustomizerModalProps {
  isOpen: boolean;
  mode: 'edit' | 'create';
  heroToEdit?: ChildHero | null;
  onClose: () => void;
  onSave: (heroData: {
    name: string;
    title: string;
    archetype: HeroArchetype;
    avatar: HeroAvatarConfig;
  }) => void;
}

const ARCHETYPES: {
  id: HeroArchetype;
  name: string;
  emoji: string;
  desc: string;
  defaultTitle: string;
}[] = [
  {
    id: 'monster',
    name: 'Dragón del Bosque',
    emoji: '🐉',
    desc: 'Valiente, noble y guardián del orden.',
    defaultTitle: 'El Pequeño Dragón Valiente',
  },
  {
    id: 'knight',
    name: 'Caballero Dorado',
    emoji: '🛡️',
    desc: 'Fuerte, protector y con escudo firme.',
    defaultTitle: 'El Caballero del Reino',
  },
  {
    id: 'hero',
    name: 'Campeón Solar',
    emoji: '⚡',
    desc: 'Ágil, entusiasta y líder de equipo.',
    defaultTitle: 'El Campeón del Alba',
  },
  {
    id: 'wizard',
    name: 'Mago / Maga Sabia',
    emoji: '🧙',
    desc: 'Curioso, estudioso y lleno de ingenio.',
    defaultTitle: 'El Sabio de los Libros',
  },
  {
    id: 'explorer',
    name: 'Explorador del Valle',
    emoji: '🏹',
    desc: 'Aventurero, rápido y atento a cada detalle.',
    defaultTitle: 'El Explorador del Bosque',
  },
];

const COLORS: { id: string; name: string; hex: string }[] = [
  { id: 'rose', name: 'Rojo', hex: '#D04337' },
  { id: 'emerald', name: 'Verde', hex: '#2E7D32' },
  { id: 'sky', name: 'Azul', hex: '#2D6A9F' },
  { id: 'purple', name: 'Morado', hex: '#6D4C9E' },
  { id: 'amber', name: 'Dorado', hex: '#D97706' },
  { id: 'indigo', name: 'Tierra', hex: '#8C5A2B' },
];

const ACCESSORIES: { id: HeroAvatarConfig['accessory']; name: string; icon: string }[] = [
  { id: 'crown', name: 'Corona Real', icon: '👑' },
  { id: 'wand', name: 'Varita Mágica', icon: '🪄' },
  { id: 'glasses', name: 'Gafas de Sabio', icon: '👓' },
  { id: 'shield', name: 'Escudo Extra', icon: '🛡️' },
  { id: 'horns', name: 'Cuernos', icon: '🐲' },
  { id: 'cape', name: 'Capa Clásica', icon: '🧣' },
];

const EXPRESSIONS: { id: HeroAvatarConfig['expression']; name: string; icon: string }[] = [
  { id: 'happy', name: 'Feliz', icon: '😊' },
  { id: 'determined', name: 'Decidido', icon: '😤' },
  { id: 'focused', name: 'Concentrado', icon: '🧐' },
  { id: 'annoyed', name: 'Molesto', icon: '😠' },
];

export const AvatarCustomizerModal: React.FC<AvatarCustomizerModalProps> = ({
  isOpen,
  mode,
  heroToEdit,
  onClose,
  onSave,
}) => {
  const [name, setName] = useState<string>('');
  const [title, setTitle] = useState<string>('');
  const [archetype, setArchetype] = useState<HeroArchetype>('monster');
  const [colorScheme, setColorScheme] = useState<string>('rose');
  const [accessory, setAccessory] = useState<HeroAvatarConfig['accessory']>('crown');
  const [expression, setExpression] = useState<HeroAvatarConfig['expression']>('happy');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      if (mode === 'edit' && heroToEdit) {
        setName(heroToEdit.name);
        setTitle(heroToEdit.title);
        setArchetype(heroToEdit.archetype);
        setColorScheme(heroToEdit.avatar?.colorScheme || 'amber');
        setAccessory(heroToEdit.avatar?.accessory || 'crown');
        setExpression(heroToEdit.avatar?.expression || 'happy');
      } else {
        setName('');
        setTitle(ARCHETYPES[0].defaultTitle);
        setArchetype('monster');
        setColorScheme('rose');
        setAccessory('crown');
        setExpression('happy');
      }
      setError(null);
    }
  }, [isOpen, mode, heroToEdit]);

  if (!isOpen) return null;

  const handleArchetypeChange = (newArchetype: HeroArchetype) => {
    sounds.playCoin();
    setArchetype(newArchetype);
    const found = ARCHETYPES.find((a) => a.id === newArchetype);
    if (found && !title.trim()) {
      setTitle(found.defaultTitle);
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    if (!cleanName) {
      setError('Por favor escribe el nombre de tu héroe.');
      return;
    }

    sounds.playQuestComplete();
    triggerConfetti({ count: 50, type: 'gold' });

    onSave({
      name: cleanName,
      title: title.trim() || `El Gran ${cleanName}`,
      archetype,
      avatar: {
        archetype,
        colorScheme,
        accessory,
        expression,
        equipment: heroToEdit?.avatar?.equipment || {},
      },
    });

    onClose();
  };

  const currentAvatarConfig: HeroAvatarConfig = {
    archetype,
    colorScheme,
    accessory,
    expression,
    equipment: heroToEdit?.avatar?.equipment,
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#2C180B]/70 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[92vh] overflow-y-auto parchment-panel-strong rounded-3xl flex flex-col relative text-[#3E2723]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Wood Modal Header */}
        <div className="sticky top-0 z-20 flex items-center justify-between p-4 sm:p-5 wood-header text-[#FFFBF2]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#D97706] border-2 border-[#4A2812] flex items-center justify-center text-xl shadow-md">
              {mode === 'create' ? '✨' : '🎨'}
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-black">
                {mode === 'create'
                  ? '¡Crea tu Nuevo Héroe!'
                  : `Personalizar Héroe: ${heroToEdit?.name || ''}`}
              </h3>
              <p className="text-xs text-[#E9D5B5]">
                {mode === 'create'
                  ? 'Elige su nombre, clase y apariencia para empezar la aventura.'
                  : 'Modifica nombre, título, accesorios y rasgos físicos.'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl btn-rpg-wood cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSave} className="p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 bg-[#EFE4CE]">
          {/* LEFT: Live Preview Card */}
          <div className="lg:col-span-5 wood-frame rounded-3xl p-2 flex flex-col">
            <div className="flex-1 rounded-2xl border-2 border-[#C8A97E] bg-gradient-to-b from-[#DFB273] via-[#F2D59B] to-[#E6D1A3] p-5 flex flex-col items-center justify-between text-center">
              <div className="w-full space-y-1">
                <span className="text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full bg-[#5C341A] text-[#FDE68A] inline-block">
                  Vista Previa en Vivo
                </span>
                <h4 className="text-2xl font-black text-[#FFFBF2] drop-shadow-[0_2px_0_#4A2812] truncate">
                  {name.trim() || 'Tu Héroe'}
                </h4>
                <p className="text-xs text-[#5C341A] font-extrabold italic truncate">
                  &quot;{title.trim() || ARCHETYPES.find((a) => a.id === archetype)?.defaultTitle}&quot;
                </p>
              </div>

              <div className="my-5 flex items-center justify-center">
                <AvatarIllustration avatar={currentAvatarConfig} size="xl" />
              </div>

              <div className="w-full p-3 rounded-2xl bg-[#FFFBF2] border-2 border-[#8C5A2B] text-xs flex items-center justify-around gap-2">
                <div className="flex flex-col items-center">
                  <span className="text-[#8D6E63] text-[10px] uppercase font-bold">Nivel</span>
                  <span className="font-black text-[#D97706]">
                    Nv. {mode === 'edit' && heroToEdit ? heroToEdit.level : 1}
                  </span>
                </div>
                <div className="h-6 w-[1px] bg-[#D8BE99]" />
                <div className="flex flex-col items-center">
                  <span className="text-[#8D6E63] text-[10px] uppercase font-bold">Escudos</span>
                  <span className="font-black text-[#C0563B]">❤️❤️❤️</span>
                </div>
                <div className="h-6 w-[1px] bg-[#D8BE99]" />
                <div className="flex flex-col items-center">
                  <span className="text-[#8D6E63] text-[10px] uppercase font-bold">Oro</span>
                  <span className="font-black text-[#92400E]">
                    🪙 {mode === 'edit' && heroToEdit ? heroToEdit.coins : 0}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Controls */}
          <div className="lg:col-span-7 parchment-panel rounded-2xl p-4 sm:p-5 space-y-4">
            {error && (
              <div className="p-3 rounded-xl bg-[#FBE3DF] border-2 border-[#C0563B] text-[#9A2D20] text-xs font-black">
                ⚠️ {error}
              </div>
            )}

            {/* Name & Title */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-black uppercase tracking-wider text-[#5C341A] flex items-center gap-1.5 mb-1.5">
                  <User className="w-3.5 h-3.5 text-[#D97706]" />
                  <span>Nombre del Héroe</span>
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
                  className="w-full px-3.5 py-2 rounded-xl bg-[#F8F0DF] border-2 border-[#C8A97E] focus:border-[#8C5A2B] focus:outline-none text-[#3E2723] font-bold text-sm"
                />
              </div>

              <div>
                <label className="text-xs font-black uppercase tracking-wider text-[#5C341A] flex items-center gap-1.5 mb-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#2E7D32]" />
                  <span>Título o Apodo</span>
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="ej. El Guardián del Valle..."
                  maxLength={35}
                  className="w-full px-3.5 py-2 rounded-xl bg-[#F8F0DF] border-2 border-[#C8A97E] focus:border-[#8C5A2B] focus:outline-none text-[#3E2723] font-semibold text-sm"
                />
              </div>
            </div>

            {/* 5 Archetypes */}
            <div>
              <label className="text-xs font-black uppercase tracking-wider text-[#5C341A] flex items-center gap-1.5 mb-2">
                <Shield className="w-3.5 h-3.5 text-[#7A4B2A]" />
                <span>Clase / Arquetipo</span>
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {ARCHETYPES.map((arch) => {
                  const isSelected = archetype === arch.id;
                  return (
                    <button
                      key={arch.id}
                      type="button"
                      onClick={() => handleArchetypeChange(arch.id)}
                      className={`p-2.5 rounded-xl text-left border-2 transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-[#FFF3D1] border-[#D97706] shadow-[0_2px_0_#92400E]'
                          : 'bg-[#F8F0DF] border-[#C8A97E] hover:bg-[#FFFBF2]'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xl">{arch.emoji}</span>
                        {isSelected && <Check className="w-4 h-4 text-[#2E7D32]" />}
                      </div>
                      <span className="text-xs font-black text-[#3E2723] block mt-1">
                        {arch.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Color Palette */}
            <div>
              <label className="text-xs font-black uppercase tracking-wider text-[#5C341A] flex items-center gap-1.5 mb-2">
                <Palette className="w-3.5 h-3.5 text-[#C0563B]" />
                <span>Paleta de Colores</span>
              </label>
              <div className="flex flex-wrap items-center gap-2.5">
                {COLORS.map((col) => {
                  const isSelected = colorScheme === col.id;
                  return (
                    <button
                      key={col.id}
                      type="button"
                      onClick={() => {
                        sounds.playCoin();
                        setColorScheme(col.id);
                      }}
                      className={`px-2.5 py-1.5 rounded-xl flex items-center gap-2 border-2 transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-[#FFF3D1] border-[#8C5A2B] font-black'
                          : 'bg-[#F8F0DF] border-[#C8A97E]'
                      }`}
                    >
                      <span
                        className="w-5 h-5 rounded-full border border-[#3E2723]"
                        style={{ backgroundColor: col.hex }}
                      />
                      <span className="text-xs text-[#3E2723]">{col.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Accessories */}
            <div>
              <label className="text-xs font-black uppercase tracking-wider text-[#5C341A] flex items-center gap-1.5 mb-2">
                <Crown className="w-3.5 h-3.5 text-[#D97706]" />
                <span>Accesorio</span>
              </label>
              <div className="grid grid-cols-3 gap-2">
                {ACCESSORIES.map((acc) => {
                  const isSelected = accessory === acc.id;
                  return (
                    <button
                      key={acc.id}
                      type="button"
                      onClick={() => {
                        sounds.playCoin();
                        setAccessory(acc.id);
                      }}
                      className={`p-2 rounded-xl flex items-center gap-1.5 border-2 transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-[#FFF3D1] border-[#D97706] text-[#3E2723] font-black'
                          : 'bg-[#F8F0DF] border-[#C8A97E] text-[#5C341A]'
                      }`}
                    >
                      <span className="text-base">{acc.icon}</span>
                      <span className="text-[11px] font-bold truncate">{acc.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Expressions */}
            <div>
              <label className="text-xs font-black uppercase tracking-wider text-[#5C341A] flex items-center gap-1.5 mb-2">
                <Smile className="w-3.5 h-3.5 text-[#2E7D32]" />
                <span>Expresión</span>
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {EXPRESSIONS.map((expr) => {
                  const isSelected = expression === expr.id;
                  return (
                    <button
                      key={expr.id}
                      type="button"
                      onClick={() => {
                        sounds.playCoin();
                        setExpression(expr.id);
                      }}
                      className={`p-2 rounded-xl flex items-center justify-center gap-1.5 border-2 transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-[#2E7D32] text-[#FFFBF2] border-[#1B5E20] font-black'
                          : 'bg-[#F8F0DF] border-[#C8A97E] text-[#5C341A] font-bold'
                      }`}
                    >
                      <span>{expr.icon}</span>
                      <span className="text-xs">{expr.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Actions */}
            <div className="pt-3 border-t border-[#E6D5B8] flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl bg-[#EFE4CE] hover:bg-[#E2D1B3] border-2 border-[#C8A97E] text-[#5C341A] font-extrabold text-xs cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl btn-rpg-forest font-black text-xs cursor-pointer flex items-center gap-1.5"
              >
                {mode === 'create' ? <PlusCircle className="w-4 h-4" /> : <Save className="w-4 h-4" />}
                <span>{mode === 'create' ? '¡Crear Héroe!' : 'Guardar Cambios'}</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
