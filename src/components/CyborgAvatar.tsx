import React from 'react';
import { AvatarProps, THEME_COLORS } from '../types/cyborg';

const CyborgAvatar: React.FC<AvatarProps> = ({
  size = 120,
  themeColor = 'blue',
  status = 'online',
  animated = true,
  showStatus = true,
  className = ''
}) => {
  const theme = THEME_COLORS[themeColor];
  const glowId = `glow-${themeColor}-${Math.random().toString(36).substr(2, 9)}`;
  const circuitId = `circuit-${themeColor}-${Math.random().toString(36).substr(2, 9)}`;

  return (
    <div className={`relative inline-block ${className}`} style={{ width: size, height: size }}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 200 200"
        className={`${animated ? 'animate-pulse' : ''}`}
      >
        {/* Definitions for gradients and effects */}
        <defs>
          {/* Glow effect */}
          <filter id={glowId} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge> 
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
          
          {/* Circuit pattern */}
          <pattern id={circuitId} x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M0,10 L20,10 M10,0 L10,20" stroke={theme.primary} strokeWidth="0.5" opacity="0.3"/>
            <circle cx="10" cy="10" r="1" fill={theme.accent} opacity="0.6"/>
          </pattern>
          
          {/* Gradients */}
          <radialGradient id={`bg-${themeColor}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#1a1a2e"/>
            <stop offset="100%" stopColor="#0f0f1a"/>
          </radialGradient>
          
          <linearGradient id={`armor-${themeColor}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2a2a3e"/>
            <stop offset="50%" stopColor="#3a3a5e"/>
            <stop offset="100%" stopColor="#1a1a2e"/>
          </linearGradient>
        </defs>

        {/* Background circle */}
        <circle
          cx="100"
          cy="100"
          r="95"
          fill={`url(#bg-${themeColor})`}
          stroke={theme.primary}
          strokeWidth="2"
          filter={`url(#${glowId})`}
        />

        {/* Circuit pattern overlay */}
        <circle
          cx="100"
          cy="100"
          r="90"
          fill={`url(#${circuitId})`}
          opacity="0.3"
        />

        {/* Head/Helmet */}
        <ellipse
          cx="100"
          cy="85"
          rx="45"
          ry="50"
          fill={`url(#armor-${themeColor})`}
          stroke={theme.primary}
          strokeWidth="1.5"
        />

        {/* Visor/Eye area */}
        <ellipse
          cx="100"
          cy="75"
          rx="35"
          ry="20"
          fill="#000"
          stroke={theme.accent}
          strokeWidth="1"
        />

        {/* Glowing eyes */}
        <circle cx="88" cy="75" r="4" fill={theme.primary} filter={`url(#${glowId})`}>
          {animated && (
            <animate attributeName="opacity" values="1;0.3;1" dur="2s" repeatCount="indefinite"/>
          )}
        </circle>
        <circle cx="112" cy="75" r="4" fill={theme.primary} filter={`url(#${glowId})`}>
          {animated && (
            <animate attributeName="opacity" values="1;0.3;1" dur="2s" repeatCount="indefinite"/>
          )}
        </circle>

        {/* Tech implants on sides of head */}
        <rect x="60" y="80" width="8" height="15" rx="2" fill={theme.secondary} stroke={theme.accent} strokeWidth="0.5"/>
        <rect x="132" y="80" width="8" height="15" rx="2" fill={theme.secondary} stroke={theme.accent} strokeWidth="0.5"/>

        {/* Chest armor */}
        <path
          d="M70 120 Q100 110 130 120 L125 160 Q100 170 75 160 Z"
          fill={`url(#armor-${themeColor})`}
          stroke={theme.primary}
          strokeWidth="1.5"
        />

        {/* Central power core */}
        <circle cx="100" cy="140" r="12" fill={theme.primary} opacity="0.8" filter={`url(#${glowId})`}>
          {animated && (
            <>
              <animate attributeName="r" values="12;15;12" dur="3s" repeatCount="indefinite"/>
              <animate attributeName="opacity" values="0.8;1;0.8" dur="3s" repeatCount="indefinite"/>
            </>
          )}
        </circle>
        <circle cx="100" cy="140" r="8" fill={theme.accent} opacity="0.6"/>

        {/* Shoulder armor */}
        <ellipse cx="70" cy="125" rx="15" ry="10" fill={`url(#armor-${themeColor})`} stroke={theme.secondary} strokeWidth="1"/>
        <ellipse cx="130" cy="125" rx="15" ry="10" fill={`url(#armor-${themeColor})`} stroke={theme.secondary} strokeWidth="1"/>

        {/* Circuit lines */}
        <path d="M85 140 Q75 130 65 125" stroke={theme.accent} strokeWidth="1" fill="none" opacity="0.7">
          {animated && (
            <animate attributeName="opacity" values="0.7;1;0.7" dur="4s" repeatCount="indefinite"/>
          )}
        </path>
        <path d="M115 140 Q125 130 135 125" stroke={theme.accent} strokeWidth="1" fill="none" opacity="0.7">
          {animated && (
            <animate attributeName="opacity" values="0.7;1;0.7" dur="4s" repeatCount="indefinite"/>
          )}
        </path>

        {/* HUD elements */}
        <g opacity="0.6">
          <rect x="150" y="60" width="25" height="2" fill={theme.accent}/>
          <rect x="150" y="65" width="20" height="2" fill={theme.accent}/>
          <rect x="150" y="70" width="15" height="2" fill={theme.accent}/>
          {animated && (
            <animateTransform
              attributeName="transform"
              type="translate"
              values="0,0;2,0;0,0"
              dur="2s"
              repeatCount="indefinite"
            />
          )}
        </g>

        {/* Data streams */}
        {animated && (
          <g opacity="0.4">
            <circle cx="40" cy="100" r="1" fill={theme.primary}>
              <animateMotion dur="3s" repeatCount="indefinite">
                <mpath href="#dataPath"/>
              </animateMotion>
            </circle>
            <path id="dataPath" d="M40,100 Q100,80 160,100" fill="none"/>
          </g>
        )}
      </svg>

      {/* Status indicator */}
      {showStatus && (
        <div 
          className={`absolute -bottom-1 -right-1 w-6 h-6 rounded-full border-2 border-gray-900 flex items-center justify-center text-xs ${
            animated ? 'animate-pulse' : ''
          }`}
          style={{ 
            backgroundColor: status === 'online' ? '#00FF88' : 
                           status === 'charging' ? '#FFD700' : 
                           status === 'combat' ? '#FF3366' : 
                           status === 'stealth' ? '#9966FF' : '#666666'
          }}
        >
          {status === 'charging' && '⚡'}
          {status === 'combat' && '⚔'}
          {status === 'stealth' && '👁'}
        </div>
      )}
    </div>
  );
};

export default CyborgAvatar;
