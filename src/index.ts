// Main exports for the Cyborg-SIS library
export { default as CyborgProfile } from './components/CyborgProfile';
export { default as CyborgAvatar } from './components/CyborgAvatar';
export { default as StatusIndicator } from './components/StatusIndicator';
export { default as SkillBar } from './components/SkillBar';
export { default as StatsDisplay } from './components/StatsDisplay';
export { default as CyberpunkBackground } from './components/CyberpunkBackground';

// Export types
export type {
  CyborgProfile as CyborgProfileType,
  CyborgSkill,
  CyborgStats,
  ProfileCardProps,
  AvatarProps,
  StatusIndicatorProps,
  SkillBarProps,
  StatsDisplayProps,
  StatusType,
  ThemeColor,
  ProfileSize,
  GameMode
} from './types/cyborg';

export {
  THEME_COLORS,
  STATUS_CONFIG
} from './types/cyborg';

// Export profile data
export {
  chonHaokipProfile,
  profileVariations,
  demoProfiles
} from './data/profileData';
