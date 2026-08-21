import React, { useState } from 'react';
import { 
  Navigation, 
  Headphones, 
  ShieldCheck, 
  BookOpen, 
  Check, 
  Wifi, 
  Cpu, 
  ArrowRight, 
  X 
} from 'lucide-react';

const features = [
  {
    id: 1,
    icon: Navigation,
    iconBg: 'bg-[#ff768e]',
    title: 'Track Your Move',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Imperdiet tempus felis vitae.',
    highlighted: false
  },
  {
    id: 2,
    icon: Headphones,
    iconBg: 'bg-[#00c996]',
    title: 'Lifetime Support',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Imperdiet tempus felis vitae.',
    highlighted: true 
  },
  {
    id: 3,
    icon: ShieldCheck,
    iconBg: 'bg-[#6b7bff]',
    title: 'Top Security',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Imperdiet tempus felis vitae.',
    highlighted: false
  },
  {
    id: 4,
    icon: BookOpen,
    iconBg: 'bg-[#fba63c]',
    title: 'Professionals Guide',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Imperdiet tempus felis vitae.',
    highlighted: false
  }
];

const checklist = [
  'Use the right sales structure',
  'Make decisions with data',
  'Invest in sales enablement',
  'Use the right sales structure',
  'Make decisions with data'
];

export default function PlatformFeaturesSection() {
  const [selectedFeature, setSelectedFeature] = useState(null);
  const [cardHovered, setCardHovered] = useState(false);

  return (
    <section className="min-h-screen bg-[#fafbfc] text-[#181824] py-20 px-6 sm:px-10 lg:px-16 selection:bg-indigo-100 selection:text-indigo-600 font-outfit overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-28">

        <div className="space-y-16">
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold text-[#151329] tracking-tight leading-tight">
              Welcome To <br />
              Our Online Platform
            </h2>
            <p className="text-gray-400 text-xs sm:text-sm leading-relaxed max-w-xl mx-auto font-normal">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Luctus cum purus bibendum risus nibh cursus integer dolor, commodo. Amet, aliquam condimentum.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 xl:gap-8">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.id}
                  className="bg-white rounded-[2rem] p-8 flex flex-col items-center text-center shadow-[0_10px_35px_rgba(0,0,0,0.03)] border border-gray-100/80 hover:shadow-[0_20px_45px_rgba(147,129,255,0.12)] hover:-translate-y-1.5 transition-all duration-300 group relative"
                >
                  <div className={`w-14 h-14 ${feature.iconBg} rounded-[1.25rem] flex items-center justify-center text-white shadow-md group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-6 h-6 stroke-[2.2]" />
                  </div>

                  <h3 className="text-base font-bold text-[#1a1736] mt-6 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-400 text-xs leading-relaxed font-normal mb-8 flex-grow">
                    {feature.description}
                  </p>

                  <button
                    onClick={() => setSelectedFeature(feature)}
                    className={`w-full py-2.5 px-5 rounded-full text-xs font-medium transition-all duration-200 ${
                      feature.highlighted
                        ? 'bg-gradient-to-r from-[#9f8fff] to-[#8d79ff] text-white shadow-[0_8px_20px_rgba(147,129,255,0.35)] hover:shadow-[0_10px_24px_rgba(147,129,255,0.45)]'
                        : 'bg-white border border-[#d8d0ff] text-[#8e7bff] hover:border-[#8e7bff] hover:bg-indigo-50/40'
                    }`}
                  >
                    Read More
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center pt-8">
          
          <div className="lg:col-span-6 space-y-6 text-left">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#151329] tracking-tight">
              How It Works?
            </h2>

            <p className="text-gray-400 text-xs sm:text-sm leading-relaxed max-w-md">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Luctus cum purus bibendum risus nibh cursus integer dolor, commodo. Amet, aliquam condimentum.
            </p>

            <div className="space-y-3.5 pt-2">
              {checklist.map((item, index) => (
                <div key={index} className="flex items-center gap-3.5 group cursor-pointer">
                  <div className="w-5 h-5 rounded-full bg-[#ffaab7] flex items-center justify-center text-white shrink-0 group-hover:scale-110 transition-transform">
                    <Check className="w-3 h-3 stroke-[3]" />
                  </div>
                  <span className="text-xs sm:text-sm font-medium text-gray-600 group-hover:text-gray-900 transition-colors">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div 
            className="lg:col-span-6 relative flex justify-center items-center min-h-[380px] sm:min-h-[460px]"
            onMouseEnter={() => setCardHovered(true)}
            onMouseLeave={() => setCardHovered(false)}
          >
            <div className="absolute top-6 right-8 w-36 h-36 bg-rose-200/40 rounded-full blur-2xl pointer-events-none" />
            <div className="absolute bottom-6 left-8 w-40 h-40 bg-indigo-200/40 rounded-full blur-2xl pointer-events-none" />

            <div 
              className={`absolute top-0 right-10 sm:right-24 w-72 sm:w-80 h-44 sm:h-48 rounded-2xl p-5 sm:p-6 text-white shadow-[0_20px_40px_rgba(255,142,162,0.3)] bg-gradient-to-br from-[#ff9aa9] to-[#ff7d92] transition-all duration-500 transform ${
                cardHovered ? '-rotate-6 -translate-y-3 scale-105' : '-rotate-12'
              }`}
            >
              <div className="flex justify-between items-start">
                <span className="font-extrabold italic text-lg tracking-wider text-white/95">VISA</span>
                <div className="flex items-center gap-1.5 opacity-80">
                  <span className="text-[9px] font-bold tracking-widest uppercase">MISLAND</span>
                  <div className="w-4 h-4 rounded-full border-2 border-white/60 -ml-1"></div>
                </div>
              </div>

              <div className="mt-4 w-9 h-7 rounded-md bg-[#e3b873] border border-amber-200/60 shadow-inner flex items-center justify-center">
                <div className="w-full h-full border border-black/10 rounded-[4px] grid grid-cols-2 gap-0.5 p-0.5 opacity-40">
                  <div className="border border-black/20" />
                  <div className="border border-black/20" />
                </div>
              </div>

              <div className="mt-5 space-y-1">
                <div className="text-[10px] font-semibold tracking-wider text-white/90 uppercase">
                  S. Mostafa Esmaeili
                </div>
                <div className="text-xs font-mono tracking-widest opacity-85">
                  6219 &nbsp; 86**
                </div>
              </div>
            </div>

            <div 
              className={`absolute bottom-0 right-2 sm:right-10 w-72 sm:w-84 h-44 sm:h-52 rounded-2xl p-5 sm:p-6 text-white shadow-[0_25px_50px_rgba(147,129,255,0.35)] bg-gradient-to-br from-[#a394ff] to-[#8a75ff] z-10 transition-all duration-500 transform ${
                cardHovered ? 'rotate-2 translate-y-1 scale-105' : '-rotate-6'
              }`}
            >
              <div className="flex justify-between items-start">
                <Wifi className="w-5 h-5 rotate-90 text-white/80" />
                <div className="flex items-center gap-1.5 opacity-85">
                  <span className="text-[9px] font-bold tracking-widest uppercase">MISLAND</span>
                  <div className="w-4 h-4 rounded-full border-2 border-white/70 -ml-1"></div>
                </div>
              </div>

              <div className="mt-4 w-9 h-7 rounded-md bg-[#e3b873] border border-amber-200/60 shadow-inner flex items-center justify-center">
                <div className="w-full h-full border border-black/10 rounded-[4px] grid grid-cols-2 gap-0.5 p-0.5 opacity-40">
                  <div className="border border-black/20" />
                  <div className="border border-black/20" />
                </div>
              </div>

              <div className="mt-4 space-y-1.5">
                <div className="text-xs sm:text-sm font-outfit tracking-[0.18em] font-medium text-white/95">
                  6219 &nbsp; 8610 &nbsp; 2888 &nbsp; 8075
                </div>
                
                <div className="flex justify-between items-end pt-1">
                  <div className="text-[9px] font-mono tracking-wider opacity-90">
                    DJ. ANDERSON &nbsp;|&nbsp; 22/01
                  </div>
                  <div className="flex -space-x-2 opacity-90">
                    <div className="w-5 h-5 rounded-full bg-white/70 backdrop-blur-sm" />
                    <div className="w-5 h-5 rounded-full bg-white/40 backdrop-blur-sm" />
                  </div>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>

      {selectedFeature && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl p-8 max-w-sm w-full space-y-4 shadow-2xl relative">
            <button 
              onClick={() => setSelectedFeature(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 p-1 rounded-full hover:bg-gray-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <div className={`w-12 h-12 ${selectedFeature.iconBg} rounded-xl flex items-center justify-center text-white`}>
              <selectedFeature.icon className="w-6 h-6" />
            </div>
            <h4 className="text-lg font-bold text-gray-900">{selectedFeature.title}</h4>
            <p className="text-xs text-gray-500 leading-relaxed">
              Extended details about {selectedFeature.title.toLowerCase()}. Learn how this feature optimizes your daily money management and business workflows.
            </p>
            <button 
              onClick={() => setSelectedFeature(null)}
              className="w-full py-2.5 rounded-full text-xs font-semibold text-white bg-[#8e7bff] hover:bg-[#7b66ff] transition-colors"
            >
              Got it
            </button>
          </div>
        </div>
      )}
    </section>
  );
}