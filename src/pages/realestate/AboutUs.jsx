import React, { useState } from 'react';
import { Play, X } from 'lucide-react';
import image from "../../assets/Mask group (1).png"

export default function AboutUs() {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  return (
    <section className="relative w-full bg-white py-2 sm:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden font-sans">
      
      <div className="max-w-6xl mx-auto relative flex flex-col items-center text-center">
        
        <div className="hidden md:block absolute -top-4 right-0 lg:right-4 w-32 h-32 select-none pointer-events-none">
          <svg
            className="w-full h-full animate-[spin_16s_linear_infinite]"
            viewBox="0 0 100 100"
          >
            <path
              id="circlePath"
              d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
              fill="none"
            />
            <text className="text-[7.5px] uppercase tracking-[4px] fill-slate-700 font-light">
              <textPath href="#circlePath" startOffset="0%">
                • EXPLORE THE CITY • EXPLORE THE CITY
              </textPath>
            </text>
          </svg>
        </div>

        <h2 className="text-4xl sm:text-5xl md:text-6xl text-[#c3a878] font-serif italic tracking-wide mb-6">
          About Us
        </h2>

        <p className="max-w-2xl text-slate-600 text-xs sm:text-sm md:text-[15px] leading-relaxed font-light mb-8">
          It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using &apos;Content here, content here&apos;, making it look like readable English.
        </p>

        <button 
          type="button"
          className="bg-[#c3a878] hover:bg-[#b09464] active:scale-95 transition-all duration-200 text-white text-xs sm:text-sm font-medium tracking-wide px-8 py-3 rounded-lg shadow-sm hover:shadow-md"
        >
          Know More
        </button>
      </div>

      <div className="max-w-5xl mx-auto mt-12 sm:mt-16">
        <div className="relative rounded-[2rem] sm:rounded-[2.5rem] overflow-hidden shadow-2xl group">
          
          <img
            src={image}
            alt="Luxury Villa Ocean View Patio"
            className="w-full h-[320px] sm:h-[480px] lg:h-[580px] object-cover object-center transform group-hover:scale-105 transition-transform duration-700 ease-out"
          />

          <div className="absolute inset-0 flex items-center justify-center">
            <button
              onClick={() => setIsVideoOpen(true)}
              aria-label="Play Video"
              className="group/btn relative flex items-center justify-center w-28 h-28 sm:w-36 sm:h-36 rounded-full bg-white/30 backdrop-blur-md border border-white/50 shadow-xl transition-all duration-300 hover:scale-110 hover:bg-white/40 active:scale-95"
            >
              <div className="absolute inset-2 rounded-full border border-white/40 pointer-events-none" />
              <span className="text-white font-serif text-lg sm:text-2xl tracking-wider font-light drop-shadow-md">
                Play
              </span>
            </button>
          </div>
        </div>
      </div>

      {isVideoOpen && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fade-in"
          onClick={() => setIsVideoOpen(false)}
        >
          <div 
            className="relative w-full max-w-4xl bg-black rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setIsVideoOpen(false)}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/60 text-white/80 hover:text-white hover:bg-black/90 transition-colors"
              aria-label="Close Modal"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="relative aspect-video w-full">
              <iframe
                className="w-full h-full"
                src="https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?autoplay=1"
                title="Property Tour"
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