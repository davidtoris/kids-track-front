'use client';

import React, { useState, useRef, useEffect } from 'react';
import { ChildHero } from '../types';
import { sounds } from '../utils/sound';
import { 
  Play, 
  Lock, 
  Star, 
  Sword, 
  Gift, 
  Sparkles,
  MapPin,
  CheckCircle2,
  X,
  ArrowRight
} from 'lucide-react';

interface WorldPathMapProps {
  hero: ChildHero;
  onPlayCurrentQuest?: () => void;
}

interface MapNode {
  id: number;
  level: number;
  title: string;
  type: 'star' | 'sword' | 'chest' | 'boss';
  rewardDesc: string;
  island: 'crystals' | 'trees' | 'ruins' | 'floating';
  xOffsetPercent: number; // 20 to 80 for winding S-curve
}

const MAP_NODES: MapNode[] = [
  {
    id: 1,
    level: 1,
    title: 'Portal de Bienvenida',
    type: 'star',
    rewardDesc: 'Daga de Madera y Túnica de Explorador',
    island: 'trees',
    xOffsetPercent: 28,
  },
  {
    id: 2,
    level: 2,
    title: 'El Valle de los Libros',
    type: 'sword',
    rewardDesc: 'Desbloquea Espada de Acero y Capa',
    island: 'crystals',
    xOffsetPercent: 68,
  },
  {
    id: 3,
    level: 2,
    title: 'Cofre del Tesoro Oculto',
    type: 'chest',
    rewardDesc: '+25 Monedas de Oro 🪙',
    island: 'floating',
    xOffsetPercent: 82,
  },
  {
    id: 4,
    level: 3,
    title: 'Cumbres de la Concentración',
    type: 'star',
    rewardDesc: 'Desbloquea Visor Holográfico Cyber',
    island: 'ruins',
    xOffsetPercent: 50,
  },
  {
    id: 5,
    level: 3,
    title: 'Puente del Orden Diario',
    type: 'sword',
    rewardDesc: 'Desbloquea Guantes de Poder Neón',
    island: 'trees',
    xOffsetPercent: 22,
  },
  {
    id: 6,
    level: 4,
    title: 'Gran Alijo Neón',
    type: 'chest',
    rewardDesc: '+40 Monedas de Oro 🪙',
    island: 'floating',
    xOffsetPercent: 32,
  },
  {
    id: 7,
    level: 4,
    title: 'Santuario del Rayo',
    type: 'sword',
    rewardDesc: 'Desbloquea Sable Láser Neón y Alas Cyber',
    island: 'crystals',
    xOffsetPercent: 72,
  },
  {
    id: 8,
    level: 5,
    title: 'Trono de la Corona Dorada',
    type: 'star',
    rewardDesc: 'Desbloquea Corona del Campeón y Brazales',
    island: 'ruins',
    xOffsetPercent: 78,
  },
  {
    id: 9,
    level: 5,
    title: 'Cofre Místico de la Racha',
    type: 'chest',
    rewardDesc: '+60 Monedas de Oro 🪙',
    island: 'floating',
    xOffsetPercent: 44,
  },
  {
    id: 10,
    level: 6,
    title: 'Guarida del Dragón Dorado',
    type: 'sword',
    rewardDesc: 'Desbloquea Armadura del Dragón y Alas Celestiales',
    island: 'crystals',
    xOffsetPercent: 24,
  },
  {
    id: 11,
    level: 7,
    title: 'La Forja Cósmica',
    type: 'star',
    rewardDesc: 'Desbloquea Espada Cósmica del Infinito',
    island: 'ruins',
    xOffsetPercent: 52,
  },
  {
    id: 12,
    level: 8,
    title: 'El Gólem del Desorden',
    type: 'boss',
    rewardDesc: '¡Victoria Suprema Familiar y Fiesta de Película!',
    island: 'floating',
    xOffsetPercent: 76,
  },
];

const ROW_HEIGHT = 155;
const START_Y = 85;
const TOTAL_HEIGHT = MAP_NODES.length * ROW_HEIGHT + 100;

export const WorldPathMap: React.FC<WorldPathMapProps> = ({
  hero,
  onPlayCurrentQuest,
}) => {
  const [selectedNode, setSelectedNode] = useState<MapNode | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Auto-scroll towards the active level node on mount or hero change
  useEffect(() => {
    const currentNodeIndex = MAP_NODES.findIndex(
      (n, i) => hero.level === n.level && (i === 0 || MAP_NODES[i - 1]?.level !== hero.level)
    );
    if (currentNodeIndex !== -1 && scrollContainerRef.current) {
      const targetY = currentNodeIndex * ROW_HEIGHT - 60;
      scrollContainerRef.current.scrollTo({
        top: Math.max(0, targetY),
        behavior: 'smooth',
      });
    }
  }, [hero.level]);

  const handleNodeClick = (node: MapNode) => {
    sounds.playCoin();
    setSelectedNode(node);
  };

  return (
    <div className="rounded-3xl bg-slate-950 border-2 border-cyan-400/30 p-4 sm:p-5 text-white shadow-[0_0_40px_rgba(34,211,238,0.15)] relative overflow-hidden backdrop-blur-xl flex flex-col h-full max-h-[840px]">
      {/* Cosmic Universe & Landscape Background Artwork */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-70 transition-opacity duration-700 pointer-events-none scale-105"
        style={{ backgroundImage: "url('/cosmic-universe-bg.jpg')" }}
      />

      {/* Soft Ethereal Nebula Gradient Tint (Preserves contrast and button vibrancy) */}
      <div className="absolute inset-0 bg-gradient-to-b from-indigo-950/30 via-slate-950/40 to-slate-950/70 pointer-events-none" />
      
      {/* Glowing Celestial Aurora Ribbons */}
      <div className="absolute -top-24 -left-20 w-80 h-80 rounded-full bg-teal-400/15 blur-3xl pointer-events-none animate-pulse" />
      <div className="absolute top-1/2 -right-20 w-96 h-96 rounded-full bg-purple-500/15 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-20 left-1/3 w-80 h-80 rounded-full bg-cyan-400/10 blur-3xl pointer-events-none" />

      {/* Twinkling Starlight Particles */}
      <div className="absolute top-12 left-6 w-2.5 h-2.5 rounded-full bg-cyan-200 animate-ping opacity-75 pointer-events-none" />
      <div className="absolute top-48 right-10 w-2 h-2 rounded-full bg-pink-300 animate-ping opacity-75 pointer-events-none" />
      <div className="absolute bottom-60 left-12 w-2 h-2 rounded-full bg-amber-200 animate-ping opacity-75 pointer-events-none" />
      <div className="absolute bottom-20 right-16 w-3 h-3 rounded-full bg-purple-200 animate-pulse opacity-60 pointer-events-none" />

      {/* Top Map Control Bar */}
      <div className="relative z-20 flex items-center justify-between gap-3 pb-3 border-b border-cyan-500/20 backdrop-blur-md bg-slate-950/40 -mx-4 -mt-4 p-4 rounded-t-3xl shrink-0">
        <button
          onClick={onPlayCurrentQuest}
          className="flex-1 py-2.5 px-4 rounded-2xl bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 hover:opacity-95 text-slate-950 font-black text-xs sm:text-sm tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-teal-500/30 active:scale-95 transition-all cursor-pointer"
        >
          <Play className="w-4 h-4 fill-slate-950" />
          <span>¡JUGAR MISIÓN DE HOY!</span>
        </button>

        <span className="text-[11px] font-bold px-3 py-1.5 rounded-xl bg-slate-900/80 backdrop-blur-sm border border-cyan-400/40 text-cyan-200 flex items-center gap-1.5 shadow-md">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          Mundo 1
        </span>
      </div>

      {/* Scrollable Map Container */}
      <div 
        ref={scrollContainerRef}
        className="relative z-10 flex-1 overflow-y-auto pr-1 py-4 scrollbar-thin scrollbar-thumb-slate-700"
      >
        <div 
          className="relative w-full"
          style={{ height: `${TOTAL_HEIGHT}px` }}
        >
          {/* ======================================================== */}
          {/* EL CAMINITO (Continuous SVG Winding Path System)          */}
          {/* ======================================================== */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none z-0"
            viewBox={`0 0 1000 ${TOTAL_HEIGHT}`}
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="pathUnlockedGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#06b6d4" />
                <stop offset="50%" stopColor="#6366f1" />
                <stop offset="100%" stopColor="#a855f7" />
              </linearGradient>

              <linearGradient id="pathGlowGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#818cf8" stopOpacity="0.9" />
              </linearGradient>

              <filter id="neonPathGlow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="6" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>

            {/* Connecting S-Curve Segments between Nodes */}
            {MAP_NODES.slice(0, -1).map((node, i) => {
              const nextNode = MAP_NODES[i + 1];
              const x1 = node.xOffsetPercent * 10;
              const y1 = i * ROW_HEIGHT + START_Y;
              const x2 = nextNode.xOffsetPercent * 10;
              const y2 = (i + 1) * ROW_HEIGHT + START_Y;
              const midY = (y1 + y2) / 2;

              const pathD = `M ${x1} ${y1} C ${x1} ${midY}, ${x2} ${midY}, ${x2} ${y2}`;
              const isSegmentUnlocked = hero.level >= nextNode.level;

              return (
                <g key={`path-segment-${node.id}-${nextNode.id}`}>
                  {/* Layer 1: Road Bed / Deep Ground Trench Shadow */}
                  <path
                    d={pathD}
                    fill="none"
                    stroke="#020617"
                    strokeWidth="38"
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                    opacity="0.95"
                  />

                  {/* Layer 2: Outer Road Embankment / Border */}
                  <path
                    d={pathD}
                    fill="none"
                    stroke={isSegmentUnlocked ? '#0284c7' : '#1e293b'}
                    strokeWidth="26"
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                    opacity={isSegmentUnlocked ? 0.9 : 0.5}
                  />

                  {/* Layer 3: Main Road Surface / Glowing Neon Highway */}
                  <path
                    d={pathD}
                    fill="none"
                    stroke={isSegmentUnlocked ? 'url(#pathGlowGrad)' : '#334155'}
                    strokeWidth="16"
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                    filter={isSegmentUnlocked ? 'url(#neonPathGlow)' : undefined}
                    opacity={isSegmentUnlocked ? 1 : 0.4}
                  />

                  {/* Layer 4: Inner Core Energy Line */}
                  <path
                    d={pathD}
                    fill="none"
                    stroke={isSegmentUnlocked ? '#ffffff' : '#64748b'}
                    strokeWidth="6"
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                    opacity={isSegmentUnlocked ? 0.85 : 0.3}
                  />

                  {/* Layer 5: Stepping Stones / Dotted Yellow Footprints */}
                  <path
                    d={pathD}
                    fill="none"
                    stroke={isSegmentUnlocked ? '#fef08a' : '#94a3b8'}
                    strokeWidth="4"
                    strokeDasharray="4 14"
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                    opacity={isSegmentUnlocked ? 1 : 0.4}
                  />
                </g>
              );
            })}
          </svg>

          {/* ======================================================== */}
          {/* LEVEL NODES ON TOP OF THE ROAD                           */}
          {/* ======================================================== */}
          {MAP_NODES.map((node, index) => {
            const isUnlocked = hero.level >= node.level;
            const isCurrent = hero.level === node.level && (index === 0 || MAP_NODES[index - 1]?.level !== hero.level);
            const posY = index * ROW_HEIGHT + START_Y;

            return (
              <div
                key={node.id}
                className="absolute flex flex-col items-center select-none"
                style={{
                  left: `${node.xOffsetPercent}%`,
                  top: `${posY}px`,
                  transform: 'translate(-50%, -50%)',
                  zIndex: isCurrent ? 25 : 10,
                }}
              >
                {/* 3D Floating Island Pedestal Platform Under Node */}
                <div className="absolute -bottom-3 w-28 h-9 rounded-full bg-slate-900/90 border-2 border-slate-700 shadow-2xl flex items-center justify-center pointer-events-none transform scale-y-75">
                  <div className="w-24 h-5 rounded-full bg-slate-800/80 border border-cyan-500/20 shadow-inner" />
                </div>

                {/* Island Decorations Flanking Node */}
                <div className="absolute -left-7 top-1/2 -translate-y-1/2 pointer-events-none opacity-60 text-lg">
                  {node.island === 'trees' && '🌲'}
                  {node.island === 'crystals' && '💎'}
                  {node.island === 'ruins' && '🏛️'}
                  {node.island === 'floating' && '☁️'}
                </div>
                <div className="absolute -right-7 top-1/2 -translate-y-1/2 pointer-events-none opacity-60 text-lg">
                  {node.island === 'trees' && '⛰️'}
                  {node.island === 'crystals' && '✨'}
                  {node.island === 'ruins' && '⭐'}
                  {node.island === 'floating' && '🏰'}
                </div>

                {/* Hero Position Flag Marker on Current Node */}
                {isCurrent && (
                  <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 flex flex-col items-center animate-bounce z-30 pointer-events-none">
                    <span className="text-[11px] font-black px-2.5 py-0.5 rounded-full bg-cyan-400 text-slate-950 shadow-lg shadow-cyan-400/50 whitespace-nowrap border border-cyan-200">
                      ¡Estás aquí! 📍
                    </span>
                    <div className="w-2.5 h-2.5 bg-cyan-400 rotate-45 -mt-1 shadow" />
                  </div>
                )}

                {/* Node Circle Button */}
                <button
                  onClick={() => handleNodeClick(node)}
                  className={`w-16 h-16 sm:w-18 sm:h-18 rounded-3xl flex items-center justify-center transition-all duration-300 transform active:scale-95 cursor-pointer border-3 relative shadow-2xl ${
                    isCurrent
                      ? 'bg-gradient-to-tr from-cyan-500 via-indigo-600 to-purple-600 border-cyan-300 ring-4 ring-cyan-400/40 shadow-cyan-500/50 scale-110 animate-pulse'
                      : isUnlocked
                      ? node.type === 'chest'
                        ? 'bg-gradient-to-tr from-amber-600 to-yellow-400 border-yellow-300 shadow-amber-500/40 hover:scale-105'
                        : node.type === 'boss'
                        ? 'bg-gradient-to-tr from-purple-800 to-rose-600 border-rose-400 shadow-rose-500/40 hover:scale-105'
                        : 'bg-gradient-to-tr from-indigo-700 to-purple-600 border-purple-300 shadow-purple-500/30 hover:scale-105'
                      : 'bg-slate-900 border-slate-700/60 opacity-60 grayscale'
                  }`}
                >
                  {/* Inner Node Icon */}
                  {isUnlocked ? (
                    node.type === 'star' ? (
                      <Star className="w-8 h-8 fill-yellow-300 text-yellow-300 drop-shadow" />
                    ) : node.type === 'sword' ? (
                      <Sword className="w-8 h-8 text-cyan-200 drop-shadow" />
                    ) : node.type === 'chest' ? (
                      <Gift className="w-8 h-8 text-yellow-100 drop-shadow animate-bounce" />
                    ) : (
                      <span className="text-3xl">👾</span>
                    )
                  ) : (
                    <div className="flex flex-col items-center">
                      <Lock className="w-6 h-6 text-slate-400" />
                      <span className="text-[9px] font-black text-slate-400 mt-0.5">Nv.{node.level}</span>
                    </div>
                  )}

                  {/* Level Number Pill Bottom */}
                  <span className="absolute -bottom-2.5 px-2 py-0.5 rounded-full text-[9px] font-black bg-slate-950 border border-slate-700 text-slate-300 shadow-md">
                    Nv.{node.level}
                  </span>
                </button>

                {/* Subtitle Under Node */}
                <span className="mt-3.5 text-[10px] font-bold text-slate-300/80 text-center max-w-[110px] truncate drop-shadow">
                  {node.title}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Selected Node Details Popup Card */}
      {selectedNode && (
        <div className="relative z-30 p-3.5 rounded-2xl bg-slate-900/95 border border-cyan-500/40 shadow-2xl mt-3 animate-in zoom-in-95 duration-200 shrink-0 backdrop-blur-md">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span className="text-2xl">
                {selectedNode.type === 'star' ? '⭐' : selectedNode.type === 'sword' ? '⚔️' : selectedNode.type === 'chest' ? '🎁' : '👾'}
              </span>
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="text-xs font-black text-white">{selectedNode.title}</h4>
                  <span className="text-[9px] font-black px-1.5 py-0.5 rounded bg-slate-800 text-cyan-300 border border-cyan-500/30">
                    Nivel {selectedNode.level}
                  </span>
                </div>
                <p className="text-[11px] text-cyan-300 font-bold">{selectedNode.rewardDesc}</p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {hero.level >= selectedNode.level ? (
                <button
                  onClick={() => {
                    setSelectedNode(null);
                    if (onPlayCurrentQuest) onPlayCurrentQuest();
                  }}
                  className="px-2.5 py-1.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black text-[10px] flex items-center gap-1 cursor-pointer shadow-md"
                >
                  <span>Misión</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              ) : (
                <span className="text-[10px] font-black text-slate-400 px-2 py-1 rounded-lg bg-slate-800 border border-slate-700 flex items-center gap-1">
                  <Lock className="w-3 h-3" />
                  Bloqueado
                </span>
              )}
              <button
                onClick={() => setSelectedNode(null)}
                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
