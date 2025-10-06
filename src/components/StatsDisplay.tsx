import React from 'react';
import { StatsDisplayProps, THEME_COLORS } from '../types/cyborg';

const StatsDisplay: React.FC<StatsDisplayProps> = ({
  stats,
  themeColor = 'blue',
  animated = true,
  compact = false
}) => {
  const theme = THEME_COLORS[themeColor];

  const statConfig = [
    { key: 'health', label: 'Health', icon: '❤️', color: '#FF3366' },
    { key: 'energy', label: 'Energy', icon: '⚡', color: '#FFD700' },
    { key: 'cybernetics', label: 'Cyber', icon: '🔧', color: theme.primary },
    { key: 'firewall', label: 'Firewall', icon: '🛡️', color: '#00FF88' }
  ];

  if (compact) {
    return (
      <div className="grid grid-cols-2 gap-2">
        {statConfig.map(({ key, label, icon, color }) => (
          <div key={key} className="flex items-center space-x-2">
            <span className="text-xs">{icon}</span>
            <div className="flex-1 bg-gray-800 rounded-full h-1.5 overflow-hidden">
              <div 
                className={`h-full transition-all duration-1000 ${animated ? 'animate-pulse' : ''}`}
                style={{ 
                  width: `${stats[key as keyof typeof stats]}%`,
                  backgroundColor: color,
                  boxShadow: `0 0 6px ${color}60`
                }}
              ></div>
            </div>
            <span className="text-xs text-gray-400 min-w-[2rem]">
              {stats[key as keyof typeof stats]}%
            </span>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <h3 className="text-white font-semibold mb-3 flex items-center">
        <span className="mr-2">📊</span>
        System Status
      </h3>
      
      <div className="grid grid-cols-2 gap-4">
        {statConfig.map(({ key, label, icon, color }) => (
          <div key={key} className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span className="text-sm">{icon}</span>
                <span className="text-white text-sm font-medium">{label}</span>
              </div>
              <span className="text-xs text-gray-400">
                {stats[key as keyof typeof stats]}%
              </span>
            </div>
            
            <div className="bg-gray-800 rounded-full h-2 overflow-hidden">
              <div 
                className={`h-full transition-all duration-1000 ease-out ${
                  animated ? 'animate-pulse' : ''
                }`}
                style={{ 
                  width: `${stats[key as keyof typeof stats]}%`,
                  backgroundColor: color,
                  boxShadow: `0 0 10px ${color}60`
                }}
              ></div>
            </div>
          </div>
        ))}
      </div>
      
      {/* Overall system health indicator */}
      <div className="mt-4 p-3 bg-gray-800 bg-opacity-50 rounded-lg border border-gray-700">
        <div className="flex items-center justify-between">
          <span className="text-white text-sm font-medium">System Integrity</span>
          <span 
            className="text-sm font-bold"
            style={{ 
              color: theme.primary 
            }}
          >
            {Math.round((stats.health + stats.energy + stats.cybernetics + stats.firewall) / 4)}%
          </span>
        </div>
        
        <div className="mt-2 bg-gray-900 rounded-full h-2 overflow-hidden">
          <div 
            className={`h-full transition-all duration-1500 ease-out ${
              animated ? 'animate-pulse' : ''
            }`}
            style={{ 
              width: `${(stats.health + stats.energy + stats.cybernetics + stats.firewall) / 4}%`,
              backgroundColor: theme.primary,
              boxShadow: `0 0 15px ${theme.glow}`
            }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default StatsDisplay;
