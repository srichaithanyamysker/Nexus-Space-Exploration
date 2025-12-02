import React, { useState } from 'react';
import StarBackground from './components/StarBackground';
import Header from './components/Header';
import Hero from './components/Hero';
import PlanetExplorer from './components/PlanetExplorer';
import CosmicAssistant from './components/CosmicAssistant';
import DeepSpaceNews from './components/DeepSpaceNews';
import { Section } from './types';

const App: React.FC = () => {
  const [currentSection, setCurrentSection] = useState<Section>(Section.HOME);

  const renderSection = () => {
    switch (currentSection) {
      case Section.HOME:
        return (
          <>
            <Hero setSection={setCurrentSection} />
            <div id="news-section">
                <DeepSpaceNews />
            </div>
          </>
        );
      case Section.SOLAR_SYSTEM:
        return <PlanetExplorer />;
      case Section.ASSISTANT:
        return <CosmicAssistant />;
      case Section.DEEP_SPACE:
        return <DeepSpaceNews />;
      default:
        return <Hero setSection={setCurrentSection} />;
    }
  };

  return (
    <div className="min-h-screen text-white font-sans selection:bg-space-accent/30 selection:text-white relative">
      <StarBackground />
      <Header currentSection={currentSection} setSection={setCurrentSection} />
      <main className="relative z-10 pb-12">
        {renderSection()}
      </main>
      
      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 bg-space-950 py-8">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-500 text-sm">
            <p>© 2024 Nexus Space Exploration. All rights reserved.</p>
            <div className="flex gap-6">
                <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                <a href="#" className="hover:text-white transition-colors">Mission Status</a>
            </div>
        </div>
      </footer>
    </div>
  );
};

export default App;