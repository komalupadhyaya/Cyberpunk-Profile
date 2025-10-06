import { CyborgProfile } from '../types/cyborg';

export const chonHaokipProfile: CyborgProfile = {
  // Basic Info
  name: "Chon Haokip-SIS",
  tagline: "Half Human. Half Machine. 100% Future.",
  role: "AI-Enhanced Strategist & Digital Guardian",
  backstory: "Once human, rebuilt with advanced tech to merge logic with emotion. Chon thrives in both virtual and physical worlds, serving as a bridge between humanity and the digital frontier. Enhanced with quantum processors and neural interfaces, they protect the innocent while navigating the complex landscape of cybernetic evolution.",
  
  // Visual
  avatar: "/cyborg-avatar.svg",
  themeColor: "blue",
  status: "online",
  
  // Skills & Stats
  skills: [
    { name: "Advanced Computation", level: 95, category: "tech", icon: "🧠" },
    { name: "Cyber Defense", level: 88, category: "cyber", icon: "🛡️" },
    { name: "Enhanced Reflexes", level: 92, category: "physical", icon: "⚡" },
    { name: "Futuristic Hacking", level: 85, category: "cyber", icon: "💻" },
    { name: "Digital Creation", level: 90, category: "tech", icon: "🎨" },
    { name: "Strategic Analysis", level: 94, category: "combat", icon: "🎯" },
    { name: "Neural Interface", level: 87, category: "tech", icon: "🔗" },
    { name: "Quantum Processing", level: 91, category: "tech", icon: "⚛️" }
  ],
  stats: {
    health: 85,
    energy: 92,
    cybernetics: 96,
    firewall: 89
  },
  
  // Metadata
  level: 47,
  experience: 8750,
  joinDate: "2087.03.15",
  lastActive: "2 min ago",
  
  // Social
  connections: 1247,
  reputation: 9.2,
  
  // Customization
  showStats: true,
  showSkills: true,
  showStatus: true,
  animated: true
};

// Alternative theme variations
export const profileVariations = {
  purple: {
    ...chonHaokipProfile,
    themeColor: "purple" as const,
    status: "charging" as const
  },
  green: {
    ...chonHaokipProfile,
    themeColor: "green" as const,
    status: "stealth" as const
  },
  red: {
    ...chonHaokipProfile,
    themeColor: "red" as const,
    status: "combat" as const
  },
  cyan: {
    ...chonHaokipProfile,
    themeColor: "cyan" as const,
    status: "online" as const
  }
};

// Demo profiles for different use cases
export const demoProfiles = {
  gaming: {
    ...chonHaokipProfile,
    role: "Elite Cyber Warrior",
    tagline: "Dominating digital battlefields since 2087",
    skills: [
      { name: "Combat Systems", level: 98, category: "combat", icon: "⚔️" },
      { name: "Tactical Analysis", level: 95, category: "combat", icon: "🎯" },
      { name: "Weapon Mastery", level: 92, category: "combat", icon: "🔫" },
      { name: "Stealth Protocols", level: 89, category: "physical", icon: "👤" }
    ]
  },
  
  developer: {
    ...chonHaokipProfile,
    role: "Quantum Code Architect",
    tagline: "Building tomorrow's digital infrastructure",
    skills: [
      { name: "Quantum Computing", level: 96, category: "tech", icon: "⚛️" },
      { name: "Neural Networks", level: 94, category: "tech", icon: "🧠" },
      { name: "Blockchain Security", level: 91, category: "cyber", icon: "🔗" },
      { name: "AI Development", level: 93, category: "tech", icon: "🤖" }
    ]
  },
  
  social: {
    ...chonHaokipProfile,
    role: "Digital Diplomat",
    tagline: "Bridging worlds through connection",
    skills: [
      { name: "Negotiation", level: 94, category: "social", icon: "🤝" },
      { name: "Cultural Analysis", level: 89, category: "social", icon: "🌍" },
      { name: "Empathy Protocols", level: 92, category: "social", icon: "❤️" },
      { name: "Communication", level: 96, category: "social", icon: "💬" }
    ]
  }
};
