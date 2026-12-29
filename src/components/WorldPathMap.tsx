import React, { useState } from 'react';
import { ChildHero } from '../types';
import { sounds } from '../utils/sound';
import { Play, Lock, MapPin, X, ArrowRight, Shield, CheckCircle2, Compass } from 'lucide-react';

export interface MapNodeAction {
  id: number;
  level: number;
  title: string;
  category: 'all' | 'school' | 'home' | 'emotional' | 'routine';
}

interface WorldPathMapProps {
  hero: ChildHero;
  onPlayCurrentQuest?: () => void;
  onPlayNode?: (node: MapNodeAction) => void;
  onOpenArmory?: () => void;
}

interface MapNode {
  id: number;
  world: 1 | 2;
  level: number;
  title: string;
  category: 'all' | 'school' | 'home' | 'emotional' | 'routine';
  landmark: 'portal' | 'books' | 'chest' | 'mountain';
  rewardDesc: string;
  leftPercent: number;
  topPercent: number;
}

const WORLD_1_NODES: MapNode[] = [
  {
    id: 1,
    world: 1,
    level: 1,
    title: 'Portal de Bienvenida',
    category: 'routine',
    landmark: 'portal',
    rewardDesc: 'Equipo inicial de Aprendiz e Insignia de Brújula',
    leftPercent: 31,
    topPercent: 77,
  },
  {
    id: 2,
    world: 1,
    level: 2,
    title: 'El Valle de los Libros',
    category: 'school',
    landmark: 'books',
    rewardDesc: 'Desbloquea Chaleco de Equipo e Insignia de Farol',
    leftPercent: 64,
    topPercent: 62,
  },
  {
    id: 3,
    world: 1,
    level: 3,
    title: 'Cofre del Tesoro',
    category: 'home',
    landmark: 'chest',
    rewardDesc: 'Evolución Explorador + Cinturón de Equipo Inicial',
    leftPercent: 59,
    topPercent: 38,
  },
  {
    id: 4,
    world: 1,
    level: 4,
    title: 'Cumbres de la Concentración',
    category: 'emotional',
    landmark: 'mountain',
    rewardDesc: 'Domina el Mundo 1 y prepárate para Mundo 2',
    leftPercent: 35,
    topPercent: 24,
  },
];

const WORLD_2_NODES: MapNode[] = [
  {
    id: 5,
    world: 2,
    level: 5,
    title: 'Trono de la Corona Roja',
    category: 'routine',
    landmark: 'portal',
    rewardDesc: 'Acceso al Mundo 2 y desafíos avanzados',
    leftPercent: 31,
    topPercent: 74,
  },
  {
    id: 6,
    world: 2,
    level: 6,
    title: 'Biblioteca del Dragón',
    category: 'school',
    landmark: 'books',
    rewardDesc: 'Evolución a Guerrero / Experto y Pedestal de Piedra',
    leftPercent: 66,
    topPercent: 57,
  },
  {
    id: 7,
    world: 2,
    level: 7,
    title: 'La Forja del Reino',
    category: 'home',
    landmark: 'chest',
    rewardDesc: 'Forja hábitos legendarios en casa',
    leftPercent: 65,
    topPercent: 29,
  },
  {
    id: 8,
    world: 2,
    level: 8,
    title: 'Cumbre del Gólem',
    category: 'all',
    landmark: 'mountain',
    rewardDesc: '¡Victoria Suprema Familiar contra el Gólem!',
    leftPercent: 32,
    topPercent: 16,
  },
];

const ALL_NODES: MapNode[] = [...WORLD_1_NODES, ...WORLD_2_NODES];

const LANDMARK_IMG: Record<MapNode['landmark'], string> = {
  portal: '/art/landmark-portal.png',
  books: '/art/landmark-books.png',
  chest: '/art/landmark-chest.png',
  mountain: '/art/landmark-mountain.png',
};

export const WorldPathMap: React.FC<WorldPathMapProps> = ({
  hero,
  onPlayCurrentQuest,
  onPlayNode,
  onOpenArmory,
}) => {
  const [selectedWorld, setSelectedWorld] = useState<1 | 2>(() => (hero.level >= 5 ? 2 : 1));
  const [selectedNode, setSelectedNode] = useState<MapNode | null>(null);

  const nodes = selectedWorld === 1 ? WORLD_1_NODES : WORLD_2_NODES;

  const globalActiveNode =
    ALL_NODES.find((n) => n.level === hero.level) ??
    [...ALL_NODES].reverse().find((n) => hero.level >= n.level) ??
    WORLD_1_NODES[0];

  const activeNodeId =
    nodes.find((n) => n.level === hero.level)?.id ??
    [...nodes].reverse().find((n) => hero.level >= n.level)?.id;

  const isWorld2 = selectedWorld === 2;

  const handleJumpToActiveNode = () => {
    sounds.playCoin();
    setSelectedWorld(globalActiveNode.world);
    setSelectedNode(globalActiveNode);
  };

  return (
    <div className="wood-frame rounded-2xl p-2 sm:p-2.5 flex flex-col h-[560px] sm:h-[640px] lg:h-full min-h-0 shadow-xl">
      {/* Full-Height Illustrated Watercolor Map Frame */}
      <div className="relative flex-1 min-h-0 w-full rounded-xl overflow-hidden border-2 border-[#7A512E] bg-[#F4E9D2] select-none flex flex-col">
        {/* Top Controls Bar (floats on World 1 sky, sits cleanly above World 2 peaks so nothing overlaps) */}
        <div
          className={
            isWorld2
              ? 'relative z-30 shrink-0 px-3 py-2 flex items-center justify-between gap-2 bg-[#F5EBD6] border-b border-[#D8C39E]'
              : 'absolute top-2.5 left-3 right-3 z-30 flex items-center justify-between gap-2'
          }
        >
          <button
            onClick={onPlayCurrentQuest}
            className="px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-xl btn-rpg-forest font-black text-[11px] sm:text-xs tracking-wide flex items-center justify-center gap-1.5 cursor-pointer shadow-md"
          >
            <Play className="w-3.5 h-3.5 fill-[#FFFBF2]" />
            <span>¡JUGAR MISIÓN DE HOY!</span>
          </button>

          {/* World 1 / World 2 Switcher Pill */}
          <div className="flex items-center p-0.5 rounded-lg bg-[#FDF8EC]/95 border border-[#B89B6E] shadow-sm shrink-0">
            <button
              type="button"
              onClick={() => {
                sounds.playCoin();
                setSelectedWorld(1);
                setSelectedNode(null);
              }}
              className={`px-2 py-1 rounded-md text-[10px] sm:text-[11px] font-black flex items-center gap-1 transition-all cursor-pointer ${
                selectedWorld === 1
                  ? 'bg-[#7A4B2A] text-[#FFFBF2] shadow-xs'
                  : 'text-[#5C341A] hover:bg-[#EFE4CE]'
              }`}
            >
              <MapPin className="w-3 h-3" />
              <span>M1</span>
            </button>
            <button
              type="button"
              onClick={() => {
                sounds.playCoin();
                setSelectedWorld(2);
                setSelectedNode(null);
              }}
              className={`px-2 py-1 rounded-md text-[10px] sm:text-[11px] font-black flex items-center gap-1 transition-all cursor-pointer ${
                selectedWorld === 2
                  ? 'bg-[#7A4B2A] text-[#FFFBF2] shadow-xs'
                  : 'text-[#5C341A] hover:bg-[#EFE4CE]'
              }`}
            >
              <span>M2</span>
            </button>
          </div>
        </div>

        {/* Map Canvas */}
        <div className="relative flex-1 min-h-0 w-full overflow-hidden">
          <img
            src={isWorld2 ? '/art/world-map-2-bg.jpg' : '/art/world-map-bg.jpg'}
            alt={`Mapa ilustrado Mundo ${selectedWorld}`}
            className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none transition-all duration-300"
          />

          {/* Interactive Landmarks */}
          {nodes.map((node) => {
            const isUnlocked = hero.level >= node.level;
            const isCurrent = node.id === activeNodeId;

            if (isWorld2) {
              // World 2 ya trae los castillos, dragón, forja, gólem y etiquetas pintadas en la ilustración:
              // usamos hotspots limpios sobre cada lugar para interactuar sin duplicar sprites ni textos.
              return (
                <div
                  key={node.id}
                  className="absolute flex flex-col items-center -translate-x-1/2 -translate-y-1/2"
                  style={{
                    left: `${node.leftPercent}%`,
                    top: `${node.topPercent}%`,
                    zIndex: isCurrent ? 25 : 15,
                  }}
                >
                  {isCurrent && (
                    <div className="mb-1 flex flex-col items-center animate-bounce pointer-events-none">
                      <span className="text-[10px] sm:text-[11px] font-black px-2 py-0.5 rounded-lg bg-[#FDF8EC] text-[#4E311B] border border-[#B08A5A] shadow-md whitespace-nowrap">
                        ¡Estás aquí!
                      </span>
                      <div className="w-2 h-2 bg-[#FDF8EC] border-r border-b border-[#B08A5A] rotate-45 -mt-1" />
                    </div>
                  )}

                  <button
                    type="button"
                    title={`${node.title} (Nivel ${node.level})`}
                    onClick={() => {
                      sounds.playCoin();
                      setSelectedNode(node);
                    }}
                    className={`w-24 h-20 sm:w-28 sm:h-24 rounded-2xl flex items-center justify-center cursor-pointer transition-all hover:bg-[#FFFBF2]/15 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C67C23] ${
                      selectedNode?.id === node.id ? 'ring-2 ring-[#FDE047] bg-[#FFFBF2]/15' : ''
                    }`}
                  >
                    {!isUnlocked && (
                      <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#6B4423]/90 border-2 border-[#E6C792] flex items-center justify-center shadow-md">
                        <Lock className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#FFF7E0]" />
                      </div>
                    )}
                  </button>
                </div>
              );
            }

            return (
              <div
                key={node.id}
                className="absolute flex flex-col items-center -translate-x-1/2 -translate-y-1/2"
                style={{
                  left: `${node.leftPercent}%`,
                  top: `${node.topPercent}%`,
                  zIndex: isCurrent ? 25 : 15,
                }}
              >
                {isCurrent && (
                  <div className="mb-0.5 flex flex-col items-center animate-bounce pointer-events-none">
                    <span className="text-[10px] sm:text-[11px] font-black px-2 py-0.5 rounded-lg bg-[#FDF8EC] text-[#4E311B] border border-[#B08A5A] shadow-md whitespace-nowrap">
                      ¡Estás aquí!
                    </span>
                    <div className="w-2 h-2 bg-[#FDF8EC] border-r border-b border-[#B08A5A] rotate-45 -mt-1" />
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => {
                    sounds.playCoin();
                    setSelectedNode(node);
                  }}
                  className={`group relative flex flex-col items-center cursor-pointer rounded-2xl p-0.5 transition-transform duration-200 hover:scale-105 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C67C23] ${
                    isCurrent ? 'scale-105' : ''
                  } ${selectedNode?.id === node.id ? 'ring-2 ring-[#C67C23] bg-[#FFFBF2]/20' : ''}`}
                >
                  <div className="relative w-16 h-16 sm:w-20 sm:h-20 xl:w-22 xl:h-22 flex items-center justify-center">
                    <img
                      src={LANDMARK_IMG[node.landmark]}
                      alt={node.title}
                      className={`w-full h-full object-contain drop-shadow-[0_4px_5px_rgba(64,38,16,0.32)] transition-all ${
                        isUnlocked ? '' : 'opacity-80 saturate-50'
                      }`}
                    />
                    {!isUnlocked && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#6B4423]/90 border-2 border-[#E6C792] flex items-center justify-center shadow-md">
                          <Lock className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#FFF7E0]" />
                        </div>
                      </div>
                    )}
                  </div>

                  <span
                    className={`-mt-2 px-2 py-0.5 rounded-full text-[9.5px] sm:text-[10px] font-black border shadow-xs relative z-10 ${
                      isCurrent
                        ? 'bg-[#6F3E1D] text-[#FFF7E0] border-[#E0B36B]'
                        : isUnlocked
                        ? 'bg-[#5B351A] text-[#FFFBF2] border-[#C99F65]'
                        : 'bg-[#7A6146] text-[#F5EAD4] border-[#C8B08E]'
                    }`}
                  >
                    Nv.{node.level}
                  </span>

                  <span className="mt-0.5 px-2 py-0.5 rounded-md bg-[#FDF8EC]/94 border border-[#C8AE82] text-[9.5px] sm:text-[10.5px] font-extrabold text-[#3A2314] shadow-xs whitespace-nowrap max-w-[132px] truncate">
                    {node.title}
                  </span>
                </button>
              </div>
            );
          })}

          {/* Bottom Start Medallion (World 1 only; World 2 already illustrates its own Mundo 2 medallion) */}
          {!isWorld2 && (
            <div
              className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-15 pointer-events-none"
              style={{ left: '49%', top: '91%' }}
            >
              <div className="w-8 h-8 rounded-full bg-gradient-to-b from-[#E0B167] to-[#B07A33] border-2 border-[#5C341A] flex items-center justify-center shadow-md">
                <span className="text-xs">🚩</span>
              </div>
              <span className="mt-0.5 px-2 py-0.2 rounded bg-[#FDF8EC]/92 border border-[#C8AE82] text-[9.5px] font-extrabold text-[#54341B]">
                Inicio
              </span>
            </div>
          )}

          {/* Selected Node Details Scroll Overlay */}
          {selectedNode && (() => {
            const isNodeCompleted = hero.level > selectedNode.level;
            const isNodeCurrent = hero.level === selectedNode.level;
            const isNodeLocked = hero.level < selectedNode.level;
            const levelsNeeded = Math.max(0, selectedNode.level - hero.level);
            const xpRemainingForNext = Math.max(0, (hero.xpToNextLevel || 300) - (hero.currentXp || 0));

            return (
              <div className="absolute bottom-3 left-3 right-3 z-30 p-3 rounded-2xl parchment-panel-strong shadow-xl">
                <div className="flex items-center justify-between gap-2 flex-wrap sm:flex-nowrap">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <img
                      src={LANDMARK_IMG[selectedNode.landmark]}
                      alt={selectedNode.title}
                      className="w-10 h-10 object-contain shrink-0"
                    />
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <h4 className="text-xs font-black text-[#362216] truncate">
                          {selectedNode.title}
                        </h4>
                        <span className="text-[10px] font-black px-1.5 py-0.5 rounded bg-[#EFE4CE] text-[#7A4B2A] border border-[#C8A97E]">
                          Nivel {selectedNode.level}
                        </span>
                        {isNodeCompleted && (
                          <span className="text-[9.5px] font-black px-1.5 py-0.5 rounded-full bg-[#DCECD5] text-[#245323] border border-[#9BC294] inline-flex items-center gap-0.5">
                            <CheckCircle2 className="w-2.5 h-2.5" />
                            Superado
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] font-extrabold mt-0.5 text-[#2E6A32]">
                        {isNodeLocked
                          ? levelsNeeded === 1
                            ? `Te faltan ${xpRemainingForNext} XP para desbloquear este tramo`
                            : `Te faltan ${levelsNeeded} niveles (llega a Nivel ${selectedNode.level})`
                          : selectedNode.rewardDesc}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0 ml-auto">
                    {isNodeCompleted ? (
                      <>
                        {onPlayNode && (
                          <button
                            type="button"
                            onClick={() => {
                              sounds.playCoin();
                              onPlayNode({
                                id: selectedNode.id,
                                level: selectedNode.level,
                                title: selectedNode.title,
                                category: selectedNode.category,
                              });
                              setSelectedNode(null);
                            }}
                            className="px-2.5 py-1.5 rounded-lg bg-[#F5EBD6] hover:bg-[#EAD9B7] border border-[#B89768] text-[#4A2812] font-black text-[10px] cursor-pointer"
                          >
                            Misiones
                          </button>
                        )}
                        {onOpenArmory && (
                          <button
                            type="button"
                            onClick={() => {
                              sounds.playCoin();
                              onOpenArmory();
                              setSelectedNode(null);
                            }}
                            className="px-2.5 py-1.5 rounded-lg btn-rpg-amber font-black text-[10px] flex items-center gap-1 cursor-pointer"
                          >
                            <Shield className="w-3 h-3" />
                            <span>Ver Armería</span>
                          </button>
                        )}
                      </>
                    ) : isNodeCurrent ? (
                      <button
                        type="button"
                        onClick={() => {
                          sounds.playCoin();
                          if (onPlayNode) {
                            onPlayNode({
                              id: selectedNode.id,
                              level: selectedNode.level,
                              title: selectedNode.title,
                              category: selectedNode.category,
                            });
                          } else if (onPlayCurrentQuest) {
                            onPlayCurrentQuest();
                          }
                          setSelectedNode(null);
                        }}
                        className="px-3 py-1.5 rounded-lg btn-rpg-forest font-black text-[10.5px] flex items-center gap-1 cursor-pointer"
                      >
                        <span>Jugar</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    ) : (
                      <>
                        <span className="text-[10px] font-black text-[#7A6142] px-2 py-1 rounded-lg bg-[#EFE4CE] border border-[#C8A97E] flex items-center gap-1">
                          <Lock className="w-3 h-3" />
                          Nv.{selectedNode.level}
                        </span>
                        <button
                          type="button"
                          onClick={handleJumpToActiveNode}
                          className="px-2.5 py-1.5 rounded-lg btn-rpg-wood font-black text-[10px] flex items-center gap-1 cursor-pointer"
                        >
                          <Compass className="w-3 h-3" />
                          <span>Ir al activo</span>
                        </button>
                      </>
                    )}
                    <button
                      type="button"
                      onClick={() => setSelectedNode(null)}
                      className="p-1.5 rounded-lg bg-[#EFE4CE] hover:bg-[#E2D1B3] text-[#5C341A] cursor-pointer"
                      aria-label="Cerrar detalle del lugar"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })()}
        </div>
      </div>
    </div>
  );
};
