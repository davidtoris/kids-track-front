import React from 'react';
import { HeroAvatarConfig } from '../types';

interface AvatarIllustrationProps {
  avatar: HeroAvatarConfig;
  hearts?: number;
  className?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
}

const COLOR_MAP: Record<
  string,
  { primary: string; secondary: string; glow: string; dark: string; light: string; belly: string }
> = {
  rose: {
    primary: '#E04843',
    secondary: '#F2746B',
    glow: '#FBE0B8',
    dark: '#7A201B',
    light: '#FDE7E2',
    belly: '#F9D69B',
  },
  emerald: {
    primary: '#3B8A44',
    secondary: '#62B066',
    glow: '#D2ECD0',
    dark: '#1F5426',
    light: '#E8F6E8',
    belly: '#E5ECC5',
  },
  sky: {
    primary: '#3474A8',
    secondary: '#5C9BCE',
    glow: '#D4E9F9',
    dark: '#1C4669',
    light: '#E6F2FA',
    belly: '#E7F0D8',
  },
  purple: {
    primary: '#7855A8',
    secondary: '#9B7BC8',
    glow: '#E7DAF7',
    dark: '#462C6E',
    light: '#F2ECFA',
    belly: '#F2DFC6',
  },
  amber: {
    primary: '#DF8A24',
    secondary: '#F5B041',
    glow: '#FDE9B2',
    dark: '#854A0E',
    light: '#FEF4D6',
    belly: '#FCE8B8',
  },
  indigo: {
    primary: '#9A6334',
    secondary: '#BE8450',
    glow: '#EEDAC0',
    dark: '#523015',
    light: '#F7EEDB',
    belly: '#F3DFBA',
  },
};

export const AvatarIllustration: React.FC<AvatarIllustrationProps> = ({
  avatar,
  className = '',
  size = 'lg',
}) => {
  const {
    archetype = 'monster',
    colorScheme = 'rose',
    accessory = 'backpack',
    expression = 'happy',
    hairStyle = 'small',
    eyeStyle = 'big',
    freckles = false,
    blush = true,
    fangs = true,
    pet = 'none',
    equipment,
  } = avatar || {};

  const colors = COLOR_MAP[colorScheme] || COLOR_MAP.rose;
  const ink = '#3E2415';

  const sizeClasses = {
    xs: 'w-11 h-11',
    sm: 'w-16 h-16',
    md: 'w-24 h-24',
    lg: 'w-36 h-36',
    xl: 'w-48 h-48',
    '2xl': 'w-56 h-56 sm:w-64 sm:h-64',
  }[size];

  // 1. BACK LAYER (Tail, Backpack, Wings, Cape)
  const renderBackLayer = () => (
    <g>
      {/* Travel Backpack peeking behind shoulders */}
      {accessory === 'backpack' && (
        <g>
          <rect x="40" y="76" width="22" height="38" rx="8" fill="#8C5A2B" stroke={ink} strokeWidth="2.4" />
          <rect x="44" y="82" width="14" height="11" rx="3" fill="#B37A45" stroke={ink} strokeWidth="1.6" />
          <circle cx="51" cy="91" r="2.2" fill="#F5C451" stroke={ink} strokeWidth="1" />
          <rect x="98" y="76" width="20" height="36" rx="8" fill="#8C5A2B" stroke={ink} strokeWidth="2.4" />
        </g>
      )}

      {/* Dragon Tail (Right/Back curling gracefully like mockup!) */}
      {archetype === 'monster' && (
        <g>
          <path
            d="M 96 122 Q 134 128 136 102 Q 137 90 126 95 Q 120 100 122 110 Q 119 118 96 126 Z"
            fill={colors.primary}
            stroke={ink}
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <polygon points="135,99 144,90 137,108" fill={colors.secondary} stroke={ink} strokeWidth="1.6" />
        </g>
      )}

      {/* Wings / Cape */}
      {equipment?.wings === 'wings-cyber' ? (
        <g>
          <path d="M 52 78 Q 12 36 22 16 Q 38 36 54 62 Z" fill="#E6EEF5" stroke={ink} strokeWidth="2.2" />
          <path d="M 108 78 Q 148 36 138 16 Q 122 36 106 62 Z" fill="#E6EEF5" stroke={ink} strokeWidth="2.2" />
        </g>
      ) : equipment?.wings === 'wings-celestial' ? (
        <g>
          <path d="M 52 76 Q 8 24 24 10 Q 38 30 54 60 Z" fill="#FDE047" stroke={ink} strokeWidth="2.2" />
          <path d="M 108 76 Q 152 24 136 10 Q 122 30 106 60 Z" fill="#FDE047" stroke={ink} strokeWidth="2.2" />
        </g>
      ) : equipment?.wings === 'wings-cape' || accessory === 'cape' ? (
        <path
          d="M 46 74 Q 18 138 34 148 Q 80 140 126 148 Q 142 138 114 74 Z"
          fill="#8E6C4F"
          stroke={ink}
          strokeWidth="2.5"
        />
      ) : archetype === 'monster' ? (
        /* Cute Storybook Dragon Wings matching mockup */
        <g>
          <path
            d="M 54 84 Q 24 62 30 50 Q 42 58 54 70 Z"
            fill={colors.secondary}
            stroke={ink}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M 106 84 Q 138 60 130 48 Q 118 58 106 70 Z"
            fill={colors.secondary}
            stroke={ink}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M 108 82 Q 124 72 132 66" stroke={ink} strokeWidth="1.6" fill="none" />
        </g>
      ) : archetype === 'explorer' ? (
        <g>
          <rect x="102" y="54" width="12" height="36" rx="4" transform="rotate(18 108 72)" fill="#7A4B2A" stroke={ink} strokeWidth="2" />
          <polygon points="113,44 118,52 109,52" fill="#D04337" stroke={ink} strokeWidth="1" />
        </g>
      ) : null}
    </g>
  );

  // 2. LEGS & FEET
  const renderLegs = () => {
    if (archetype === 'monster') {
      return (
        <g>
          <rect x="59" y="128" width="16" height="22" rx="7" fill={colors.primary} stroke={ink} strokeWidth="2.5" />
          <rect x="85" y="128" width="16" height="22" rx="7" fill={colors.primary} stroke={ink} strokeWidth="2.5" />
          <ellipse cx="66" cy="149" rx="10" ry="5" fill={colors.primary} stroke={ink} strokeWidth="2.2" />
          <ellipse cx="94" cy="149" rx="10" ry="5" fill={colors.primary} stroke={ink} strokeWidth="2.2" />
          <circle cx="60" cy="150" r="2" fill="#FEF3C7" stroke={ink} strokeWidth="1" />
          <circle cx="66" cy="151" r="2" fill="#FEF3C7" stroke={ink} strokeWidth="1" />
          <circle cx="94" cy="151" r="2" fill="#FEF3C7" stroke={ink} strokeWidth="1" />
          <circle cx="100" cy="150" r="2" fill="#FEF3C7" stroke={ink} strokeWidth="1" />
        </g>
      );
    }

    return (
      <g>
        <rect x="61" y="130" width="15" height="22" rx="4" fill="#6B3F21" stroke={ink} strokeWidth="2.3" />
        <rect x="84" y="130" width="15" height="22" rx="4" fill="#6B3F21" stroke={ink} strokeWidth="2.3" />
        <line x1="61" y1="138" x2="76" y2="138" stroke="#E0A83A" strokeWidth="2.5" />
        <line x1="84" y1="138" x2="99" y2="138" stroke="#E0A83A" strokeWidth="2.5" />
      </g>
    );
  };

  // 3. TORSO / ARMOR
  const renderTorso = () => {
    if (equipment?.armor === 'armor-cyber') {
      return (
        <g>
          <path d="M 50 76 Q 80 82 110 76 L 104 134 Q 80 142 56 134 Z" fill="#CBD5E1" stroke={ink} strokeWidth="2.5" />
          <polygon points="80,88 90,101 80,115 70,101" fill="#7855A8" stroke={ink} strokeWidth="1.6" />
          <rect x="57" y="118" width="46" height="8" rx="3" fill="#7A4B2A" stroke={ink} strokeWidth="1.8" />
        </g>
      );
    }
    if (equipment?.armor === 'armor-dragon') {
      return (
        <g>
          <path d="M 50 76 Q 80 82 110 76 L 104 134 Q 80 142 56 134 Z" fill="#D97706" stroke={ink} strokeWidth="2.5" />
          <polygon points="80,86 93,102 80,122 67,102" fill="#FDE047" stroke={ink} strokeWidth="1.8" />
          <circle cx="80" cy="102" r="5" fill="#C0392B" stroke={ink} strokeWidth="1.3" />
        </g>
      );
    }
    if (equipment?.armor === 'armor-iron') {
      return (
        <g>
          <path d="M 50 76 Q 80 82 110 76 L 104 134 Q 80 142 56 134 Z" fill="#94A3B8" stroke={ink} strokeWidth="2.5" />
          <polygon points="80,90 89,102 80,115 71,102" fill="#3474A8" stroke={ink} strokeWidth="1.6" />
          <rect x="58" y="118" width="44" height="7" rx="2" fill="#6B3F21" stroke={ink} strokeWidth="1.8" />
        </g>
      );
    }

    if (archetype === 'monster') {
      /* Cute Dragon Torso with Striped Cream Belly (Just like George in Mockup!) */
      return (
        <g>
          <path
            d="M 52 78 Q 80 84 108 78 L 104 132 Q 80 142 56 132 Z"
            fill={colors.primary}
            stroke={ink}
            strokeWidth="2.5"
          />
          <ellipse cx="80" cy="108" rx="16" ry="22" fill={colors.belly} stroke={ink} strokeWidth="2" />
          <line x1="66" y1="98" x2="94" y2="98" stroke="#C9985A" strokeWidth="1.6" />
          <line x1="65" y1="107" x2="95" y2="107" stroke="#C9985A" strokeWidth="1.6" />
          <line x1="67" y1="116" x2="93" y2="116" stroke="#C9985A" strokeWidth="1.6" />
          {/* Backpack straps on chest if backpack equipped */}
          {accessory === 'backpack' && (
            <g stroke="#7A4B2A" strokeWidth="4" strokeLinecap="round">
              <line x1="60" y1="80" x2="64" y2="112" />
              <line x1="100" y1="80" x2="96" y2="112" />
            </g>
          )}
        </g>
      );
    }

    if (archetype === 'explorer') {
      return (
        <g>
          <path d="M 50 76 Q 80 82 110 76 L 104 134 Q 80 142 56 134 Z" fill="#3B8A44" stroke={ink} strokeWidth="2.5" />
          <line x1="56" y1="78" x2="100" y2="128" stroke="#7A4B2A" strokeWidth="7" strokeLinecap="round" />
          <rect x="56" y="114" width="48" height="8" rx="3" fill="#7A4B2A" stroke={ink} strokeWidth="2" />
          <rect x="75" y="113" width="10" height="10" rx="2" fill="#F5B041" stroke={ink} strokeWidth="1.5" />
        </g>
      );
    }

    if (archetype === 'wizard') {
      return (
        <g>
          <path d="M 50 76 Q 80 82 110 76 L 106 136 Q 80 144 54 136 Z" fill={colors.primary} stroke={ink} strokeWidth="2.5" />
          <polygon points="80,96 66,77 94,77" fill={colors.light} stroke={ink} strokeWidth="1.6" />
          <line x1="58" y1="116" x2="102" y2="116" stroke="#F5B041" strokeWidth="4" />
          <circle cx="80" cy="116" r="4.5" fill="#FDE047" stroke={ink} strokeWidth="1.5" />
        </g>
      );
    }

    if (archetype === 'knight') {
      return (
        <g>
          <path d="M 50 76 Q 80 82 110 76 L 104 134 Q 80 142 56 134 Z" fill="#94A3B8" stroke={ink} strokeWidth="2.5" />
          <path d="M 64 80 L 96 80 L 92 110 L 80 122 L 68 110 Z" fill="#E8A938" stroke={ink} strokeWidth="2" />
          <polygon points="80,87 86,97 80,109 74,97" fill="#C0563B" stroke={ink} strokeWidth="1.2" />
        </g>
      );
    }

    return (
      <g>
        <path d="M 52 76 Q 80 82 108 76 L 102 134 Q 80 142 58 134 Z" fill={colors.primary} stroke={ink} strokeWidth="2.5" />
        <polygon points="80,86 72,102 82,102 78,118 90,98 80,98" fill="#FDE047" stroke={ink} strokeWidth="1.6" />
        <rect x="57" y="118" width="46" height="7" rx="2" fill="#7A4B2A" stroke={ink} strokeWidth="1.8" />
      </g>
    );
  };

  // 4. EXPRESSIONS, EYES & FACIAL TRAITS
  const renderFaceFeatures = (isDragon: boolean) => {
    const eyeY = isDragon ? 51 : 53;
    const mouthY = isDragon ? 65 : 65;
    const eyeR = eyeStyle === 'big' ? 5.6 : eyeStyle === 'bold' ? 4.8 : 5.3;

    const renderEye = (cx: number, isRight: boolean) => {
      if (expression === 'wink' && isRight) {
        return (
          <path
            d={`M ${cx - 6} ${eyeY} Q ${cx} ${eyeY - 6} ${cx + 6} ${eyeY}`}
            stroke={ink}
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          />
        );
      }
      if (expression === 'playful' || expression === 'celebrating') {
        return (
          <path
            d={`M ${cx - 5.5} ${eyeY + 1} Q ${cx} ${eyeY - 6} ${cx + 5.5} ${eyeY + 1}`}
            stroke={ink}
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          />
        );
      }
      if (expression === 'surprised') {
        return (
          <g>
            <circle cx={cx} cy={eyeY} r={eyeR + 1.2} fill="#FFFBF2" stroke={ink} strokeWidth="2" />
            <circle cx={cx} cy={eyeY} r={eyeR - 1.4} fill={ink} />
            <circle cx={cx - 1.5} cy={eyeY - 1.8} r="1.7" fill="#FFFFFF" />
          </g>
        );
      }

      return (
        <g>
          <circle cx={cx} cy={eyeY} r={eyeR + 1} fill="#FFFBF2" stroke={ink} strokeWidth="1.8" />
          <circle cx={cx} cy={eyeY} r={eyeR - 0.6} fill={ink} />
          <circle cx={cx - 1.8} cy={eyeY - 1.8} r="2" fill="#FFFFFF" />
          {eyeStyle === 'sparkle' && <circle cx={cx + 1.8} cy={eyeY + 1.6} r="1.2" fill="#FFFFFF" />}
        </g>
      );
    };

    return (
      <g>
        {/* Eyebrows for determined / annoyed / focused / bold */}
        {(expression === 'determined' || expression === 'annoyed' || eyeStyle === 'bold') && (
          <g stroke={ink} strokeWidth="2.8" strokeLinecap="round">
            <line x1="62" y1={eyeY - 9} x2="75" y2={eyeY - 5.5} />
            <line x1="98" y1={eyeY - 9} x2="85" y2={eyeY - 5.5} />
          </g>
        )}
        {expression === 'focused' && (
          <g stroke={ink} strokeWidth="2.6" strokeLinecap="round">
            <line x1="63" y1={eyeY - 8} x2="75" y2={eyeY - 8} />
            <line x1="85" y1={eyeY - 8} x2="97" y2={eyeY - 8} />
          </g>
        )}

        {/* Eyes */}
        {renderEye(69, false)}
        {renderEye(91, true)}

        {/* Blush Cheeks */}
        {blush && (
          <g opacity="0.45">
            <ellipse cx="59" cy={eyeY + 8} rx="4.8" ry="2.6" fill="#F06B6B" />
            <ellipse cx="101" cy={eyeY + 8} rx="4.8" ry="2.6" fill="#F06B6B" />
          </g>
        )}

        {/* Cute Freckles */}
        {freckles && (
          <g fill="#8C4A2B" opacity="0.7">
            <circle cx="58" cy={eyeY + 6} r="1.1" />
            <circle cx="62" cy={eyeY + 8} r="1.1" />
            <circle cx="60" cy={eyeY + 10} r="1" />
            <circle cx="102" cy={eyeY + 6} r="1.1" />
            <circle cx="98" cy={eyeY + 8} r="1.1" />
            <circle cx="100" cy={eyeY + 10} r="1" />
          </g>
        )}

        {/* Mouth by Expression */}
        {expression === 'surprised' ? (
          <ellipse cx="80" cy={mouthY + 1} rx="4.8" ry="6" fill="#B93B36" stroke={ink} strokeWidth="2" />
        ) : expression === 'annoyed' || expression === 'tired' ? (
          <path d={`M 73 ${mouthY + 4} Q 80 ${mouthY - 2} 87 ${mouthY + 4}`} stroke={ink} strokeWidth="2.4" strokeLinecap="round" fill="none" />
        ) : expression === 'determined' ? (
          <path d={`M 73 ${mouthY + 1} Q 82 ${mouthY + 3} 88 ${mouthY - 2}`} stroke={ink} strokeWidth="2.5" strokeLinecap="round" fill="none" />
        ) : (
          /* Happy / Wink / Playful Open Cheerful Smile */
          <g>
            <path
              d={`M 70 ${mouthY - 2} Q 80 ${mouthY + 10} 90 ${mouthY - 2} Z`}
              fill="#B93B36"
              stroke={ink}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <ellipse cx="80" cy={mouthY + 3.5} rx="4.5" ry="2.2" fill="#F28B82" />
            {/* Friendly little dragon fangs */}
            {fangs && (
              <g fill="#FFFBF2" stroke={ink} strokeWidth="1">
                <polygon points={`73,${mouthY - 1.5} 75,${mouthY + 2.5} 77,${mouthY - 1.5}`} />
                <polygon points={`83,${mouthY - 1.5} 85,${mouthY + 2.5} 87,${mouthY - 1.5}`} />
              </g>
            )}
          </g>
        )}
      </g>
    );
  };

  // 5. HEAD, HAIR & HORNS (4 Free Basic Styles!)
  const renderHeadAndFace = () => {
    if (equipment?.helmet === 'helm-steel') return null;

    if (archetype === 'monster') {
      return (
        <g>
          {/* Dragon Side Cheek Fins */}
          <polygon points="50,50 40,46 47,57" fill={colors.primary} stroke={ink} strokeWidth="2" strokeLinejoin="round" />
          <polygon points="110,50 120,46 113,57" fill={colors.primary} stroke={ink} strokeWidth="2" strokeLinejoin="round" />

          {/* 4 Basic Horn / Tuft Styles */}
          {hairStyle === 'small' && (
            <g>
              <path d="M 62 34 Q 52 17 59 13 Q 66 19 69 32 Z" fill="#F3DFBA" stroke={ink} strokeWidth="2.2" />
              <path d="M 98 34 Q 108 17 101 13 Q 94 19 91 32 Z" fill="#F3DFBA" stroke={ink} strokeWidth="2.2" />
            </g>
          )}
          {hairStyle === 'curved' && (
            <g>
              <path d="M 60 36 Q 40 20 46 6 Q 56 12 67 31 Z" fill="#F3DFBA" stroke={ink} strokeWidth="2.2" />
              <path d="M 100 36 Q 120 20 114 6 Q 104 12 93 31 Z" fill="#F3DFBA" stroke={ink} strokeWidth="2.2" />
            </g>
          )}
          {hairStyle === 'tuft' && (
            <g>
              <path d="M 60 34 Q 52 20 58 16 Q 64 21 67 32 Z" fill="#F3DFBA" stroke={ink} strokeWidth="2" />
              <path d="M 100 34 Q 108 20 102 16 Q 96 21 93 32 Z" fill="#F3DFBA" stroke={ink} strokeWidth="2" />
              {/* Cute Adventurer Hair Tuft */}
              <path d="M 66 32 Q 74 14 82 24 Q 88 12 94 28 Q 84 32 66 32 Z" fill="#7A4222" stroke={ink} strokeWidth="2.2" strokeLinejoin="round" />
            </g>
          )}
          {hairStyle === 'crest' && (
            <g>
              <path
                d="M 68 31 L 74 14 L 80 24 L 86 12 L 92 26 L 96 32 Z"
                fill={colors.dark}
                stroke={ink}
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
            </g>
          )}

          {/* Dragon Head */}
          <ellipse cx="80" cy="54" rx="30" ry="26" fill={colors.primary} stroke={ink} strokeWidth="2.6" />
          {/* Subtle snout highlight */}
          <circle cx="75" cy="58" r="1.4" fill={ink} />
          <circle cx="85" cy="58" r="1.4" fill={ink} />

          {renderFaceFeatures(true)}
        </g>
      );
    }

    // Humanoid Heroes (Knight, Hero, Wizard, Explorer)
    const hairColor =
      archetype === 'wizard'
        ? '#5B3A8A'
        : archetype === 'explorer'
        ? '#6D4C41'
        : archetype === 'knight'
        ? '#7A4B2A'
        : '#3E2723';

    return (
      <g>
        <circle cx="80" cy="54" r="27" fill="#F7CFA8" stroke={ink} strokeWidth="2.5" />

        {/* 4 Basic Hairstyles */}
        {hairStyle === 'small' && (
          <path d="M 52 50 Q 80 20 108 50 Q 98 32 80 30 Q 62 32 52 50 Z" fill={hairColor} stroke={ink} strokeWidth="2.2" />
        )}
        {hairStyle === 'curved' && (
          <path d="M 50 52 Q 62 18 96 24 Q 112 32 108 54 Q 94 34 78 36 Q 60 36 50 52 Z" fill={hairColor} stroke={ink} strokeWidth="2.2" />
        )}
        {hairStyle === 'tuft' && (
          <path d="M 52 48 L 62 24 L 72 32 L 82 16 L 90 30 L 100 22 L 108 48 Q 80 34 52 48 Z" fill={hairColor} stroke={ink} strokeWidth="2.2" strokeLinejoin="round" />
        )}
        {hairStyle === 'crest' && (
          <path d="M 53 48 Q 66 26 74 28 L 80 12 L 86 28 Q 94 26 107 48 Q 80 34 53 48 Z" fill={hairColor} stroke={ink} strokeWidth="2.2" strokeLinejoin="round" />
        )}

        {archetype === 'explorer' && !equipment?.helmet && (
          <g>
            <path d="M 48 40 Q 80 16 112 36 Q 94 42 48 40 Z" fill="#3B8A44" stroke={ink} strokeWidth="2.2" />
            <path d="M 98 32 Q 116 14 122 10 Q 112 24 104 34 Z" fill="#D04337" stroke={ink} strokeWidth="1.6" />
          </g>
        )}

        {archetype === 'wizard' && !equipment?.helmet && (
          <g>
            <ellipse cx="80" cy="36" rx="35" ry="8" fill="#4A2E75" stroke={ink} strokeWidth="2" />
            <path d="M 54 35 Q 80 2 104 20 L 96 35 Z" fill="#7855A8" stroke={ink} strokeWidth="2" />
            <rect x="74" y="30" width="12" height="6" fill="#F5B041" stroke={ink} strokeWidth="1.2" rx="1" />
          </g>
        )}

        {renderFaceFeatures(false)}
      </g>
    );
  };

  // 6. ACCESSORIES (Unlocked by Level!)
  const renderAccessory = () => (
    <g>
      {/* Red Cozy Scarf (Nv. 1 Unlocked) */}
      {accessory === 'scarf' && (
        <g>
          <path d="M 55 77 Q 80 88 105 77 L 103 87 Q 80 96 57 87 Z" fill="#C93B32" stroke={ink} strokeWidth="2.2" />
          <path d="M 88 85 L 98 112 L 86 110 L 80 86 Z" fill="#B52F27" stroke={ink} strokeWidth="2" strokeLinejoin="round" />
        </g>
      )}

      {/* Sage Glasses (Nv. 4) */}
      {accessory === 'glasses' && (
        <g>
          <circle cx="69" cy="52" r="8.5" fill="#FFFBF2" fillOpacity="0.28" stroke="#6B4423" strokeWidth="2.4" />
          <circle cx="91" cy="52" r="8.5" fill="#FFFBF2" fillOpacity="0.28" stroke="#6B4423" strokeWidth="2.4" />
          <line x1="77.5" y1="52" x2="82.5" y2="52" stroke="#6B4423" strokeWidth="2.4" />
        </g>
      )}

      {/* Fire Horns (Nv. 8) */}
      {accessory === 'horns' && (
        <g>
          <path d="M 58 34 Q 38 10 46 2 Q 58 10 64 28 Z" fill="#F59E0B" stroke={ink} strokeWidth="2.2" />
          <path d="M 102 34 Q 122 10 114 2 Q 102 10 96 28 Z" fill="#F59E0B" stroke={ink} strokeWidth="2.2" />
          <circle cx="46" cy="4" r="3" fill="#EF4444" />
          <circle cx="114" cy="4" r="3" fill="#EF4444" />
        </g>
      )}

      {/* Golden Royal Crown (Nv. 12 or Helm Crown) */}
      {(accessory === 'crown' || equipment?.helmet === 'helm-crown') && (
        <g>
          <polygon
            points="62,28 66,11 73,19 80,6 87,19 94,11 98,28"
            fill="#F5B942"
            stroke={ink}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <circle cx="80" cy="14" r="2.6" fill="#C93B32" />
          <circle cx="67" cy="17" r="2" fill="#3474A8" />
          <circle cx="93" cy="17" r="2" fill="#3B8A44" />
        </g>
      )}

      {/* Legacy Shield / Wand */}
      {accessory === 'shield' && (
        <g>
          <path d="M 32 94 L 48 94 L 46 122 Q 40 130 32 126 Q 24 130 18 122 L 16 94 Z" fill="#3474A8" stroke={ink} strokeWidth="2.2" />
          <polygon points="32,100 37,108 32,118 27,108" fill="#F5B041" stroke={ink} strokeWidth="1" />
        </g>
      )}

      {accessory === 'wand' && !equipment?.weapon && (
        <g>
          <line x1="120" y1="120" x2="140" y2="78" stroke="#7A4B2A" strokeWidth="4.5" strokeLinecap="round" />
          <polygon
            points="140,78 143,70 146,78 154,78 148,83 150,91 143,86 136,91 138,83 132,78"
            fill="#FDE047"
            stroke={ink}
            strokeWidth="1.5"
          />
        </g>
      )}
    </g>
  );

  // 7. EQUIPPED HELMET
  const renderEquipmentHelmet = () => {
    if (equipment?.helmet === 'helm-visor') {
      return (
        <g>
          <path d="M 52 46 Q 80 39 108 46 L 105 58 Q 80 63 55 58 Z" fill="#7A4B2A" stroke={ink} strokeWidth="2" />
          <circle cx="69" cy="52" r="7.5" fill="#CBE3F6" stroke="#D97706" strokeWidth="2.5" />
          <circle cx="91" cy="52" r="7.5" fill="#CBE3F6" stroke="#D97706" strokeWidth="2.5" />
        </g>
      );
    }
    if (equipment?.helmet === 'helm-steel') {
      return (
        <g>
          <ellipse cx="80" cy="52" rx="33" ry="33" fill="#94A3B8" stroke={ink} strokeWidth="2.5" />
          <path d="M 54 50 Q 80 45 106 50 L 102 63 Q 80 68 58 63 Z" fill="#3E2723" />
          <ellipse cx="69" cy="56" rx="4" ry="2.5" fill="#FDE68A" />
          <ellipse cx="91" cy="56" rx="4" ry="2.5" fill="#FDE68A" />
          <path d="M 72 22 Q 80 10 88 22 Q 80 28 72 22 Z" fill="#C0563B" stroke={ink} strokeWidth="1.8" />
        </g>
      );
    }
    if (equipment?.helmet === 'helm-bandana') {
      return (
        <g>
          <path d="M 52 42 Q 80 36 108 42 L 107 49 Q 80 44 53 49 Z" fill="#C0563B" stroke={ink} strokeWidth="1.8" />
        </g>
      );
    }
    return null;
  };

  // 8. ARMS / GLOVES
  const renderGloves = () => {
    const fill =
      equipment?.gloves === 'gloves-power'
        ? '#D97706'
        : equipment?.gloves === 'gloves-gauntlet'
        ? '#94A3B8'
        : archetype === 'monster'
        ? colors.primary
        : '#7A4B2A';

    return (
      <g>
        <ellipse cx="45" cy="112" rx="7.5" ry="9.5" fill={fill} stroke={ink} strokeWidth="2.3" />
        <ellipse cx="115" cy="112" rx="7.5" ry="9.5" fill={fill} stroke={ink} strokeWidth="2.3" />
      </g>
    );
  };

  // 9. WEAPON (Held proudly in left hand like mockup!)
  const renderWeapon = () => {
    if (equipment?.weapon === 'weapon-laser') {
      return (
        <g>
          <rect x="33" y="106" width="8" height="20" rx="2.5" fill="#7A4B2A" stroke={ink} strokeWidth="2" />
          <polygon points="25,106 49,106 37,99" fill="#F59E0B" stroke={ink} strokeWidth="1.8" />
          <path d="M 32 100 L 18 42 L 28 40 L 42 100 Z" fill="#FDE68A" stroke={ink} strokeWidth="2" />
        </g>
      );
    }
    if (equipment?.weapon === 'weapon-cosmic') {
      return (
        <g>
          <rect x="33" y="106" width="8" height="20" rx="2.5" fill="#6D4C41" stroke={ink} strokeWidth="2" />
          <polygon points="25,106 49,106 37,99" fill="#FDE047" stroke={ink} strokeWidth="1.8" />
          <path d="M 32 100 L 17 38 L 27 36 L 42 100 Z" fill="#F59E0B" stroke={ink} strokeWidth="2" />
        </g>
      );
    }
    if (equipment?.weapon === 'weapon-steel') {
      return (
        <g>
          <rect x="34" y="106" width="7" height="19" rx="2" fill="#5C341A" stroke={ink} strokeWidth="1.8" />
          <polygon points="26,106 48,106 37,100" fill="#D97706" stroke={ink} strokeWidth="1.6" />
          <path d="M 33 100 L 21 50 L 30 48 L 41 100 Z" fill="#CBD5E1" stroke={ink} strokeWidth="2" />
        </g>
      );
    }

    if (accessory === 'wand') return null;

    // Classic Wooden Sword (held on left just like George in the mockup!)
    return (
      <g>
        <rect x="34" y="106" width="8" height="18" rx="2" fill="#7A4B2A" stroke={ink} strokeWidth="2" />
        <rect x="27" y="102" width="22" height="6" rx="2" fill="#9A643A" stroke={ink} strokeWidth="2" />
        <path d="M 32 102 L 21 56 L 31 53 L 43 102 Z" fill="#CFA068" stroke={ink} strokeWidth="2.2" strokeLinejoin="round" />
        <line x1="36" y1="100" x2="27" y2="59" stroke="#EED4AE" strokeWidth="1.6" />
      </g>
    );
  };

  // 10. OPTIONAL COMPANION PET (Unlocked at higher levels)
  const renderPet = () => {
    if (pet === 'mini-dragon') {
      return (
        <g transform="translate(130 40)">
          <ellipse cx="0" cy="0" rx="11" ry="9" fill="#558C4E" stroke={ink} strokeWidth="2" />
          <circle cx="-3" cy="-1" r="2" fill={ink} />
          <circle cx="4" cy="-1" r="2" fill={ink} />
          <path d="M -9 -6 L -14 -12 L -5 -9 Z" fill="#F3DFBA" stroke={ink} strokeWidth="1.4" />
        </g>
      );
    }
    if (pet === 'wise-owl') {
      return (
        <g transform="translate(132 42)">
          <ellipse cx="0" cy="0" rx="11" ry="12" fill="#9A6B42" stroke={ink} strokeWidth="2" />
          <circle cx="-4" cy="-2" r="3.6" fill="#FFFBF2" stroke={ink} strokeWidth="1.4" />
          <circle cx="4" cy="-2" r="3.6" fill="#FFFBF2" stroke={ink} strokeWidth="1.4" />
          <circle cx="-4" cy="-2" r="1.5" fill={ink} />
          <circle cx="4" cy="-2" r="1.5" fill={ink} />
          <polygon points="0,1 -2.5,5 2.5,5" fill="#F5B041" stroke={ink} strokeWidth="1" />
        </g>
      );
    }
    if (pet === 'clockwork-drone') {
      return (
        <g transform="translate(132 40)">
          <circle cx="0" cy="0" r="10" fill="#D4A558" stroke={ink} strokeWidth="2" />
          <circle cx="0" cy="0" r="4.5" fill="#CBE3F6" stroke={ink} strokeWidth="1.5" />
          <line x1="-13" y1="-10" x2="13" y2="-10" stroke={ink} strokeWidth="2" strokeLinecap="round" />
        </g>
      );
    }
    return null;
  };

  return (
    <div className={`relative flex items-center justify-center ${sizeClasses} ${className}`}>
      <svg viewBox="0 0 160 160" className="w-full h-full drop-shadow-[0_6px_8px_rgba(62,39,35,0.22)]">
        <defs>
          <radialGradient id={`warm-aura-${colorScheme}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={colors.glow} stopOpacity="0.6" />
            <stop offset="70%" stopColor={colors.glow} stopOpacity="0.16" />
            <stop offset="100%" stopColor="transparent" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="80" cy="82" r="70" fill={`url(#warm-aura-${colorScheme})`} />
        {renderBackLayer()}
        {renderLegs()}
        {renderTorso()}
        {renderHeadAndFace()}
        {renderEquipmentHelmet()}
        {renderAccessory()}
        {renderGloves()}
        {renderWeapon()}
        {renderPet()}
      </svg>
    </div>
  );
};
