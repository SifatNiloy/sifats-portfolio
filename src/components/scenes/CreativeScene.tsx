import React from 'react';
import { Camera, Palette, Youtube, ExternalLink, Sparkles, Video } from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolioData';

export const CreativeScene: React.FC = () => {
  return (
    <section
      id="creative"
      className="relative w-full bg-[#fbfaf6] py-20 px-4 md:px-8 overflow-hidden"
    >
      <div className="w-full max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-[#1e293b]/20 pb-6 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="font-handwriting text-3xl md:text-4xl text-[#2563eb] font-bold">
                Beyond the terminal
              </span>
              <span className="text-xs font-mono text-[#64748b] bg-white/80 px-2 py-0.5 rounded border border-[#1e293b]/15">
                07 / CREATIVE WORKBENCH
              </span>
            </div>
            <p className="text-sm font-sans text-[#475569] max-w-xl">
              Software engineering is my craft; photography, motion design, and teaching are how I perceive light, systems, and stories.
            </p>
          </div>

          <div className="flex items-center gap-2 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-[#1e293b]/20 shadow-sm text-xs font-mono">
            <span className="w-2 h-2 rounded-full bg-[#f59e0b] animate-pulse" />
            <span>4 CREATIVE OUTLETS</span>
          </div>
        </div>

        {/* 4 Creative Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* CARD 1: UNSPLASH PHOTOGRAPHY */}
          <div className="relative group bg-white border-2 border-[#1e293b] rounded-xl p-6 shadow-sketch hover:shadow-sketch-lg transform -rotate-1 hover:rotate-0 transition-all duration-300 flex flex-col justify-between min-h-[250px]">
            {/* Washi Tape Strip on Top */}
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-6 bg-[#fef08a]/80 backdrop-blur-sm border-l border-r border-[#1e293b]/20 rotate-1 shadow-sm" />

            <div>
              <div className="flex items-center justify-between mb-4 pt-1">
                <div className="w-10 h-10 rounded-lg bg-[#dbeafe] border border-[#bfdbfe] flex items-center justify-center text-[#2563eb]">
                  <Camera className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-mono font-medium text-[#64748b] bg-[#f8fafc] px-2 py-0.5 rounded border border-[#e2e8f0]">
                  @sifat_niloy
                </span>
              </div>

              <h4 className="font-sketch font-bold text-xl text-[#1e293b] mb-2">
                Unsplash Photography
              </h4>
              <p className="text-xs font-sans text-[#475569] leading-relaxed mb-4">
                Atmospheric streets, architectural geometry, and raw daylight. Capturing moments with deep contrast.
              </p>
            </div>

            <a
              href="https://unsplash.com/@sifat_niloy"
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex items-center justify-between px-3.5 py-2 bg-[#f4efe6] hover:bg-[#2563eb] text-[#1e293b] hover:text-white border border-[#1e293b] rounded-lg text-xs font-mono font-bold transition-all shadow-sm"
            >
              <span>Explore Gallery</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* CARD 2: BEHANCE DESIGN */}
          <div className="relative group bg-white border-2 border-[#1e293b] rounded-xl p-6 shadow-sketch hover:shadow-sketch-lg transform rotate-1 hover:rotate-0 transition-all duration-300 flex flex-col justify-between min-h-[250px]">
            {/* Washi Tape Strip */}
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-6 bg-[#bbf7d0]/80 backdrop-blur-sm border-l border-r border-[#1e293b]/20 -rotate-2 shadow-sm" />

            <div>
              <div className="flex items-center justify-between mb-4 pt-1">
                <div className="w-10 h-10 rounded-lg bg-[#e0f2fe] border border-[#bae6fd] flex items-center justify-center text-[#0284c7]">
                  <Palette className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-mono font-medium text-[#64748b] bg-[#f8fafc] px-2 py-0.5 rounded border border-[#e2e8f0]">
                  @sifat_niloy
                </span>
              </div>

              <h4 className="font-sketch font-bold text-xl text-[#1e293b] mb-2">
                Behance Design
              </h4>
              <p className="text-xs font-sans text-[#475569] leading-relaxed mb-4">
                Interface architecture, typographic posters, and visual brand identity for digital products.
              </p>
            </div>

            <a
              href="https://www.behance.net/sifat_niloy"
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex items-center justify-between px-3.5 py-2 bg-[#f4efe6] hover:bg-[#0284c7] text-[#1e293b] hover:text-white border border-[#1e293b] rounded-lg text-xs font-mono font-bold transition-all shadow-sm"
            >
              <span>View Behance</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* CARD 3: YOUTUBE TECH */}
          <div className="relative group bg-white border-2 border-[#1e293b] rounded-xl p-6 shadow-sketch hover:shadow-sketch-lg transform -rotate-1.5 hover:rotate-0 transition-all duration-300 flex flex-col justify-between min-h-[250px]">
            {/* Washi Tape Strip */}
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-6 bg-[#fed7aa]/80 backdrop-blur-sm border-l border-r border-[#1e293b]/20 rotate-1 shadow-sm" />

            <div>
              <div className="flex items-center justify-between mb-4 pt-1">
                <div className="w-10 h-10 rounded-lg bg-[#fee2e2] border border-[#fecaca] flex items-center justify-center text-[#dc2626]">
                  <Youtube className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-mono font-medium text-[#64748b] bg-[#f8fafc] px-2 py-0.5 rounded border border-[#e2e8f0]">
                  @IMakeTutorials
                </span>
              </div>

              <h4 className="font-sketch font-bold text-xl text-[#1e293b] mb-2">
                YouTube · Tech
              </h4>
              <p className="text-xs font-sans text-[#475569] leading-relaxed mb-4">
                Hands-on coding walkthroughs, full-stack setups, and deep-dive explanations of AI systems.
              </p>
            </div>

            <a
              href="https://www.youtube.com/@IMakeTutorialsToTeachMyself"
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex items-center justify-between px-3.5 py-2 bg-[#f4efe6] hover:bg-[#dc2626] text-[#1e293b] hover:text-white border border-[#1e293b] rounded-lg text-xs font-mono font-bold transition-all shadow-sm"
            >
              <span>Watch Tutorials</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* CARD 4: YOUTUBE LIFE */}
          <div className="relative group bg-white border-2 border-[#1e293b] rounded-xl p-6 shadow-sketch hover:shadow-sketch-lg transform rotate-2 hover:rotate-0 transition-all duration-300 flex flex-col justify-between min-h-[250px]">
            {/* Washi Tape Strip */}
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-6 bg-[#bae6fd]/80 backdrop-blur-sm border-l border-r border-[#1e293b]/20 -rotate-1 shadow-sm" />

            <div>
              <div className="flex items-center justify-between mb-4 pt-1">
                <div className="w-10 h-10 rounded-lg bg-[#d1fae5] border border-[#a7f3d0] flex items-center justify-center text-[#059669]">
                  <Video className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-mono font-medium text-[#64748b] bg-[#f8fafc] px-2 py-0.5 rounded border border-[#e2e8f0]">
                  @sifatsverden
                </span>
              </div>

              <h4 className="font-sketch font-bold text-xl text-[#1e293b] mb-2">
                YouTube · Life
              </h4>
              <p className="text-xs font-sans text-[#475569] leading-relaxed mb-4">
                Quiet observation, nature journeys, and philosophical vignettes outside the screen.
              </p>
            </div>

            <a
              href="https://www.youtube.com/@sifatsverden"
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex items-center justify-between px-3.5 py-2 bg-[#f4efe6] hover:bg-[#059669] text-[#1e293b] hover:text-white border border-[#1e293b] rounded-lg text-xs font-mono font-bold transition-all shadow-sm"
            >
              <span>Explore Channel</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

        </div>
      </div>
    </section>
  );
};

