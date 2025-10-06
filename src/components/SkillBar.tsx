import React from 'react';
import { SkillBarProps } from '../types/cyborg';

const SkillBar: React.FC<SkillBarProps> = ({
  skill,
  animated = true,
  showLevel = true
}) => {
  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'combat': return '#FF3366';
      case 'tech': return '#00D4FF';
      case 'cyber': return '#B347D9';
      case 'social': return '#00FF88';
      case 'physical': return '#FFD700';
      default: return '#666666';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'combat': return '⚔️';
      case 'tech': return '🔧';
      case 'cyber': return '💻';
      case 'social': return '🤝';
      case 'physical': return '💪';
      default: return '⚡';
    }
  };

  const color = getCategoryColor(skill.category);
  const icon = getCategoryIcon(skill.category);

  return (
    <div className="flex items-center space-x-3">
      <div className="flex items-center space-x-2 min-w-0 flex-1">
        <span className="text-sm">{icon}</span>
        <span className="text-white text-sm font-medium truncate">
          {skill.name}
        </span>
      </div>
      
      <div className="flex items-center space-x-2">
        {showLevel && (
          <span className="text-xs text-gray-400 min-w-[2rem] text-right">
            {skill.level}%
          </span>
        )}
        
        <div className="w-20 bg-gray-800 rounded-full h-2 overflow-hidden">
          <div 
            className={`h-full transition-all duration-1000 ease-out ${
              animated ? 'animate-pulse' : ''
            }`}
            style={{ 
              width: `${skill.level}%`,
              backgroundColor: color,
              boxShadow: `0 0 8px ${color}60`
            }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default SkillBar;
