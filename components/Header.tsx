import React from 'react';
import { Section } from '../types';
import { Rocket, Globe, MessageSquare, Radar } from 'lucide-react';

interface HeaderProps {
  currentSection: Section;
  setSection: (section: Section) => void;
}

const Header: React.FC<HeaderProps> = ({ currentSection, setSection }) => {
  const navItems = [
    { id: Section.HOME, label: 'Mission Control', icon: Rocket },
    { id: Section.SOLAR_SYSTEM, label: 'Solar System', icon: Globe },
    { id: Section.DEEP_SPACE, label: 'Deep Space', icon: Radar },
    { id: Section.ASSISTANT, label: 'Nexus AI', icon: MessageSquare },
  ];

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-space-950/70 border-b border-white/10">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div 
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => setSection(Section.HOME)}
        >
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
            <span className="font-display font-bold text-white">N</span>
          </div>
          <span className="font-display font-bold text-xl tracking-wider text-white">NEXUS</span>
        </div>

        <nav className="hidden md:flex gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setSection(item.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-300 ${
                  isActive 
                    ? 'bg-white/10 text-space-accent border border-space-accent/30 shadow-[0_0_15px_rgba(56,189,248,0.2)]' 
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon size={16} />
                <span className="text-sm font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Mobile menu place holder - simplistic for this demo */}
        <div className="md:hidden text-gray-400">
           <Rocket size={24} />
        </div>
      </div>
    </header>
  );
};

export default Header;