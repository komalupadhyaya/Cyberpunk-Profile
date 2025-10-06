import React, { useState } from 'react';
import CyborgProfile from './components/CyborgProfile';
import CyborgAvatar from './components/CyborgAvatar';
import CyberpunkBackground from './components/CyberpunkBackground';
import { chonHaokipProfile, profileVariations, demoProfiles } from './data/profileData';
import { ThemeColor, ProfileSize } from './types/cyborg';
import './styles/cyberpunk.css';

function App() {
  const [selectedTheme, setSelectedTheme] = useState<ThemeColor>('blue');
  const [selectedSize, setSelectedSize] = useState<ProfileSize>('medium');
  const [selectedVariant, setSelectedVariant] = useState<'card' | 'compact' | 'detailed' | 'avatar-only'>('card');
  const [backgroundType, setBackgroundType] = useState<'grid' | 'matrix' | 'circuit' | 'city'>('grid');

  const currentProfile = {
    ...chonHaokipProfile,
    themeColor: selectedTheme
  };

  return (
    <div className="min-h-screen bg-black text-white relative overflow-x-hidden">
      {/* Cyberpunk Background */}
      <CyberpunkBackground variant={backgroundType} intensity="medium" animated={true} />
      
      {/* Main Content */}
      <div className="relative z-10 container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-7xl font-bold mb-4 cyber-text-glow" 
              style={{ color: '#00D4FF' }}>
            CYBORG-SIS
          </h1>
          <p className="text-xl text-gray-300 mb-8">
            Advanced Cybernetic Profile System
          </p>
          
          {/* Controls */}
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            {/* Theme Selector */}
            <div className="flex items-center space-x-2">
              <label className="text-sm text-gray-400">Theme:</label>
              <select 
                value={selectedTheme}
                onChange={(e) => setSelectedTheme(e.target.value as ThemeColor)}
                className="bg-gray-800 border border-gray-600 rounded px-3 py-1 text-white"
              >
                <option value="blue">Cyber Blue</option>
                <option value="purple">Neon Purple</option>
                <option value="green">Matrix Green</option>
                <option value="red">Combat Red</option>
                <option value="cyan">Electric Cyan</option>
              </select>
            </div>

            {/* Size Selector */}
            <div className="flex items-center space-x-2">
              <label className="text-sm text-gray-400">Size:</label>
              <select 
                value={selectedSize}
                onChange={(e) => setSelectedSize(e.target.value as ProfileSize)}
                className="bg-gray-800 border border-gray-600 rounded px-3 py-1 text-white"
              >
                <option value="small">Small</option>
                <option value="medium">Medium</option>
                <option value="large">Large</option>
                <option value="xl">Extra Large</option>
              </select>
            </div>

            {/* Variant Selector */}
            <div className="flex items-center space-x-2">
              <label className="text-sm text-gray-400">Variant:</label>
              <select 
                value={selectedVariant}
                onChange={(e) => setSelectedVariant(e.target.value as any)}
                className="bg-gray-800 border border-gray-600 rounded px-3 py-1 text-white"
              >
                <option value="card">Card</option>
                <option value="compact">Compact</option>
                <option value="detailed">Detailed</option>
                <option value="avatar-only">Avatar Only</option>
              </select>
            </div>

            {/* Background Selector */}
            <div className="flex items-center space-x-2">
              <label className="text-sm text-gray-400">Background:</label>
              <select 
                value={backgroundType}
                onChange={(e) => setBackgroundType(e.target.value as any)}
                className="bg-gray-800 border border-gray-600 rounded px-3 py-1 text-white"
              >
                <option value="grid">Cyber Grid</option>
                <option value="matrix">Matrix Rain</option>
                <option value="circuit">Circuit Pattern</option>
                <option value="city">Neon City</option>
              </select>
            </div>
          </div>
        </div>

        {/* Main Profile Display */}
        <div className="flex justify-center mb-16">
          <CyborgProfile
            profile={currentProfile}
            size={selectedSize}
            variant={selectedVariant}
            interactive={true}
          />
        </div>

        {/* Theme Variations */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-8 text-cyan-400">
            Theme Variations
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 justify-items-center">
            {Object.entries(profileVariations).map(([theme, profile]) => (
              <CyborgProfile
                key={theme}
                profile={profile}
                size="small"
                variant="compact"
                interactive={true}
              />
            ))}
          </div>
        </div>

        {/* Avatar Gallery */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-8 text-purple-400">
            Avatar Gallery
          </h2>
          <div className="flex flex-wrap justify-center gap-8">
            {Object.entries(profileVariations).map(([theme, profile]) => (
              <div key={theme} className="text-center">
                <CyborgAvatar
                  size={120}
                  themeColor={profile.themeColor}
                  status={profile.status}
                  animated={true}
                  showStatus={true}
                />
                <p className="mt-2 text-sm text-gray-400 capitalize">{theme}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Use Case Examples */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-8 text-green-400">
            Use Case Examples
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {Object.entries(demoProfiles).map(([useCase, profile]) => (
              <div key={useCase} className="text-center">
                <h3 className="text-xl font-semibold mb-4 capitalize text-yellow-400">
                  {useCase} Profile
                </h3>
                <CyborgProfile
                  profile={profile}
                  size="medium"
                  variant="card"
                  interactive={true}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Integration Guide */}
        <div className="max-w-4xl mx-auto bg-gray-900 bg-opacity-80 rounded-lg p-8 border border-gray-700">
          <h2 className="text-3xl font-bold text-center mb-6 text-cyan-400">
            Integration Guide
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-semibold mb-4 text-purple-400">React Component</h3>
              <pre className="bg-black p-4 rounded text-sm text-green-400 overflow-x-auto">
{`import { CyborgProfile } from './components';

<CyborgProfile
  profile={chonHaokipProfile}
  size="medium"
  variant="card"
  interactive={true}
/>`}
              </pre>
            </div>
            
            <div>
              <h3 className="text-xl font-semibold mb-4 text-purple-400">Avatar Only</h3>
              <pre className="bg-black p-4 rounded text-sm text-green-400 overflow-x-auto">
{`import { CyborgAvatar } from './components';

<CyborgAvatar
  size={120}
  themeColor="blue"
  status="online"
  animated={true}
/>`}
              </pre>
            </div>
          </div>
          
          <div className="mt-8 text-center">
            <p className="text-gray-300 mb-4">
              Modular, reusable, and fully customizable for any application.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <span className="px-3 py-1 bg-blue-900 rounded-full">React + TypeScript</span>
              <span className="px-3 py-1 bg-purple-900 rounded-full">Tailwind CSS</span>
              <span className="px-3 py-1 bg-green-900 rounded-full">SVG Animations</span>
              <span className="px-3 py-1 bg-red-900 rounded-full">Responsive Design</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-16 text-gray-500">
          <p>© 2087 Cyborg-SIS • Advanced Cybernetic Profile System</p>
          <p className="text-sm mt-2">Half Human. Half Machine. 100% Future.</p>
        </div>
      </div>
    </div>
  );
}

export default App;
