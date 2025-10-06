export type StatusType = 'online' | 'offline' | 'charging' | 'combat' | 'stealth';
export type ThemeColor = 'blue' | 'purple' | 'green' | 'red' | 'cyan';
export type ProfileSize = 'small' | 'medium' | 'large' | 'xl';

export interface CyborgSkill {
  name: string;
  level: number; // 0-100
  category: 'combat' | 'tech' | 'cyber' | 'social' | 'physical';
  icon: string;
}

export interface CyborgStats {
  health: number;
  energy: number;
  cybernetics: number;
  firewall: number;
}

export interface CyborgProfile {
  // Basic Info
  name: string;
  tagline: string;
  role: string;
  backstory: string;
  
  // Visual
  avatar: string; // SVG or image path
  themeColor: ThemeColor;
  status: StatusType;
  
  // Skills & Stats
  skills: CyborgSkill[];
  stats: CyborgStats;
  
  // Metadata
  level: number;
  experience: number;
  joinDate: string;
  lastActive: string;
  
  // Social
  connections: number;
  reputation: number;
  
  // Customization
  showStats: boolean;
  showSkills: boolean;
  showStatus: boolean;
  animated: boolean;
}

export interface ProfileCardProps {
  profile: CyborgProfile;
  size?: ProfileSize;
  variant?: 'card' | 'compact' | 'detailed' | 'avatar-only';
  interactive?: boolean;
  className?: string;
}

export interface AvatarProps {
  size?: number;
  themeColor?: ThemeColor;
  status?: StatusType;
  animated?: boolean;
  showStatus?: boolean;
  className?: string;
}

export interface StatusIndicatorProps {
  status: StatusType;
  size?: 'small' | 'medium' | 'large';
  animated?: boolean;
}

export interface SkillBarProps {
  skill: CyborgSkill;
  animated?: boolean;
  showLevel?: boolean;
}

export interface StatsDisplayProps {
  stats: CyborgStats;
  themeColor?: ThemeColor;
  animated?: boolean;
  compact?: boolean;
}

// Predefined theme configurations
export const THEME_COLORS = {
  blue: {
    primary: '#00D4FF',
    secondary: '#0099CC',
    accent: '#66E5FF',
    glow: 'rgba(0, 212, 255, 0.5)',
    gradient: 'from-blue-500 to-cyan-400'
  },
  purple: {
    primary: '#B347D9',
    secondary: '#8B2CB8',
    accent: '#D478F0',
    glow: 'rgba(179, 71, 217, 0.5)',
    gradient: 'from-purple-500 to-pink-400'
  },
  green: {
    primary: '#00FF88',
    secondary: '#00CC6A',
    accent: '#66FFAA',
    glow: 'rgba(0, 255, 136, 0.5)',
    gradient: 'from-green-400 to-emerald-400'
  },
  red: {
    primary: '#FF3366',
    secondary: '#CC1A4D',
    accent: '#FF6B8A',
    glow: 'rgba(255, 51, 102, 0.5)',
    gradient: 'from-red-500 to-pink-500'
  },
  cyan: {
    primary: '#00FFFF',
    secondary: '#00CCCC',
    accent: '#66FFFF',
    glow: 'rgba(0, 255, 255, 0.5)',
    gradient: 'from-cyan-400 to-blue-400'
  }
} as const;

// Status configurations
export const STATUS_CONFIG = {
  online: {
    label: 'Online',
    color: '#00FF88',
    icon: '●',
    description: 'Active and ready'
  },
  offline: {
    label: 'Offline',
    color: '#666666',
    icon: '●',
    description: 'Currently disconnected'
  },
  charging: {
    label: 'Charging',
    color: '#FFD700',
    icon: '⚡',
    description: 'Recharging systems'
  },
  combat: {
    label: 'Combat Mode',
    color: '#FF3366',
    icon: '⚔',
    description: 'Engaged in combat'
  },
  stealth: {
    label: 'Stealth Mode',
    color: '#9966FF',
    icon: '👁',
    description: 'Operating covertly'
  }
} as const;
