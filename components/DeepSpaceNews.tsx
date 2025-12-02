import React from 'react';
import { NewsItem } from '../types';
import { Calendar, ExternalLink } from 'lucide-react';

const mockNews: NewsItem[] = [
  {
    id: '1',
    title: 'James Webb Telescope Captures Ancient Galaxy Cluster',
    category: 'Deep Space',
    date: 'Oct 14, 2024',
    summary: 'The latest imagery reveals structures formed merely 500 million years after the Big Bang, offering new insights into early cosmic evolution.',
    image: 'https://picsum.photos/seed/galaxy/600/400'
  },
  {
    id: '2',
    title: 'Artemis V Mission Timeline Updated',
    category: 'Human Spaceflight',
    date: 'Oct 12, 2024',
    summary: 'NASA has adjusted the launch window for the next manned lunar landing, incorporating new safety protocols for the Orion capsule.',
    image: 'https://picsum.photos/seed/rocket/600/400'
  },
  {
    id: '3',
    title: 'New Exoplanet Found in Habitable Zone',
    category: 'Exoplanets',
    date: 'Oct 10, 2024',
    summary: 'Astronomers using the TESS observatory have confirmed a super-Earth orbiting a red dwarf star just 40 light years away.',
    image: 'https://picsum.photos/seed/planet/600/400'
  },
  {
    id: '4',
    title: 'Solar Flare Disrupts Global Radio Comms',
    category: 'Solar Physics',
    date: 'Oct 08, 2024',
    summary: 'An X-class flare erupted from sunspot AR3089 yesterday, causing a temporary blackout of high-frequency radio signals over the Pacific.',
    image: 'https://picsum.photos/seed/sun/600/400'
  }
];

const DeepSpaceNews: React.FC = () => {
  return (
    <div className="relative w-full py-20 overflow-hidden">
      {/* Cosmic Background Effects */}
      <div className="absolute inset-0 pointer-events-none -z-10">
        {/* Rotating Galaxy Center */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-900/10 rounded-full blur-[100px] animate-spin-slow"></div>
        
        {/* Drifting Nebula Clouds */}
        <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-purple-900/20 rounded-full blur-[120px] mix-blend-screen animate-pulse-slow"></div>
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-blue-900/20 rounded-full blur-[120px] mix-blend-screen animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
        
        {/* Distant Star Clusters */}
        <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-pink-900/10 rounded-full blur-[80px] animate-pulse"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-4">
          <div>
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">Deep Space Network</h2>
              <p className="text-gray-400">Latest transmissions from observatories and mission control centers.</p>
          </div>
          <button className="text-space-accent hover:text-white transition-colors text-sm font-bold tracking-widest uppercase border-b border-space-accent pb-1">
              View All Archives
          </button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {mockNews.map((news) => (
              <article 
                  key={news.id}
                  className="group bg-space-900/40 border border-white/10 rounded-2xl overflow-hidden hover:bg-space-800/60 hover:border-space-accent/30 transition-all duration-300 flex flex-col backdrop-blur-sm shadow-lg hover:shadow-[0_0_20px_rgba(56,189,248,0.15)]"
              >
                  <div className="relative h-48 overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent z-10" />
                      <img 
                          src={news.image} 
                          alt={news.title}
                          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 opacity-80 group-hover:opacity-100"
                      />
                      <span className="absolute top-3 left-3 z-20 px-2 py-1 bg-black/60 backdrop-blur-md border border-white/10 rounded text-xs font-bold text-white uppercase tracking-wider">
                          {news.category}
                      </span>
                  </div>
                  
                  <div className="p-6 flex-1 flex flex-col">
                      <div className="flex items-center gap-2 text-space-accent/80 text-xs mb-3 font-mono">
                          <Calendar size={12} />
                          <span>{news.date}</span>
                      </div>
                      
                      <h3 className="text-lg font-bold text-gray-100 mb-3 group-hover:text-space-accent transition-colors line-clamp-2 font-display">
                          {news.title}
                      </h3>
                      
                      <p className="text-gray-400 text-sm leading-relaxed mb-4 line-clamp-3 flex-1">
                          {news.summary}
                      </p>
                      
                      <div className="flex items-center gap-1 text-space-accent text-xs font-bold uppercase tracking-wider group-hover:translate-x-1 transition-transform">
                          Read Transmission <ExternalLink size={10} />
                      </div>
                  </div>
              </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DeepSpaceNews;