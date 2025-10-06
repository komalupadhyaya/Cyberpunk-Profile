import React from 'react';
import CyborgAvatar from './CyborgAvatar';
import StatusIndicator from './StatusIndicator';
import SkillBar from './SkillBar';
import StatsDisplay from './StatsDisplay';
import { ProfileCardProps, THEME_COLORS } from '../types/cyborg';

const CyborgProfile: React.FC<ProfileCardProps> = ({
  profile,
  size = 'medium',
  variant = 'card',
  interactive = true,
  className = ''
}) => {
  const theme = THEME_COLORS[profile.themeColor];
  
  const sizeClasses = {
    small: 'w-64 p-4',
    medium: 'w-80 p-6',
    large: 'w-96 p-8',
    xl: 'w-[32rem] p-10'
  };

  const avatarSizes = {
    small: 80,
    medium: 120,
    large: 160,
    xl: 200
  };

  if (variant === 'avatar-only') {
    return (
      <CyborgAvatar
        size={avatarSizes[size]}
        themeColor={profile.themeColor}
        status={profile.status}
        animated={profile.animated}
        showStatus={profile.showStatus}
        className={className}
      />
    );
  }

  if (variant === 'compact') {
    return (
      <div className={`
        ${sizeClasses[size]} bg-gray-900 rounded-lg border border-gray-700
        ${interactive ? 'hover:border-opacity-80 cursor-pointer transform hover:scale-105' : ''}
        transition-all duration-300 ${className}
      `}
      style={{
        borderColor: theme.primary,
        boxShadow: `0 0 20px ${theme.glow}`
      }}>
        <div className="flex items-center space-x-4">
          <CyborgAvatar
            size={60}
            themeColor={profile.themeColor}
            status={profile.status}
            animated={profile.animated}
            showStatus={false}
          />
          <div className="flex-1 min-w-0">
            <h3 className="text-white font-bold text-lg truncate">{profile.name}</h3>
            <p className="text-gray-400 text-sm truncate">{profile.role}</p>
            {profile.showStatus && (
              <StatusIndicator status={profile.status} size="small" animated={profile.animated} />
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`
      ${sizeClasses[size]} bg-gray-900 rounded-xl border-2 border-gray-700
      ${interactive ? 'hover:border-opacity-80 cursor-pointer transform hover:scale-105' : ''}
      transition-all duration-300 backdrop-blur-sm ${className}
    `}
    style={{
      borderColor: theme.primary,
      boxShadow: `0 0 30px ${theme.glow}`,
      background: `linear-gradient(135deg, rgba(26, 26, 46, 0.9) 0%, rgba(15, 15, 26, 0.9) 100%)`
    }}>
      {/* Header with Avatar and Basic Info */}
      <div className="flex flex-col items-center text-center mb-6">
        <div className="relative mb-4">
          <CyborgAvatar
            size={avatarSizes[size]}
            themeColor={profile.themeColor}
            status={profile.status}
            animated={profile.animated}
            showStatus={profile.showStatus}
          />
          
          {/* Holographic ring effect */}
          {profile.animated && (
            <div 
              className="absolute inset-0 rounded-full animate-spin"
              style={{
                background: `conic-gradient(from 0deg, transparent, ${theme.primary}, transparent)`,
                padding: '2px',
                opacity: 0.3
              }}
            >
              <div className="w-full h-full rounded-full bg-gray-900"></div>
            </div>
          )}
        </div>

        <h2 className="text-2xl font-bold text-white mb-2" style={{ color: theme.accent }}>
          {profile.name}
        </h2>
        
        <p className="text-lg font-medium mb-2" style={{ color: theme.primary }}>
          {profile.tagline}
        </p>
        
        <p className="text-gray-400 text-sm mb-4">{profile.role}</p>

        {profile.showStatus && (
          <StatusIndicator 
            status={profile.status} 
            size="medium" 
            animated={profile.animated} 
          />
        )}
      </div>

      {/* Stats Display */}
      {profile.showStats && variant === 'detailed' && (
        <div className="mb-6">
          <StatsDisplay 
            stats={profile.stats}
            themeColor={profile.themeColor}
            animated={profile.animated}
          />
        </div>
      )}

      {/* Skills */}
      {profile.showSkills && profile.skills.length > 0 && (
        <div className="mb-6">
          <h3 className="text-white font-semibold mb-3 flex items-center">
            <span className="mr-2">🔧</span>
            Core Systems
          </h3>
          <div className="space-y-2">
            {profile.skills.slice(0, variant === 'detailed' ? 6 : 3).map((skill, index) => (
              <SkillBar 
                key={index}
                skill={skill}
                animated={profile.animated}
                showLevel={true}
              />
            ))}
          </div>
        </div>
      )}

      {/* Backstory for detailed variant */}
      {variant === 'detailed' && (
        <div className="mb-6">
          <h3 className="text-white font-semibold mb-3 flex items-center">
            <span className="mr-2">📖</span>
            Origin Protocol
          </h3>
          <p className="text-gray-300 text-sm leading-relaxed">
            {profile.backstory}
          </p>
        </div>
      )}

      {/* Footer with metadata */}
      <div className="border-t border-gray-700 pt-4 mt-4">
        <div className="flex justify-between items-center text-xs text-gray-500">
          <div className="flex items-center space-x-4">
            <span>Level {profile.level}</span>
            <span>{profile.connections} connections</span>
          </div>
          <div className="flex items-center space-x-2">
            <div 
              className="w-2 h-2 rounded-full animate-pulse"
              style={{ backgroundColor: theme.primary }}
            ></div>
            <span>Last active: {profile.lastActive}</span>
          </div>
        </div>
        
        {/* Experience bar */}
        <div className="mt-2 bg-gray-800 rounded-full h-1 overflow-hidden">
          <div 
            className="h-full transition-all duration-1000 ease-out"
            style={{ 
              width: `${(profile.experience % 1000) / 10}%`,
              backgroundColor: theme.primary,
              boxShadow: `0 0 10px ${theme.glow}`
            }}
          ></div>
        </div>
      </div>

      {/* Cyberpunk grid overlay */}
      {profile.animated && (
        <div className="absolute inset-0 pointer-events-none opacity-10">
          <div 
            className="w-full h-full"
            style={{
              backgroundImage: `
                linear-gradient(${theme.primary} 1px, transparent 1px),
                linear-gradient(90deg, ${theme.primary} 1px, transparent 1px)
              `,
              backgroundSize: '20px 20px',
              animation: 'grid-move 20s linear infinite'
            }}
          ></div>
        </div>
      )}
    </div>
  );
};

export default CyborgProfile;
