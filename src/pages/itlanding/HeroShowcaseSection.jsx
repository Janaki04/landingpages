import React, { useState } from 'react';
import { Play, X, ArrowRight, MessageSquareQuote, Check } from 'lucide-react';
import image from "../../assets/it2.png"

const teamMembers = [
  { id: 1, img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80' },
  { id: 2, img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80' },
  { id: 3, img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80' },
  { id: 4, img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80' },
];

export default function HeroShowcaseSection() {
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [emailSubscribed, setEmailSubscribed] = useState(false);

  return (
    <section className="relative font-raleway min-h-[900px] bg-gradient-to-br from-[#e8f7fa] via-[#e2f3f7] to-[#d6edf3] text-[#172b4d] pt-24 sm:pt-28 lg:pt-32 overflow-hidden flex flex-col justify-between selection:bg-[#008ba8]/20 selection:text-[#008ba8]">
      
      <div className="absolute inset-0 pointer-events-none opacity-40 -z-10">
        <svg 
          className="w-full h-full object-cover" 
          viewBox="0 0 1440 900" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M-100 200 C300 100 500 400 900 250 C1200 150 1400 300 1600 200" stroke="#0288a8" strokeWidth="1" strokeOpacity="0.18" fill="none" />
          <path d="M-100 280 C300 180 500 480 900 330 C1200 230 1400 380 1600 280" stroke="#0288a8" strokeWidth="1" strokeOpacity="0.18" fill="none" />
          <path d="M-100 360 C300 260 500 560 900 410 C1200 310 1400 460 1600 360" stroke="#0288a8" strokeWidth="1" strokeOpacity="0.18" fill="none" />
          <path d="M-100 440 C300 340 500 640 900 490 C1200 390 1400 540 1600 440" stroke="#0288a8" strokeWidth="1" strokeOpacity="0.18" fill="none" />
          <path d="M-100 520 C300 420 500 720 900 570 C1200 470 1400 620 1600 520" stroke="#0288a8" strokeWidth="1" strokeOpacity="0.18" fill="none" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 w-full py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          <div className="lg:col-span-6 space-y-6 sm:space-y-8 z-10 text-left">
            
            <h1 className="text-4xl sm:text-5xl lg:text-[3.75rem] leading-[1.12] font-black text-[#152338] tracking-tight">
              We Target the{' '}
              <span className="relative inline-block text-[#008ba8] border-b-4 border-[#008ba8]/80 pb-0.5">
                audience
              </span>{' '}
              with our{' '}
              <span className="relative inline-block text-[#008ba8] border-b-4 border-[#008ba8]/80 pb-0.5">
                ideas
              </span>
            </h1>

            <p className="text-gray-500 text-sm sm:text-base leading-relaxed max-w-md font-normal">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Imperdiet tempus felis vitae sit est quisque.
            </p>

            <div className="flex flex-wrap items-center gap-6 pt-2">
              <button 
                onClick={() => {
                  setEmailSubscribed(true);
                  setTimeout(() => setEmailSubscribed(false), 2500);
                }}
                className="px-8 py-3.5 rounded-xl bg-[#008ba8] hover:bg-[#00768f] active:scale-[0.98] text-white text-sm sm:text-base font-semibold shadow-lg shadow-[#008ba8]/25 hover:shadow-xl transition-all duration-200 cursor-pointer flex items-center gap-2"
              >
                {emailSubscribed ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Joined!</span>
                  </>
                ) : (
                  <span>Get Started</span>
                )}
              </button>

              <button
                onClick={() => setVideoModalOpen(true)}
                className="group flex items-center gap-3 cursor-pointer select-none focus:outline-none"
              >
                <div className="w-12 h-12 rounded-full bg-[#d0edf4] border-2 border-white/80 flex items-center justify-center text-[#008ba8] shadow-sm group-hover:scale-110 group-hover:bg-[#008ba8] group-hover:text-white transition-all duration-300">
                  <Play className="w-4 h-4 fill-current ml-0.5" />
                </div>
                <span className="text-sm sm:text-base font-bold text-[#008ba8] group-hover:text-[#00768f] transition-colors">
                  Watch Video
                </span>
              </button>
            </div>

          </div>

          <div className="lg:col-span-6 relative flex justify-center items-end min-h-[460px] sm:min-h-[540px]">
            
            <div className="absolute top-1/2 -translate-y-[45%] right-4 sm:right-12 w-80 sm:w-[410px] h-80 sm:h-[410px] rounded-full bg-[#008ba8] shadow-2xl -z-10" />

            <div className="absolute -bottom-4 right-0 grid grid-cols-4 gap-2 opacity-50 pointer-events-none -z-10">
              {[...Array(16)].map((_, i) => (
                <div key={i} className="w-1.5 h-1.5 rounded-full bg-[#008ba8]" />
              ))}
            </div>

            <div className="relative z-10 w-full max-w-[420px]">
              <img
                src={image}
                alt="Creative Professional"
                className="w-full h-auto object-cover rounded-b-3xl drop-shadow-[0_20px_35px_rgba(0,139,168,0.2)]"
              />
            </div>

            <div className="absolute top-28 right-0 sm:-right-4 bg-white/95 backdrop-blur-md rounded-2xl p-4 sm:p-5 shadow-[0_15px_35px_rgba(0,0,0,0.08)] border border-white/80 max-w-[240px] sm:max-w-[270px] z-20 hover:-translate-y-1 transition-all duration-300 animate-bounce [animation-duration:6s]">
              <div className="flex items-start gap-3">
                <img
                  src={image}
                  alt="Jenny Wilson"
                  className="w-9 h-9 rounded-full object-cover shrink-0 border border-teal-100"
                />
                <div className="space-y-1 text-left">
                  <h4 className="text-xs sm:text-sm font-bold text-gray-900 leading-none">Jenny Wilson</h4>
                  <p className="text-[11px] leading-tight text-gray-500 font-normal">
                    I commented on Figma. I want to add some fancy icons. Do you have any icon set?
                  </p>
                </div>
              </div>
            </div>

            <div className="absolute bottom-8 left-2 sm:-left-6 bg-white/95 backdrop-blur-md rounded-2xl p-4 sm:p-5 shadow-[0_15px_35px_rgba(0,0,0,0.08)] border border-white/80 z-20 hover:-translate-y-1 transition-all duration-300 animate-bounce [animation-duration:5s] [animation-delay:1s]">
              <div className="space-y-2.5 text-left">
                <p className="text-xs font-bold text-gray-800">Our Creative Team</p>
                <div className="flex items-center -space-x-2">
                  {teamMembers.map((member) => (
                    <img
                      key={member.id}
                      src={member.img}
                      alt="Team Member"
                      className="w-8 h-8 rounded-full border-2 border-white object-cover"
                    />
                  ))}
                  <div className="w-8 h-8 rounded-full bg-[#d0edf4] border-2 border-white flex items-center justify-center text-[11px] font-bold text-[#008ba8]">
                    5+
                  </div>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>

      <div className="w-full bg-white rounded-t-[2.5rem] sm:rounded-t-[3.5rem] py-8 sm:py-10 px-6 sm:px-12 shadow-sm border-t border-gray-100">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-around sm:justify-between gap-8 opacity-80 grayscale hover:grayscale-0 transition-all duration-300">
          
          <div className="flex items-center gap-2 cursor-pointer hover:scale-105 transition-transform">
            <div className="w-8 h-8 rounded-full border-2 border-rose-500 text-rose-500 font-bold text-[10px] flex items-center justify-center">
              50
            </div>
            <div className="leading-none text-left">
              <span className="text-xs font-extrabold tracking-widest uppercase block text-gray-800">SISTEC</span>
              <span className="text-[9px] font-bold tracking-widest uppercase text-gray-500">OCHO</span>
            </div>
          </div>

          <div className="flex flex-col items-center cursor-pointer hover:scale-105 transition-transform">
            <span className="text-lg sm:text-xl font-black italic tracking-wider text-gray-900">
              Centrum
            </span>
            <div className="w-14 h-1 bg-gradient-to-r from-teal-400 via-amber-400 to-rose-500 mt-0.5 rounded-full" />
          </div>

          <div className="flex items-center gap-2 cursor-pointer hover:scale-105 transition-transform">
            <div className="w-6 h-6 rounded-full border-4 border-dashed border-rose-500" />
            <span className="text-base sm:text-lg font-black tracking-wider uppercase text-gray-900">
              COREL
            </span>
          </div>

          <div className="flex flex-col items-end cursor-pointer hover:scale-105 transition-transform">
            <span className="text-xl sm:text-2xl font-black tracking-tighter text-[#1e4b85]">
              AMCC
            </span>
            <span className="text-[8px] font-bold tracking-wider text-gray-400 uppercase">
              Applied Micro Circuits Corporation
            </span>
          </div>

        </div>
      </div>

      {videoModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="relative w-full max-w-2xl bg-black rounded-3xl overflow-hidden shadow-2xl border border-white/20">
            <button
              onClick={() => setVideoModalOpen(false)}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/50 text-white hover:bg-white hover:text-black transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="aspect-video w-full">
              <iframe
                className="w-full h-full"
                src="https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?autoplay=1"
                title="Product Showcase Video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}

    </section>
  );
}