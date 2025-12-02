import React, { useEffect, useState } from 'react';
import { ArrowRight, Star } from 'lucide-react';
import { Section } from '../types';
import { generateDailyFact } from '../services/geminiService';

interface HeroProps {
  setSection: (section: Section) => void;
}

const Hero: React.FC<HeroProps> = ({ setSection }) => {
  const [fact, setFact] = useState<string>("Initializing secure connection to deep space network...");

  useEffect(() => {
    generateDailyFact().then(setFact);
  }, []);

  return (
    <div className="relative min-h-[calc(100vh-64px)] flex flex-col items-center justify-center text-center px-4 overflow-hidden">
      
      {/* Visual Circle Background Effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-3xl -z-10 animate-pulse-slow"></div>
      
      <div className="max-w-4xl mx-auto space-y-8 animate-fade-in-up">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-space-accent mb-4">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
          LIVE DATA STREAM ACTIVE
        </div>
        
        <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-100 to-gray-400 drop-shadow-2xl">
          EXPLORE THE <br /> UNKNOWN
        </h1>
        
        <p className="text-lg md:text-2xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
          Journey through the solar system and beyond. Real-time data, AI-powered insights, and the breathtaking scale of the cosmos at your fingertips.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-8">
          <button 
            onClick={() => setSection(Section.SOLAR_SYSTEM)}
            className="group relative px-8 py-4 bg-white text-space-950 font-bold rounded-full overflow-hidden transition-all hover:scale-105 active:scale-95"
          >
            <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-blue-400 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <span className="relative flex items-center gap-2 z-10">
              Start Journey <ArrowRight size={20} />
            </span>
          </button>
          
          <button 
            onClick={() => setSection(Section.ASSISTANT)}
            className="px-8 py-4 bg-transparent border border-white/20 hover:border-white/50 text-white font-medium rounded-full transition-all hover:bg-white/5 backdrop-blur-sm"
          >
            Ask AI Assistant
          </button>
        </div>

        {/* Daily Fact Card */}
        <div className="mt-16 max-w-xl mx-auto p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md relative overflow-hidden group hover:bg-white/10 transition-colors">
            <div className="absolute top-0 left-0 w-1 h-full bg-space-accent"></div>
            <div className="flex items-start gap-3">
                <Star className="text-yellow-400 shrink-0 mt-1" size={20} fill="currentColor" />
                <div className="text-left">
                    <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-1">Cosmic Fact of the Moment</h3>
                    <p className="text-gray-100 italic">"{fact}"</p>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;