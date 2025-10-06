# Cyborg-SIS 🤖

**Advanced Cybernetic Profile System**

A futuristic, modular profile system featuring cyberpunk aesthetics, animated avatars, and customizable themes. Perfect for gaming platforms, portfolios, dashboards, and any application requiring a sci-fi user interface.

## ✨ Features

### 🎨 **Visual Design**
- **Cyberpunk Aesthetics**: Neon glows, circuit patterns, holographic effects
- **5 Theme Colors**: Cyber Blue, Neon Purple, Matrix Green, Combat Red, Electric Cyan
- **Animated Elements**: Pulsing cores, flowing data streams, glitch effects
- **Responsive Design**: Adapts to desktop, tablet, and mobile devices

### 🤖 **Profile Components**
- **CyborgAvatar**: Animated SVG avatar with status indicators
- **CyborgProfile**: Complete profile cards with multiple variants
- **StatusIndicator**: Real-time status display (Online, Charging, Combat, Stealth)
- **SkillBar**: Animated skill progression bars
- **StatsDisplay**: System health and performance metrics

### 🎮 **Profile: Chon Haokip-SIS**
- **Name**: Chon Haokip-SIS
- **Tagline**: "Half Human. Half Machine. 100% Future."
- **Role**: AI-Enhanced Strategist & Digital Guardian
- **Backstory**: Once human, rebuilt with advanced tech to merge logic with emotion
- **Skills**: Advanced Computation, Cyber Defense, Enhanced Reflexes, Futuristic Hacking

## 🚀 Quick Start

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd Cyborg-SIS

# Install dependencies
npm install

# Start development server
npm run dev
```

### Basic Usage

```tsx
import { CyborgProfile, chonHaokipProfile } from 'cyborg-sis';

function App() {
  return (
    <CyborgProfile
      profile={chonHaokipProfile}
      size="medium"
      variant="card"
      interactive={true}
    />
  );
}
```

## 📦 Components

### CyborgProfile
Complete profile card with customizable variants:

```tsx
<CyborgProfile
  profile={profileData}
  size="medium"           // small | medium | large | xl
  variant="card"          // card | compact | detailed | avatar-only
  interactive={true}      // Enable hover effects
  className="custom-class"
/>
```

### CyborgAvatar
Standalone animated avatar:

```tsx
<CyborgAvatar
  size={120}
  themeColor="blue"       // blue | purple | green | red | cyan
  status="online"         // online | offline | charging | combat | stealth
  animated={true}
  showStatus={true}
/>
```

### StatusIndicator
Real-time status display:

```tsx
<StatusIndicator
  status="online"
  size="medium"           // small | medium | large
  animated={true}
/>
```

## 🎨 Themes & Customization

### Available Themes
- **Cyber Blue** (`blue`): Classic cyberpunk blue with electric accents
- **Neon Purple** (`purple`): Vibrant purple with pink highlights
- **Matrix Green** (`green`): Classic matrix green with emerald tones
- **Combat Red** (`red`): Aggressive red with warning aesthetics
- **Electric Cyan** (`cyan`): Bright cyan with electric blue accents

### Custom Profile Data
```tsx
const customProfile: CyborgProfile = {
  name: "Your Name",
  tagline: "Your Custom Tagline",
  role: "Your Role",
  backstory: "Your backstory...",
  themeColor: "purple",
  status: "online",
  skills: [
    { name: "Skill Name", level: 85, category: "tech", icon: "🔧" }
  ],
  stats: {
    health: 95,
    energy: 88,
    cybernetics: 92,
    firewall: 90
  },
  // ... other properties
};
```

## 🎯 Use Cases

### Gaming Platforms
```tsx
// Gaming profile with combat focus
<CyborgProfile
  profile={gamingProfile}
  variant="detailed"
  size="large"
/>
```

### Developer Portfolios
```tsx
// Compact developer card
<CyborgProfile
  profile={developerProfile}
  variant="compact"
  size="medium"
/>
```

### Social Platforms
```tsx
// Avatar-only for social feeds
<CyborgProfile
  profile={socialProfile}
  variant="avatar-only"
  size="small"
/>
```

## 🎬 Animations & Effects

### Built-in Animations
- **Pulsing Power Core**: Animated energy center
- **Flowing Data Streams**: Moving circuit patterns
- **Glowing Eyes**: Breathing light effects
- **Status Indicators**: Real-time status changes
- **Skill Bars**: Progressive loading animations

### Background Effects
```tsx
import { CyberpunkBackground } from 'cyborg-sis';

<CyberpunkBackground
  variant="matrix"        // grid | matrix | circuit | city
  intensity="medium"      // low | medium | high
  animated={true}
/>
```

## 📱 Responsive Design

The system automatically adapts to different screen sizes:

- **Desktop**: Full-featured profiles with all animations
- **Tablet**: Optimized layouts with touch-friendly interactions
- **Mobile**: Compact designs with essential information

## 🛠️ Technical Stack

- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **Vite** for build tooling
- **SVG Animations** for smooth effects
- **CSS Custom Properties** for theming

## 📁 Project Structure

```
Cyborg-SIS/
├── src/
│   ├── components/
│   │   ├── CyborgProfile.tsx     # Main profile component
│   │   ├── CyborgAvatar.tsx      # Animated avatar
│   │   ├── StatusIndicator.tsx   # Status display
│   │   ├── SkillBar.tsx          # Skill progression
│   │   ├── StatsDisplay.tsx      # System stats
│   │   └── CyberpunkBackground.tsx # Background effects
│   ├── types/
│   │   └── cyborg.ts             # TypeScript definitions
│   ├── data/
│   │   └── profileData.ts        # Profile configurations
│   ├── styles/
│   │   └── cyberpunk.css         # Custom animations
│   └── index.ts                  # Library exports
├── public/
│   ├── cyborg-avatar.svg         # Standalone avatar
│   └── cyborg-favicon.svg        # Favicon
└── assets/                       # Exported assets
```

## 🎨 Export Assets

### SVG Avatar
- **File**: `public/cyborg-avatar.svg`
- **Size**: 200x200px
- **Format**: Scalable SVG with animations
- **Usage**: Can be used as logo, icon, or standalone avatar

### PNG Exports
```bash
# Generate PNG assets
npm run export-svg
```

## 🔧 Development

### Available Scripts
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
npm run export-svg   # Export SVG assets
```

### Custom Themes
Add new themes by extending the `THEME_COLORS` configuration:

```tsx
export const THEME_COLORS = {
  // ... existing themes
  custom: {
    primary: '#YOUR_PRIMARY',
    secondary: '#YOUR_SECONDARY',
    accent: '#YOUR_ACCENT',
    glow: 'rgba(YOUR_RGB, 0.5)',
    gradient: 'from-your-color to-your-color'
  }
};
```

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

**Cyborg-SIS** - *Half Human. Half Machine. 100% Future.*

Built with ❤️ and ⚡ for the cyberpunk future.
