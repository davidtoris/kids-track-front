'use client';

import React, { useState } from 'react';
import { ChildHero, EquipmentItem, EquipmentSlot } from '../types';
import { EQUIPMENT_CATALOG, getEquipmentById } from '../data/equipmentData';
import { AvatarIllustration } from './AvatarIllustration';
import { sounds } from '../utils/sound';
import { triggerConfetti } from '../utils/confetti';
import { 
  Shield, 
  Sword, 
  Sparkles, 
  Lock, 
  Check, 
  Flame, 
  ChevronLeft, 
  ChevronRight, 
  Paintbrush,
  Zap
} from 'lucide-react';

interface AvatarArmoryProps {
  hero: ChildHero;
  onUpdateEquipment: (slot: EquipmentSlot, itemId: string) => void;
  onOpenCustomizer: () => void;
}

export const AvatarArmory: React.FC<AvatarArmoryProps> = ({
  hero,
  onUpdateEquipment,
  onOpenCustomizer,
}) => {
  const [selectedSlot, setSelectedSlot] = useState<EquipmentSlot | 'all'>('all');

  const safeAvatar = hero.avatar || {
    archetype: hero.archetype || 'knight',
    colorScheme: 'purple',
    accessory: 'crown',
    expression: 'happy',
    equipment: {},
  };

  const currentEquipment = safeAvatar.equipment || {};

  const handleEquip = (item: EquipmentItem) => {
    if (hero.level < item.requiredLevel) return;

    sounds.playCoin();
    if (item.rarity === 'legendary' || item.rarity === 'epic') {
      sounds.playQuestComplete();
      triggerConfetti({ count: 40, type: 'gold' });
    }

    onUpdateEquipment(item.slot, item.id);
  };

  const filteredItems = selectedSlot === 'all'
    ? EQUIPMENT_CATALOG
    : EQUIPMENT_CATALOG.filter((item) => item.slot === selectedSlot);

  // Active equipped items
  const equippedArmor = getEquipmentById(currentEquipment.armor);
  const equippedHelm = getEquipmentById(currentEquipment.helmet);
  const equippedWeapon = getEquipmentById(currentEquipment.weapon);
  const equippedGloves = getEquipmentById(currentEquipment.gloves);
  const equippedWings = getEquipmentById(currentEquipment.wings);

  return (
    <div className="rounded-3xl bg-slate-950/80 border-2 border-indigo-500/30 p-5 sm:p-6 text-white shadow-2xl relative overflow-hidden backdrop-blur-xl">
      {/* Background Ambient Glows */}
      <div className="absolute -top-16 -right-16 w-60 h-60 rounded-full bg-cyan-500/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-16 -left-16 w-60 h-60 rounded-full bg-purple-500/10 blur-3xl pointer-events-none" />

      {/* Armory Header */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pb-4 border-b border-slate-800/80">
        <div>
          <span className="text-[10px] uppercase font-black tracking-widest px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 inline-flex items-center gap-1">
            <Zap className="w-3 h-3 text-cyan-400" /> Armería de Héroe
          </span>
          <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight mt-1">
            Vestimenta y Equipamiento Épico
          </h2>
          <p className="text-xs text-slate-400">
            Sube de nivel para desbloquear armaduras, espadas de energía y alas holográficas.
          </p>
        </div>

        <button
          onClick={onOpenCustomizer}
          className="flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-indigo-600/30 hover:bg-indigo-600/60 border border-indigo-400/50 text-indigo-200 hover:text-white font-extrabold text-xs transition-all hover:scale-105 cursor-pointer shadow-lg shadow-indigo-500/20"
        >
          <Paintbrush className="w-3.5 h-3.5 text-cyan-300" />
          <span>Editar Rasgos Físicos</span>
        </button>
      </div>

      {/* Main Studio: Center Stage with Surrounding Equipment Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 my-6 items-center">
        {/* LEFT COLUMN: 2 Equipped Slots */}
        <div className="lg:col-span-3 flex flex-row lg:flex-col justify-center gap-3">
          {/* Armor Slot Card */}
          <div className="flex-1 p-3.5 rounded-2xl bg-slate-900/90 border border-slate-700/80 shadow-md text-center flex flex-col items-center justify-between">
            <div className="w-12 h-12 rounded-xl bg-cyan-950/40 border border-cyan-500/30 flex items-center justify-center text-2xl mb-1 shadow-inner">
              {equippedArmor ? equippedArmor.icon : '🥋'}
            </div>
            <span className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Armadura</span>
            <span className="text-xs font-black text-white truncate max-w-full">
              {equippedArmor ? equippedArmor.name : 'Túnica Básica'}
            </span>
            <span className="text-[9px] font-bold text-emerald-400 mt-1 px-2 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-500/30">
              EQUIPADO
            </span>
          </div>

          {/* Helmet Slot Card */}
          <div className="flex-1 p-3.5 rounded-2xl bg-slate-900/90 border border-slate-700/80 shadow-md text-center flex flex-col items-center justify-between">
            <div className="w-12 h-12 rounded-xl bg-purple-950/40 border border-purple-500/30 flex items-center justify-center text-2xl mb-1 shadow-inner">
              {equippedHelm ? equippedHelm.icon : '🥷'}
            </div>
            <span className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Casco / Visor</span>
            <span className="text-xs font-black text-white truncate max-w-full">
              {equippedHelm ? equippedHelm.name : 'Sin Casco'}
            </span>
            <span className="text-[9px] font-bold text-emerald-400 mt-1 px-2 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-500/30">
              EQUIPADO
            </span>
          </div>
        </div>

        {/* CENTER COLUMN: Full Avatar Visual Stage */}
        <div className="lg:col-span-6 flex flex-col items-center justify-center p-6 rounded-3xl bg-gradient-to-b from-slate-900/95 via-indigo-950/40 to-slate-900/95 border-2 border-cyan-500/40 relative shadow-2xl">
          {/* Glowing Aura Ring */}
          <div className="absolute inset-0 rounded-3xl bg-radial from-cyan-500/10 via-transparent to-transparent pointer-events-none" />

          {/* Avatar SVG Illustration */}
          <div className="relative z-10 my-2">
            <AvatarIllustration avatar={safeAvatar} hearts={hero.dailyHearts} size="2xl" />
          </div>

          {/* Hero Name & Rank Tag */}
          <div className="text-center relative z-10 mt-1 space-y-1">
            <h3 className="text-2xl font-black text-white tracking-tight flex items-center justify-center gap-2">
              {hero.name}
            </h3>
            <div className="flex items-center justify-center gap-2">
              <span className="text-xs font-black text-amber-300 px-3 py-0.5 rounded-full bg-amber-500/20 border border-amber-500/30">
                ⭐ Nivel {hero.level}
              </span>
              <span className="text-xs text-cyan-300 font-bold px-3 py-0.5 rounded-full bg-cyan-500/20 border border-cyan-500/30">
                {equippedWeapon ? equippedWeapon.name : 'Daga de Madera'}
              </span>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: 2 Equipped Slots */}
        <div className="lg:col-span-3 flex flex-row lg:flex-col justify-center gap-3">
          {/* Weapon Slot Card */}
          <div className="flex-1 p-3.5 rounded-2xl bg-slate-900/90 border border-slate-700/80 shadow-md text-center flex flex-col items-center justify-between">
            <div className="w-12 h-12 rounded-xl bg-amber-950/40 border border-amber-500/30 flex items-center justify-center text-2xl mb-1 shadow-inner">
              {equippedWeapon ? equippedWeapon.icon : '🗡️'}
            </div>
            <span className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Arma</span>
            <span className="text-xs font-black text-white truncate max-w-full">
              {equippedWeapon ? equippedWeapon.name : 'Daga de Madera'}
            </span>
            <span className="text-[9px] font-bold text-emerald-400 mt-1 px-2 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-500/30">
              EQUIPADO
            </span>
          </div>

          {/* Wings / Cape Slot Card */}
          <div className="flex-1 p-3.5 rounded-2xl bg-slate-900/90 border border-slate-700/80 shadow-md text-center flex flex-col items-center justify-between">
            <div className="w-12 h-12 rounded-xl bg-rose-950/40 border border-rose-500/30 flex items-center justify-center text-2xl mb-1 shadow-inner">
              {equippedWings ? equippedWings.icon : '🪽'}
            </div>
            <span className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Alas / Capa</span>
            <span className="text-xs font-black text-white truncate max-w-full">
              {equippedWings ? equippedWings.name : 'Sin Alas'}
            </span>
            <span className={`text-[9px] font-bold mt-1 px-2 py-0.5 rounded-full border ${
              equippedWings ? 'text-emerald-400 bg-emerald-500/20 border-emerald-500/30' : 'text-slate-500 bg-slate-800 border-slate-700'
            }`}>
              {equippedWings ? 'EQUIPADO' : 'VACÍO'}
            </span>
          </div>
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div className="pt-2">
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none border-b border-slate-800">
          {(
            [
              { id: 'all', label: 'Todos los Ítems', emoji: '✨' },
              { id: 'weapon', label: 'Armas', emoji: '🗡️' },
              { id: 'armor', label: 'Armaduras', emoji: '🛡️' },
              { id: 'helmet', label: 'Cascos & Visores', emoji: '🪖' },
              { id: 'gloves', label: 'Guantes', emoji: '🧤' },
              { id: 'wings', label: 'Alas & Capas', emoji: '🪽' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedSlot(tab.id)}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer whitespace-nowrap ${
                selectedSlot === tab.id
                  ? 'bg-gradient-to-r from-cyan-500 to-indigo-600 text-slate-950 shadow-md shadow-cyan-500/20'
                  : 'bg-slate-900/60 text-slate-400 hover:text-white hover:bg-slate-850 border border-slate-800'
              }`}
            >
              <span>{tab.emoji}</span>
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Catalog Item Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 pt-4">
          {filteredItems.map((item) => {
            const isUnlocked = hero.level >= item.requiredLevel;
            const isEquipped = currentEquipment[item.slot] === item.id;

            return (
              <div
                key={item.id}
                className={`p-3.5 rounded-2xl border transition-all flex flex-col justify-between relative group ${
                  isEquipped
                    ? 'bg-cyan-950/30 border-cyan-400 ring-2 ring-cyan-400/40 shadow-lg shadow-cyan-500/20'
                    : isUnlocked
                    ? 'bg-slate-900/80 border-slate-700/80 hover:border-slate-500 hover:bg-slate-850'
                    : 'bg-slate-950/60 border-slate-800/80 opacity-60'
                }`}
              >
                {/* Rarity Tag */}
                <div className="flex items-center justify-between mb-2">
                  <span
                    className="text-[9px] uppercase font-black px-2 py-0.5 rounded-md"
                    style={{
                      backgroundColor: `${item.color}20`,
                      color: item.color,
                      border: `1px solid ${item.color}40`,
                    }}
                  >
                    {item.rarity}
                  </span>

                  <span className="text-[10px] font-bold text-slate-400">
                    Nv. {item.requiredLevel}
                  </span>
                </div>

                {/* Item Graphic & Name */}
                <div className="text-center my-2">
                  <span className="text-3xl block filter drop-shadow-md">{item.icon}</span>
                  <h4 className="text-xs font-black text-white mt-1 truncate">{item.name}</h4>
                  <p className="text-[10px] text-cyan-300 font-bold mt-0.5">{item.statBonus}</p>
                </div>

                {/* Equip / Locked Button */}
                <div className="mt-3">
                  {isEquipped ? (
                    <button
                      disabled
                      className="w-full py-1.5 rounded-xl bg-cyan-500/20 border border-cyan-400/40 text-cyan-300 font-black text-[10px] flex items-center justify-center gap-1 cursor-default"
                    >
                      <Check className="w-3 h-3 text-cyan-400" />
                      <span>EQUIPADO</span>
                    </button>
                  ) : isUnlocked ? (
                    <button
                      onClick={() => handleEquip(item)}
                      className="w-full py-1.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-slate-950 font-black text-[10px] transition-all hover:scale-102 active:scale-95 cursor-pointer shadow-md shadow-cyan-500/25"
                    >
                      EQUIPAR
                    </button>
                  ) : (
                    <div className="w-full py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-500 font-bold text-[9px] flex items-center justify-center gap-1">
                      <Lock className="w-3 h-3 text-slate-500" />
                      <span>NV. {item.requiredLevel} REQUERIDO</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
