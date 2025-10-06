import React from 'react';
import { StatusIndicatorProps, STATUS_CONFIG } from '../types/cyborg';

const StatusIndicator: React.FC<StatusIndicatorProps> = ({
  status,
  size = 'medium',
  animated = true
}) => {
  const config = STATUS_CONFIG[status];
  
  const sizeClasses = {
    small: 'px-2 py-1 text-xs',
    medium: 'px-3 py-1.5 text-sm',
    large: 'px-4 py-2 text-base'
  };

  const iconSizes = {
    small: 'text-xs',
    medium: 'text-sm',
    large: 'text-base'
  };

  return (
    <div className={`
      inline-flex items-center space-x-2 rounded-full border
      ${sizeClasses[size]} ${animated ? 'animate-pulse' : ''}
      bg-gray-800 bg-opacity-80 backdrop-blur-sm
    `}
    style={{
      borderColor: config.color,
      boxShadow: `0 0 10px ${config.color}40`
    }}>
      <span 
        className={`${iconSizes[size]} ${animated ? 'animate-bounce' : ''}`}
        style={{ color: config.color }}
      >
        {config.icon}
      </span>
      <span className="text-white font-medium">
        {config.label}
      </span>
      
      {/* Pulse effect for active statuses */}
      {animated && (status === 'online' || status === 'combat') && (
        <div 
          className="absolute inset-0 rounded-full animate-ping"
          style={{ 
            backgroundColor: config.color,
            opacity: 0.2
          }}
        ></div>
      )}
    </div>
  );
};

export default StatusIndicator;
