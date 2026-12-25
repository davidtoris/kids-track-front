'use client';

import React, { useState, useEffect } from 'react';
import { HeroArchetype, HeroAvatarConfig, ChildHero } from '../types';
import { AvatarIllustration } from './AvatarIllustration';
import { sounds } from '../utils/sound';
import { triggerConfetti } from '../utils/confetti';
import { 
  X, 
  Sparkles, 
  Shield, 
  Flame, 
  Wand2, 
  Crown, 
  Glasses, 
  Check, 
  User, 
  Palette, 
  Smile, 
  PlusCircle, 
  Save 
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

const ARCHETYPES: { id: HeroArchetype; name: string; emoji: string; desc: string; defaultTitle: string }[] = [
  {
    id: 'knight',
    name: 'Caballero Dorado',
    emoji: '🛡️',
    desc: 'Fuerte, protector y con escudo inquebrantable.',
    defaultTitle: 'El Caballero Dorado',
  },
  {
    id: 'monster',
    name: 'Dragón Zen',
    emoji: '🐉',
    desc: 'Bondadoso, paciente y lleno de ternura.',
    defaultTitle: 'La Pequeña Dragona Zen',
  },
  {
    id: 'hero',
    name: 'Superhéroe Cósmico',
    emoji: '⚡',
    desc: 'Ágil, veloz y guardián de la galaxia.',
    defaultTitle: 'El Defensor Cósmico',
  },
  {
    id: 'wizard',
    name: 'Mago / Maga Estelar',
    emoji: '🧙',
    desc: 'Sabio, curioso y creador de magia luminosa.',
    defaultTitle: 'La Sabia Hechicera de las Estrellas',
  },
];

const COLORS: { id: string; name: string; bgClass: string; borderClass: string }[] = [
  { id: 'amber', name: 'Ámbar Dorado', bgClass: 'bg-amber-500', borderClass: 'border-amber-400' },
  { id: 'emerald', name: 'Esmeralda Zen', bgClass: 'bg-emerald-500', borderClass: 'border-emerald-400' },
  { id: 'purple', name: 'Púrpura Cósmico', bgClass: 'bg-purple-500', borderClass: 'border-purple-400' },
  { id: 'sky', name: 'Azul Celeste', bgClass: 'bg-sky-500', borderClass: 'border-sky-400' },
  { id: 'rose', name: 'Rubí Fuego', bgClass: 'bg-rose-500', borderClass: 'border-rose-400' },
  { id: 'indigo', name: 'Índigo Místico', bgClass: 'bg-indigo-500', borderClass: 'border-indigo-400' },
];

const ACCESSORIES: { id: HeroAvatarConfig['accessory']; name: string; icon: string }[] = [
  { id: 'crown', name: 'Corona Real', icon: '👑' },
  { id: 'wand', name: 'Varita Mágica', icon: '🪄' },
  { id: 'glasses', name: 'Gafas de Sabio', icon: '👓' },
  { id: 'shield', name: 'Escudo Extra', icon: '🛡️' },
  { id: 'horns', name: 'Cuernos de Fuego', icon: '🐲' },
  { id: 'cape', name: 'Capa Clásica', icon: '🦸' },
];

const EXPRESSIONS: { id: HeroAvatarConfig['expression']; name: string; icon: string }[] = [
  { id: 'happy', name: 'Alegre', icon: '😊' },
  { id: 'determined', name: 'Valiente', icon: '😼' },
  { id: 'celebrating', name: 'Festejando', icon: '🥳' },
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
  const [archetype, setArchetype] = useState<HeroArchetype>('knight');
  const [colorScheme, setColorScheme] = useState<string>('amber');
  const [accessory, setAccessory] = useState<HeroAvatarConfig['accessory']>('crown');
  const [expression, setExpression] = useState<HeroAvatarConfig['expression']>('happy');
  const [error, setError] = useState<string | null>(null);

  // Sync state when opened or heroToEdit changes
  useEffect(() => {
    if (isOpen) {
      if (mode === 'edit' && heroToEdit) {
        setName(heroToEdit.name);
        setTitle(heroToEdit.title);
        setArchetype(heroToEdit.archetype);
        setColorScheme(heroToEdit.avatar?.colorScheme || 'amber');
        setAccessory(heroToEdit.avatar?.accessory || 'crown');
        setExpression(heroToEdit.avatar?.expression || 'determined');
      } else {
        // Default new hero values
        setName('');
        setTitle(ARCHETYPES[0].defaultTitle);
        setArchetype('knight');
        setColorScheme('amber');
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
    if (found && (!title || title.includes('Caballero') || title.includes('Dragona') || title.includes('Cósmico') || title.includes('Hechicera'))) {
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
      },
    });

    onClose();
  };

  const currentAvatarConfig: HeroAvatarConfig = {
    archetype,
    colorScheme,
    accessory,
    expression,
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="w-full max-w-4xl max-h-[92vh] overflow-y-auto glass-panel rounded-3xl border border-indigo-500/40 shadow-2xl flex flex-col relative text-white"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-20 flex items-center justify-between p-4 sm:p-5 border-b border-slate-700/60 bg-slate-900/90 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-amber-500 via-rose-500 to-indigo-600 flex items-center justify-center text-xl shadow-lg shadow-indigo-500/30">
              {mode === 'create' ? '✨' : '🎨'}
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-black text-white flex items-center gap-2">
                {mode === 'create' ? '¡Crea tu Nuevo Héroe!' : `Personalizar Héroe: ${heroToEdit?.name || ''}`}
              </h3>
              <p className="text-xs text-slate-400">
                {mode === 'create' 
                  ? 'Diseña tu personaje, elige su clase y prepárate para subir de nivel.' 
                  : 'Modifica tu nombre, apariencia, accesorios y colores de aventura.'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body with 2 Columns: Live Preview vs Controls */}
        <form onSubmit={handleSave} className="p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* LEFT COLUMN: Live Avatar Stage */}
          <div className="lg:col-span-5 flex flex-col items-center justify-between p-5 rounded-3xl bg-gradient-to-b from-slate-900/90 to-indigo-950/60 border border-indigo-500/30 text-center relative overflow-hidden">
            {/* Ambient Background Light */}
            <div className="absolute -top-12 -right-12 w-44 h-44 rounded-full bg-indigo-500/20 blur-3xl pointer-events-none" />
            <div className="absolute -bottom-12 -left-12 w-44 h-44 rounded-full bg-amber-500/20 blur-3xl pointer-events-none" />

            <div className="w-full space-y-1 relative z-10">
              <span className="text-[11px] font-black uppercase tracking-wider px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 inline-block">
                Vista Previa en Vivo
              </span>
              <h4 className="text-xl font-black text-white truncate max-w-full">
                {name.trim() || 'Tu Héroe'}
              </h4>
              <p className="text-xs text-amber-300 font-semibold italic truncate">
                &quot;{title.trim() || ARCHETYPES.find((a) => a.id === archetype)?.defaultTitle}&quot;
              </p>
            </div>

            {/* Big Graphic */}
            <div className="my-6 relative z-10 flex items-center justify-center">
              <AvatarIllustration avatar={currentAvatarConfig} size="xl" />
            </div>

            {/* Hero Quick Badge */}
            <div className="w-full p-3 rounded-2xl bg-slate-900/80 border border-slate-700/60 text-xs flex items-center justify-around gap-2 relative z-10">
              <div className="flex flex-col items-center">
                <span className="text-slate-400 text-[10px] uppercase font-bold">Nivel Inicial</span>
                <span className="font-black text-amber-400">Nv. {mode === 'edit' && heroToEdit ? heroToEdit.level : 1}</span>
              </div>
              <div className="h-6 w-[1px] bg-slate-700" />
              <div className="flex flex-col items-center">
                <span className="text-slate-400 text-[10px] uppercase font-bold">Escudos</span>
                <span className="font-black text-rose-400">❤️❤️❤️ (3/3)</span>
              </div>
              <div className="h-6 w-[1px] bg-slate-700" />
              <div className="flex flex-col items-center">
                <span className="text-slate-400 text-[10px] uppercase font-bold">Monedas</span>
                <span className="font-black text-amber-300">🪙 {mode === 'edit' && heroToEdit ? heroToEdit.coins : 20}</span>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Customization Controls */}
          <div className="lg:col-span-7 space-y-5">
            {error && (
              <div className="p-3 rounded-xl bg-rose-500/20 border border-rose-500/40 text-rose-300 text-xs font-bold animate-shake">
                ⚠️ {error}
              </div>
            )}

            {/* 1. Name & Title Inputs */}
            <div className="space-y-3">
              <div>
                <label className="text-xs font-black uppercase tracking-wider text-slate-300 flex items-center gap-1.5 mb-1.5">
                  <User className="w-3.5 h-3.5 text-amber-400" />
                  <span>Nombre del Niño / Héroe:</span>
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="ej. Mateo, Sofía, Lucas..."
                  maxLength={18}
                  className="w-full px-4 py-2.5 rounded-2xl bg-slate-900/90 border border-slate-700 focus:border-indigo-500 focus:outline-none text-white font-bold text-sm shadow-inner"
                />
              </div>

              <div>
                <label className="text-xs font-black uppercase tracking-wider text-slate-300 flex items-center gap-1.5 mb-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Título Épico o Apodo:</span>
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="ej. El Caballero de la Luz..."
                  maxLength={35}
                  className="w-full px-4 py-2 rounded-2xl bg-slate-900/90 border border-slate-700 focus:border-indigo-500 focus:outline-none text-white font-semibold text-xs shadow-inner"
                />
              </div>
            </div>

            {/* 2. Archetype / Class Selection */}
            <div>
              <label className="text-xs font-black uppercase tracking-wider text-slate-300 flex items-center gap-1.5 mb-2">
                <Shield className="w-3.5 h-3.5 text-amber-400" />
                <span>Clase o Arquetipo:</span>
              </label>
              <div className="grid grid-cols-2 gap-2.5">
                {ARCHETYPES.map((arch) => {
                  const isSelected = archetype === arch.id;
                  return (
                    <button
                      key={arch.id}
                      type="button"
                      onClick={() => handleArchetypeChange(arch.id)}
                      className={`p-3 rounded-2xl text-left border transition-all cursor-pointer flex flex-col justify-between ${
                        isSelected
                          ? 'bg-indigo-600/30 border-indigo-400 shadow-md shadow-indigo-500/20 ring-2 ring-indigo-400/40'
                          : 'bg-slate-900/60 border-slate-700/80 hover:bg-slate-800'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-2xl">{arch.emoji}</span>
                        {isSelected && <Check className="w-4 h-4 text-indigo-400" />}
                      </div>
                      <div className="mt-2">
                        <span className="text-xs font-black text-white block">{arch.name}</span>
                        <span className="text-[10px] text-slate-400 block line-clamp-1">{arch.desc}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Color Theme Picker */}
            <div>
              <label className="text-xs font-black uppercase tracking-wider text-slate-300 flex items-center gap-1.5 mb-2">
                <Palette className="w-3.5 h-3.5 text-rose-400" />
                <span>Color de Traje y Aura:</span>
              </label>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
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
                      className={`p-2 rounded-xl flex flex-col items-center gap-1.5 border transition-all cursor-pointer ${
                        isSelected 
                          ? 'bg-slate-800 border-white ring-2 ring-white/50 scale-105' 
                          : 'bg-slate-900/60 border-slate-700/70 hover:bg-slate-800'
                      }`}
                    >
                      <div className={`w-6 h-6 rounded-full ${col.bgClass} shadow-md`} />
                      <span className="text-[9px] font-bold text-slate-300 truncate w-full text-center">
                        {col.name.split(' ')[0]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 4. Accessories */}
            <div>
              <label className="text-xs font-black uppercase tracking-wider text-slate-300 flex items-center gap-1.5 mb-2">
                <Crown className="w-3.5 h-3.5 text-amber-400" />
                <span>Accesorio de Héroe:</span>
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
                      className={`p-2 rounded-xl flex items-center gap-2 border transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-amber-500/20 border-amber-400 text-amber-300 shadow-sm'
                          : 'bg-slate-900/60 border-slate-700/70 text-slate-300 hover:bg-slate-800'
                      }`}
                    >
                      <span className="text-lg">{acc.icon}</span>
                      <span className="text-[11px] font-bold truncate">{acc.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 5. Expression */}
            <div>
              <label className="text-xs font-black uppercase tracking-wider text-slate-300 flex items-center gap-1.5 mb-2">
                <Smile className="w-3.5 h-3.5 text-emerald-400" />
                <span>Expresión Facial:</span>
              </label>
              <div className="grid grid-cols-3 gap-2">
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
                      className={`p-2 rounded-xl flex items-center justify-center gap-1.5 border transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300 shadow-sm'
                          : 'bg-slate-900/60 border-slate-700/70 text-slate-300 hover:bg-slate-800'
                      }`}
                    >
                      <span className="text-base">{expr.icon}</span>
                      <span className="text-[11px] font-bold">{expr.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Modal Bottom Action Buttons */}
            <div className="pt-3 border-t border-slate-700/60 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs transition-all cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 via-rose-500 to-indigo-600 hover:opacity-95 text-white font-black text-xs shadow-lg shadow-indigo-500/25 transition-all hover:scale-105 active:scale-95 cursor-pointer flex items-center gap-2"
              >
                {mode === 'create' ? <PlusCircle className="w-4 h-4" /> : <Save className="w-4 h-4" />}
                <span>{mode === 'create' ? '¡Comenzar Gran Aventura!' : 'Guardar Cambios'}</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
