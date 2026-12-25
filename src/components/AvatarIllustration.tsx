'use client';

import React from 'react';
import { HeroAvatarConfig } from '../types';

interface AvatarIllustrationProps {
  avatar: HeroAvatarConfig;
  hearts?: number; // 0 to 3, affects aura/expression if desired
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl';
}

const COLOR_MAP: Record<string, { primary: string; secondary: string; glow: string; dark: string; light: string }> = {
  amber: { primary: '#f59e0b', secondary: '#fbbf24', glow: '#fde047', dark: '#78350f', light: '#fef3c7' },
  emerald: { primary: '#10b981', secondary: '#34d399', glow: '#6ee7b7', dark: '#064e3b', light: '#d1fae5' },
  purple: { primary: '#8b5cf6', secondary: '#a78bfa', glow: '#c4b5fd', dark: '#4c1d95', light: '#ede9fe' },
  sky: { primary: '#0ea5e9', secondary: '#38bdf8', glow: '#7dd3fc', dark: '#0369a1', light: '#e0f2fe' },
  rose: { primary: '#f43f5e', secondary: '#fb7185', glow: '#fda4af', dark: '#881337', light: '#ffe4e6' },
  indigo: { primary: '#6366f1', secondary: '#818cf8', glow: '#a5b4fc', dark: '#312e81', light: '#e0e7ff' },
};

export const AvatarIllustration: React.FC<AvatarIllustrationProps> = ({
  avatar,
  hearts = 3,
  className = '',
  size = 'lg',
}) => {
  const { archetype = 'knight', colorScheme = 'amber', accessory, expression = 'happy', equipment } = avatar || {};
  const colors = COLOR_MAP[colorScheme] || COLOR_MAP.amber;

  const sizeClasses = {
    sm: 'w-16 h-16',
    md: 'w-24 h-24',
    lg: 'w-36 h-36',
    xl: 'w-48 h-48',
    '2xl': 'w-64 h-64 sm:w-80 sm:h-80',
  }[size];

  // ========================================================
  // 1. RENDER WINGS / CAPE / TAIL (BEHIND CHARACTER)
  // ========================================================
  const renderBackLayer = () => {
    return (
      <g>
        {/* Dragon Tail (Archetype: monster) */}
        {archetype === 'monster' && (
          <g>
            <path
              d="M 64 126 Q 24 134 22 108 Q 20 92 34 96 Q 42 98 38 112 Q 40 122 62 130 Z"
              fill={colors.secondary}
              stroke={colors.dark}
              strokeWidth="1.5"
            />
            {/* Dragon Tail Spikes / Flame Tip */}
            <polygon points="22,102 12,94 20,110" fill="#f59e0b" />
            <polygon points="30,116 22,112 28,122" fill="#f59e0b" />
          </g>
        )}

        {/* Equipped Cyber Wings */}
        {equipment?.wings === 'wings-cyber' ? (
          <g className="animate-pulse">
            <path d="M 50 75 Q 10 30 18 10 Q 32 30 52 58 Z" fill="#00f0ff" opacity="0.9" />
            <path d="M 46 80 Q 2 50 10 32 Q 28 50 48 68 Z" fill="#bd00ff" opacity="0.85" />
            <path d="M 44 88 Q 8 72 16 60 Q 30 72 45 80 Z" fill="#00f0ff" opacity="0.75" />
            <path d="M 110 75 Q 150 30 142 10 Q 128 30 108 58 Z" fill="#00f0ff" opacity="0.9" />
            <path d="M 114 80 Q 158 50 150 32 Q 132 50 112 68 Z" fill="#bd00ff" opacity="0.85" />
            <path d="M 116 88 Q 152 72 144 60 Q 130 72 115 80 Z" fill="#00f0ff" opacity="0.75" />
            <circle cx="80" cy="78" r="14" fill="#00f0ff" opacity="0.4" className="animate-ping" />
          </g>
        ) : equipment?.wings === 'wings-celestial' ? (
          <g className="animate-pulse">
            <path d="M 52 75 Q 5 20 22 5 Q 38 25 54 58 Z" fill="#fde047" opacity="0.9" stroke="#f59e0b" strokeWidth="1.5" />
            <path d="M 48 82 Q 0 45 15 28 Q 32 48 50 70 Z" fill="#fbbf24" opacity="0.85" />
            <path d="M 108 75 Q 155 20 138 5 Q 122 25 106 58 Z" fill="#fde047" opacity="0.9" stroke="#f59e0b" strokeWidth="1.5" />
            <path d="M 112 82 Q 160 45 145 28 Q 128 48 110 70 Z" fill="#fbbf24" opacity="0.85" />
          </g>
        ) : equipment?.wings === 'wings-cape' || accessory === 'cape' ? (
          /* Classic Superhero / Knight Cape */
          <path
            d="M 44 72 Q 16 142 32 154 Q 80 146 128 154 Q 144 142 116 72 Z"
            fill="#e11d48"
            stroke="#9f1239"
            strokeWidth="2"
          />
        ) : archetype === 'monster' ? (
          /* Default Cute Dragon Wings */
          <g opacity="0.95">
            <path d="M 52 76 Q 16 46 26 32 Q 38 48 48 58 Q 32 64 50 78 Z" fill={colors.secondary} stroke={colors.dark} strokeWidth="1.5" />
            <path d="M 108 76 Q 144 46 134 32 Q 122 48 112 58 Q 128 64 110 78 Z" fill={colors.secondary} stroke={colors.dark} strokeWidth="1.5" />
          </g>
        ) : null}
      </g>
    );
  };

  // ========================================================
  // 2. RENDER LEGS & FEET
  // ========================================================
  const renderLegs = () => {
    if (archetype === 'monster') {
      return (
        <g>
          {/* Dragon Paws */}
          <rect x="62" y="132" width="14" height="20" rx="5" fill={colors.secondary} stroke={colors.dark} strokeWidth="1.5" />
          <rect x="84" y="132" width="14" height="20" rx="5" fill={colors.secondary} stroke={colors.dark} strokeWidth="1.5" />
          {/* Little Claws */}
          <polygon points="62,152 65,148 68,152" fill="#fef08a" />
          <polygon points="68,152 71,148 74,152" fill="#fef08a" />
          <polygon points="84,152 87,148 90,152" fill="#fef08a" />
          <polygon points="90,152 93,148 96,152" fill="#fef08a" />
        </g>
      );
    }

    return (
      <g>
        {/* Hero Boots */}
        <rect x="62" y="132" width="14" height="22" rx="4" fill="#0f172a" stroke={colors.secondary} strokeWidth="1.5" />
        <rect x="84" y="132" width="14" height="22" rx="4" fill="#0f172a" stroke={colors.secondary} strokeWidth="1.5" />
        <line x1="62" y1="140" x2="76" y2="140" stroke={colors.primary} strokeWidth="1.5" />
        <line x1="84" y1="140" x2="98" y2="140" stroke={colors.primary} strokeWidth="1.5" />
      </g>
    );
  };

  // ========================================================
  // 3. RENDER TORSO / ARMOR
  // ========================================================
  const renderTorso = () => {
    // 3A. Equipped Armor Overrides
    if (equipment?.armor === 'armor-cyber') {
      return (
        <g>
          <path d="M 50 74 Q 80 80 110 74 L 104 135 Q 80 144 56 135 Z" fill="#0b0e1e" stroke="#00f0ff" strokeWidth="2.5" />
          <path d="M 80 84 L 80 118" stroke="#00f0ff" strokeWidth="3" />
          <path d="M 64 88 L 74 98 L 74 122" stroke="#bd00ff" strokeWidth="2" fill="none" />
          <path d="M 96 88 L 86 98 L 86 122" stroke="#bd00ff" strokeWidth="2" fill="none" />
          <circle cx="80" cy="98" r="8" fill="#00f0ff" opacity="0.4" className="animate-ping" />
          <circle cx="80" cy="98" r="6" fill="#00f0ff" stroke="#ffffff" strokeWidth="1.5" />
        </g>
      );
    }
    if (equipment?.armor === 'armor-dragon') {
      return (
        <g>
          <path d="M 50 74 Q 80 80 110 74 L 104 135 Q 80 144 56 135 Z" fill="#1e293b" stroke="#fbbf24" strokeWidth="3" />
          <polygon points="80,84 92,100 80,122 68,100" fill="#f59e0b" stroke="#fbbf24" strokeWidth="1" />
          <circle cx="80" cy="100" r="5" fill="#ef4444" />
        </g>
      );
    }
    if (equipment?.armor === 'armor-iron') {
      return (
        <g>
          <path d="M 50 74 Q 80 80 110 74 L 104 135 Q 80 144 56 135 Z" fill="#475569" stroke="#94a3b8" strokeWidth="2.5" />
          <polygon points="80,90 88,102 78,114 72,102" fill="#38bdf8" />
        </g>
      );
    }

    // 3B. Archetype-Specific Torsos
    if (archetype === 'monster') {
      // Dragon Zen Belly & Body
      return (
        <g>
          <path d="M 50 74 Q 80 80 110 74 L 104 135 Q 80 145 56 135 Z" fill={colors.primary} stroke={colors.dark} strokeWidth="2" />
          {/* Light Scaled Belly Plate */}
          <ellipse cx="80" cy="108" rx="16" ry="24" fill={colors.light} stroke={colors.secondary} strokeWidth="1.5" />
          <line x1="68" y1="98" x2="92" y2="98" stroke={colors.secondary} strokeWidth="1.5" />
          <line x1="66" y1="108" x2="94" y2="108" stroke={colors.secondary} strokeWidth="1.5" />
          <line x1="69" y1="118" x2="91" y2="118" stroke={colors.secondary} strokeWidth="1.5" />
        </g>
      );
    }

    if (archetype === 'wizard') {
      // Starry Wizard Robe
      return (
        <g>
          <path d="M 50 74 Q 80 80 110 74 L 105 136 Q 80 144 55 136 Z" fill="#312e81" stroke="#818cf8" strokeWidth="2" />
          {/* Golden Robe Cord & Collar */}
          <polygon points="80,96 66,75 94,75" fill="#818cf8" opacity="0.8" />
          <line x1="60" y1="118" x2="100" y2="118" stroke="#fbbf24" strokeWidth="2.5" />
          <circle cx="80" cy="118" r="4" fill="#f59e0b" />
          {/* Robe Stars */}
          <circle cx="72" cy="98" r="2.5" fill="#fbbf24" />
          <circle cx="88" cy="104" r="2" fill="#38bdf8" />
          <circle cx="74" cy="128" r="2" fill="#f43f5e" />
          <circle cx="88" cy="126" r="2.5" fill="#fbbf24" />
        </g>
      );
    }

    if (archetype === 'knight') {
      // Golden / Steel Knight Breastplate
      return (
        <g>
          <path d="M 50 74 Q 80 80 110 74 L 104 135 Q 80 144 56 135 Z" fill="#334155" stroke="#94a3b8" strokeWidth="2.5" />
          {/* Golden Knight Crest */}
          <path d="M 64 78 L 96 78 L 92 110 L 80 122 L 68 110 Z" fill="#fbbf24" stroke="#d97706" strokeWidth="1.5" />
          {/* Red Crest Insignia Cross */}
          <polygon points="80,84 86,92 80,104 74,92" fill="#ef4444" />
          <circle cx="80" cy="94" r="2.5" fill="#ffffff" />
          {/* Shoulder Armor Pads */}
          <ellipse cx="50" cy="78" rx="8" ry="6" fill="#475569" stroke="#94a3b8" strokeWidth="1.5" />
          <ellipse cx="110" cy="78" rx="8" ry="6" fill="#475569" stroke="#94a3b8" strokeWidth="1.5" />
        </g>
      );
    }

    // Default: Cosmic Superhero Suit (Hero)
    return (
      <g>
        <path d="M 52 75 Q 80 81 108 75 L 102 135 Q 80 142 58 135 Z" fill="#1e1b4b" stroke={colors.secondary} strokeWidth="2" />
        {/* Superhero Lightning Bolt Emblem */}
        <polygon points="80,84 72,102 82,102 78,118 90,98 80,98" fill="#fde047" className="drop-shadow-[0_0_6px_#fde047]" />
      </g>
    );
  };

  // ========================================================
  // 4. RENDER HEAD, EYES & EXPRESSION
  // ========================================================
  const renderHeadAndFace = () => {
    // If full helmet is equipped, full helmet handles the face
    if (equipment?.helmet === 'helm-steel') {
      return null;
    }

    // 4A. Dragon Head
    if (archetype === 'monster') {
      return (
        <g>
          {/* Dragon Horns on Head */}
          <path d="M 60 38 Q 44 14 52 6 Q 62 14 66 32 Z" fill="#fbbf24" stroke="#d97706" strokeWidth="1.5" />
          <path d="M 100 38 Q 116 14 108 6 Q 98 14 94 32 Z" fill="#fbbf24" stroke="#d97706" strokeWidth="1.5" />

          {/* Dragon Head Oval */}
          <ellipse cx="80" cy="52" rx="28" ry="25" fill={colors.primary} stroke={colors.dark} strokeWidth="2" />

          {/* Dragon Snout */}
          <ellipse cx="80" cy="60" rx="15" ry="11" fill={colors.light} stroke={colors.secondary} strokeWidth="1.5" />
          {/* Nostrils */}
          <circle cx="76" cy="58" r="1.5" fill={colors.dark} />
          <circle cx="84" cy="58" r="1.5" fill={colors.dark} />

          {/* Expression Mouth */}
          {expression === 'celebrating' ? (
            <path d="M 74 62 Q 80 70 86 62 Z" fill="#ef4444" stroke={colors.dark} strokeWidth="1" />
          ) : expression === 'determined' ? (
            <path d="M 75 64 Q 82 66 86 62" stroke={colors.dark} strokeWidth="2" strokeLinecap="round" fill="none" />
          ) : (
            <path d="M 74 62 Q 80 67 86 62" stroke={colors.dark} strokeWidth="2" strokeLinecap="round" fill="none" />
          )}

          {/* Expression Eyes */}
          {expression === 'celebrating' ? (
            <g>
              <path d="M 66 49 Q 71 43 76 49" stroke={colors.dark} strokeWidth="2.5" strokeLinecap="round" fill="none" />
              <path d="M 84 49 Q 89 43 94 49" stroke={colors.dark} strokeWidth="2.5" strokeLinecap="round" fill="none" />
            </g>
          ) : expression === 'determined' ? (
            <g>
              <line x1="64" y1="44" x2="75" y2="47" stroke={colors.dark} strokeWidth="2.5" strokeLinecap="round" />
              <line x1="96" y1="44" x2="85" y2="47" stroke={colors.dark} strokeWidth="2.5" strokeLinecap="round" />
              <circle cx="70" cy="50" r="4.5" fill={colors.dark} />
              <circle cx="68" cy="48" r="1.5" fill="#ffffff" />
              <circle cx="90" cy="50" r="4.5" fill={colors.dark} />
              <circle cx="88" cy="48" r="1.5" fill="#ffffff" />
            </g>
          ) : (
            /* Happy big dragon eyes */
            <g>
              <circle cx="70" cy="48" r="5" fill={colors.dark} />
              <circle cx="68" cy="46" r="2" fill="#ffffff" />
              <circle cx="90" cy="48" r="5" fill={colors.dark} />
              <circle cx="88" cy="46" r="2" fill="#ffffff" />
              {/* Cute Cheek Blush */}
              <ellipse cx="60" cy="54" rx="4" ry="2.5" fill="#f43f5e" opacity="0.4" />
              <ellipse cx="100" cy="54" rx="4" ry="2.5" fill="#f43f5e" opacity="0.4" />
            </g>
          )}
        </g>
      );
    }

    // 4B. Human Face (Wizard, Knight, Hero)
    return (
      <g>
        {/* Skin Head */}
        <circle cx="80" cy="52" r="27" fill="#fed7aa" />

        {/* Hair Styles by Archetype */}
        {archetype === 'wizard' ? (
          /* Wizard Mystical Long Hair */
          <path d="M 53 48 Q 80 18 107 48 Q 108 66 102 74 Q 80 68 58 74 Q 52 66 53 48 Z" fill="#4338ca" />
        ) : archetype === 'knight' ? (
          /* Knight Heroic Brown Cut */
          <path d="M 53 48 Q 80 20 107 48 Q 100 28 80 26 Q 60 28 53 48 Z" fill="#78350f" />
        ) : (
          /* Cosmic Hero Dark Hair */
          <path d="M 53 48 Q 80 20 107 48 Q 100 32 80 30 Q 60 32 53 48 Z" fill="#1e1b4b" />
        )}

        {/* Headband for Hero */}
        {archetype === 'hero' && (
          <path d="M 53 46 Q 80 38 107 46 L 106 52 Q 80 44 54 52 Z" fill={colors.primary} />
        )}

        {/* Knight Golden Circlet */}
        {archetype === 'knight' && !equipment?.helmet && (
          <path d="M 52 45 Q 80 39 108 45 L 107 50 Q 80 44 53 50 Z" fill="#fbbf24" stroke="#d97706" strokeWidth="1" />
        )}

        {/* Wizard Pointy Hat */}
        {archetype === 'wizard' && !equipment?.helmet && (
          <g>
            <ellipse cx="80" cy="38" rx="36" ry="8" fill="#1e1b4b" stroke="#818cf8" strokeWidth="1.5" />
            <path d="M 54 37 Q 80 2 104 22 L 96 37 Z" fill="#312e81" stroke="#818cf8" strokeWidth="1.5" />
            <rect x="74" y="32" width="12" height="6" fill="#fbbf24" rx="1" />
            <circle cx="104" cy="22" r="3.5" fill="#fde047" className="animate-pulse" />
          </g>
        )}

        {/* Expression: Eyes and Eyebrows */}
        {expression === 'celebrating' ? (
          <g>
            {/* Joyful Arch Eyes */}
            <path d="M 65 52 Q 70 45 75 52" stroke="#0f172a" strokeWidth="3" strokeLinecap="round" fill="none" />
            <path d="M 85 52 Q 90 45 95 52" stroke="#0f172a" strokeWidth="3" strokeLinecap="round" fill="none" />
            {/* Big Open Laughing Mouth */}
            <path d="M 72 61 Q 80 72 88 61 Z" fill="#e11d48" stroke="#9f1239" strokeWidth="1.5" />
            <ellipse cx="80" cy="65" rx="4" ry="2" fill="#fda4af" />
            <ellipse cx="62" cy="56" rx="5" ry="3" fill="#fb7185" opacity="0.5" />
            <ellipse cx="98" cy="56" rx="5" ry="3" fill="#fb7185" opacity="0.5" />
          </g>
        ) : expression === 'determined' ? (
          <g>
            {/* Intense Eyebrows */}
            <line x1="64" y1="44" x2="75" y2="47" stroke="#0f172a" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="96" y1="44" x2="85" y2="47" stroke="#0f172a" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="70" cy="52" r="4.5" fill="#0f172a" />
            <circle cx="68" cy="50" r="1.5" fill="#ffffff" />
            <circle cx="90" cy="52" r="4.5" fill="#0f172a" />
            <circle cx="88" cy="50" r="1.5" fill="#ffffff" />
            {/* Confident Smirk */}
            <path d="M 75 64 Q 82 66 87 61" stroke="#0f172a" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          </g>
        ) : (
          /* Happy Smile */
          <g>
            <circle cx="70" cy="52" r="4.5" fill="#0f172a" />
            <circle cx="68" cy="50" r="1.5" fill="#ffffff" />
            <circle cx="90" cy="52" r="4.5" fill="#0f172a" />
            <circle cx="88" cy="50" r="1.5" fill="#ffffff" />
            <path d="M 74 63 Q 80 69 86 63" stroke="#0f172a" strokeWidth="2" strokeLinecap="round" fill="none" />
            <ellipse cx="64" cy="58" rx="4" ry="2" fill="#f43f5e" opacity="0.3" />
            <ellipse cx="96" cy="58" rx="4" ry="2" fill="#f43f5e" opacity="0.3" />
          </g>
        )}
      </g>
    );
  };

  // ========================================================
  // 5. RENDER ACCESSORY (CROWN, GLASSES, HORNS, SHIELD, WAND)
  // ========================================================
  const renderAccessory = () => {
    return (
      <g>
        {/* Crown (accessory === 'crown' or equipment helm-crown) */}
        {(accessory === 'crown' || equipment?.helmet === 'helm-crown') && (
          <g className="animate-bounce">
            <polygon points="62,26 66,10 73,18 80,6 87,18 94,10 98,26" fill="#fbbf24" stroke="#d97706" strokeWidth="1.5" />
            <circle cx="80" cy="11" r="2.5" fill="#ef4444" />
            <circle cx="66" cy="14" r="2" fill="#3b82f6" />
            <circle cx="94" cy="14" r="2" fill="#10b981" />
          </g>
        )}

        {/* Glasses (accessory === 'glasses') */}
        {accessory === 'glasses' && (
          <g>
            <circle cx="70" cy="51" r="8" fill="none" stroke="#38bdf8" strokeWidth="2" />
            <circle cx="90" cy="51" r="8" fill="none" stroke="#38bdf8" strokeWidth="2" />
            <line x1="78" y1="51" x2="82" y2="51" stroke="#38bdf8" strokeWidth="2" />
            <line x1="66" y1="48" x2="72" y2="48" stroke="#ffffff" strokeWidth="1.5" opacity="0.8" />
            <line x1="86" y1="48" x2="92" y2="48" stroke="#ffffff" strokeWidth="1.5" opacity="0.8" />
          </g>
        )}

        {/* Horns (accessory === 'horns') */}
        {accessory === 'horns' && (
          <g className="animate-pulse">
            <path d="M 58 34 Q 40 10 46 2 Q 58 10 64 28 Z" fill="#f59e0b" stroke="#b45309" strokeWidth="1.5" />
            <path d="M 102 34 Q 120 10 114 2 Q 102 10 96 28 Z" fill="#f59e0b" stroke="#b45309" strokeWidth="1.5" />
            <circle cx="46" cy="2" r="3" fill="#ef4444" className="animate-ping" />
            <circle cx="114" cy="2" r="3" fill="#ef4444" className="animate-ping" />
          </g>
        )}

        {/* Extra Shield (accessory === 'shield') */}
        {accessory === 'shield' && (
          <g>
            <path d="M 32 94 L 48 94 L 46 122 Q 40 130 32 126 Q 24 130 18 122 L 16 94 Z" fill="#0284c7" stroke="#38bdf8" strokeWidth="2" />
            <polygon points="32,100 37,108 32,118 27,108" fill="#fbbf24" />
          </g>
        )}

        {/* Magic Wand in Hand (accessory === 'wand', if no custom weapon equipped) */}
        {accessory === 'wand' && !equipment?.weapon && (
          <g>
            <line x1="120" y1="120" x2="140" y2="78" stroke="#78350f" strokeWidth="4" strokeLinecap="round" />
            <polygon points="140,78 143,70 146,78 154,78 148,83 150,91 143,86 136,91 138,83 132,78" fill="#fbbf24" stroke="#d97706" strokeWidth="1" />
            <circle cx="143" cy="70" r="3" fill="#ffffff" className="animate-ping" />
          </g>
        )}
      </g>
    );
  };

  // ========================================================
  // 6. RENDER EQUIPPED HELMET / VISOR
  // ========================================================
  const renderEquipmentHelmet = () => {
    if (equipment?.helmet === 'helm-visor') {
      return (
        <g className="animate-pulse">
          <path d="M 52 46 Q 80 38 108 46 L 104 62 Q 80 70 56 62 Z" fill="#0f172a" stroke="#00f0ff" strokeWidth="2.5" />
          <path d="M 56 49 Q 80 43 104 49 L 101 58 Q 80 64 59 58 Z" fill="#00f0ff" opacity="0.85" />
          <line x1="62" y1="52" x2="98" y2="52" stroke="#ffffff" strokeWidth="1.5" opacity="0.9" />
          <circle cx="51" cy="54" r="4.5" fill="#bd00ff" stroke="#00f0ff" strokeWidth="1.5" />
          <circle cx="109" cy="54" r="4.5" fill="#bd00ff" stroke="#00f0ff" strokeWidth="1.5" />
        </g>
      );
    }
    if (equipment?.helmet === 'helm-steel') {
      return (
        <g>
          <ellipse cx="80" cy="50" rx="33" ry="34" fill="#64748b" stroke="#e2e8f0" strokeWidth="2.5" />
          <path d="M 54 48 Q 80 43 106 48 L 102 61 Q 80 66 58 61 Z" fill="#0f172a" />
          <ellipse cx="69" cy="54" rx="4" ry="2.5" fill="#38bdf8" />
          <ellipse cx="91" cy="54" rx="4" ry="2.5" fill="#38bdf8" />
          <path d="M 72 20 Q 80 8 88 20 Q 80 26 72 20 Z" fill={colors.primary} />
          <circle cx="80" cy="15" r="6" fill="#fbbf24" />
        </g>
      );
    }
    if (equipment?.helmet === 'helm-bandana') {
      return (
        <g>
          <path d="M 52 40 Q 80 34 108 40 L 107 48 Q 80 42 53 48 Z" fill="#f43f5e" />
          <circle cx="106" cy="46" r="3" fill="#f43f5e" />
          <path d="M 106 46 Q 118 52 114 62" stroke="#f43f5e" strokeWidth="2.5" fill="none" />
        </g>
      );
    }
    return null;
  };

  // ========================================================
  // 7. RENDER GLOVES / GAUNTLETS
  // ========================================================
  const renderGloves = () => {
    if (equipment?.gloves === 'gloves-power') {
      return (
        <g>
          <ellipse cx="44" cy="120" rx="7" ry="10" fill="#00f0ff" stroke="#bd00ff" strokeWidth="2" className="animate-pulse" />
          <ellipse cx="116" cy="120" rx="7" ry="10" fill="#00f0ff" stroke="#bd00ff" strokeWidth="2" className="animate-pulse" />
        </g>
      );
    }
    if (equipment?.gloves === 'gloves-gauntlet') {
      return (
        <g>
          <ellipse cx="44" cy="120" rx="8" ry="11" fill="#475569" stroke="#fbbf24" strokeWidth="2" />
          <ellipse cx="116" cy="120" rx="8" ry="11" fill="#475569" stroke="#fbbf24" strokeWidth="2" />
        </g>
      );
    }
    return (
      <g>
        <ellipse cx="44" cy="120" rx="6" ry="8" fill={archetype === 'monster' ? colors.secondary : '#78350f'} />
        <ellipse cx="116" cy="120" rx="6" ry="8" fill={archetype === 'monster' ? colors.secondary : '#78350f'} />
      </g>
    );
  };

  // ========================================================
  // 8. RENDER WEAPON
  // ========================================================
  const renderWeapon = () => {
    if (equipment?.weapon === 'weapon-laser') {
      return (
        <g>
          <rect x="118" y="118" width="8" height="24" rx="3" fill="#1e1b4b" stroke="#00f0ff" strokeWidth="1.5" />
          <path d="M 122 118 L 148 42 Q 152 38 153 43 L 126 118 Z" fill="#00f0ff" className="drop-shadow-[0_0_8px_#00f0ff]" />
          <line x1="123" y1="116" x2="150" y2="40" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M 121 118 L 149 40" stroke="#bd00ff" strokeWidth="6" opacity="0.4" strokeLinecap="round" />
        </g>
      );
    }
    if (equipment?.weapon === 'weapon-cosmic') {
      return (
        <g>
          <rect x="118" y="118" width="8" height="24" rx="3" fill="#78350f" stroke="#fbbf24" strokeWidth="1.5" />
          <polygon points="114,118 130,118 122,112" fill="#fbbf24" />
          <path d="M 122 112 L 146 36 L 150 38 L 124 112 Z" fill="#fde047" className="drop-shadow-[0_0_10px_#fde047]" />
          <line x1="123" y1="112" x2="148" y2="36" stroke="#ffffff" strokeWidth="2" />
          <circle cx="148" cy="36" r="4" fill="#ffffff" className="animate-ping" />
        </g>
      );
    }
    if (equipment?.weapon === 'weapon-steel') {
      return (
        <g>
          <rect x="119" y="120" width="7" height="22" rx="2" fill="#334155" stroke="#94a3b8" strokeWidth="1" />
          <polygon points="113,120 131,120 122,114" fill="#e2e8f0" stroke="#64748b" strokeWidth="1" />
          <path d="M 121 114 L 144 52 L 147 54 L 124 114 Z" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1" />
          <line x1="122" y1="114" x2="145" y2="52" stroke="#ffffff" strokeWidth="1" />
        </g>
      );
    }

    // Default weapon according to Archetype (if wand not equipped in accessory)
    if (accessory === 'wand') {
      return null; // Handled in renderAccessory
    }

    if (archetype === 'wizard') {
      // Wizard Celestial Staff
      return (
        <g>
          <rect x="122" y="70" width="6" height="60" rx="3" fill="#78350f" stroke="#451a03" strokeWidth="1" />
          <circle cx="125" cy="65" r="9" fill="#00f0ff" stroke="#ffffff" strokeWidth="1.5" className="animate-pulse" />
          <circle cx="125" cy="65" r="5" fill="#bd00ff" />
        </g>
      );
    }

    if (archetype === 'knight') {
      // Knight Steel Sword
      return (
        <g>
          <rect x="119" y="120" width="7" height="20" rx="2" fill="#334155" stroke="#94a3b8" strokeWidth="1" />
          <polygon points="113,120 131,120 122,114" fill="#e2e8f0" stroke="#64748b" strokeWidth="1" />
          <path d="M 121 114 L 144 56 L 147 58 L 124 114 Z" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1" />
        </g>
      );
    }

    if (archetype === 'monster') {
      // Dragon Fire Sparkle
      return (
        <g className="animate-pulse">
          <circle cx="126" cy="116" r="7" fill="#f59e0b" opacity="0.8" />
          <circle cx="126" cy="116" r="4" fill="#ef4444" />
        </g>
      );
    }

    // Default wooden hero sword
    return (
      <g>
        <rect x="119" y="122" width="7" height="20" rx="2" fill="#78350f" stroke="#451a03" strokeWidth="1" />
        <path d="M 121 120 L 140 70 L 143 72 L 124 120 Z" fill="#b45309" stroke="#78350f" strokeWidth="1" />
      </g>
    );
  };

  return (
    <div className={`relative flex items-center justify-center ${sizeClasses} ${className}`}>
      <svg viewBox="0 0 160 160" className="w-full h-full drop-shadow-2xl animate-float">
        <defs>
          <radialGradient id={`glow-${colors.primary}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={colors.glow} stopOpacity="0.45" />
            <stop offset="60%" stopColor={colors.secondary} stopOpacity="0.25" />
            <stop offset="100%" stopColor="transparent" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Ambient Glow Aura */}
        <circle cx="80" cy="80" r="74" fill={`url(#glow-${colors.primary})`} />

        {/* 1. Back Layer (Tail, Wings, Cape) */}
        {renderBackLayer()}

        {/* 2. Legs & Feet */}
        {renderLegs()}

        {/* 3. Torso / Body Armor */}
        {renderTorso()}

        {/* 4. Head, Face & Expressions */}
        {renderHeadAndFace()}

        {/* 5. Equipped Helmet Overlay (if any) */}
        {renderEquipmentHelmet()}

        {/* 6. Accessory (Crown, Glasses, Horns, Extra Shield, Wand) */}
        {renderAccessory()}

        {/* 7. Arms and Gloves */}
        {renderGloves()}

        {/* 8. Weapon Layer */}
        {renderWeapon()}
      </svg>
    </div>
  );
};
