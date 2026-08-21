import React, { useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 0,
    name: 'Johnson Mark',
    location: 'California, USA',
    quote: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Luctus cum purus bibendum risus nibh cursus integer dolor, commodo. Amet, aliquam condimentum.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80',
    pos: { top: '35%', left: '50%' }
  },
  {
    id: 1,
    name: 'Sarah Jenkins',
    location: 'London, UK',
    quote: 'Imperdiet tempus felis vitae sit est quisque. Ultricies integer vel facilisis non purus sed adipiscing elit commodo volutpat.',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80',
    pos: { top: '56%', left: '14%' },
    size: 'w-16 h-16 sm:w-20 sm:h-20'
  },
  {
    id: 2,
    name: 'Alex Rivera',
    location: 'Toronto, Canada',
    quote: 'Commodo amet aliquam condimentum pretium. Risus nibh cursus integer dolor sit amet quisque tempus elit purus.',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&auto=format&fit=crop&q=80',
    pos: { top: '32%', left: '17%' },
    size: 'w-12 h-12 sm:w-14 sm:h-14'
  },
  {
    id: 3,
    name: 'Elena Rostova',
    location: 'Berlin, Germany',
    quote: 'Luctus cum purus bibendum risus nibh cursus integer dolor. Amet aliquam condimentum integer dolor sit amet.',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&auto=format&fit=crop&q=80',
    pos: { top: '48%', left: '25%' },
    size: 'w-10 h-10 sm:w-12 sm:h-12'
  },
  {
    id: 4,
    name: 'David Kim',
    location: 'Seoul, South Korea',
    quote: 'Adipiscing elit commodo volutpat integer dolor sit amet. Ultricies integer vel facilisis non purus sed adipiscing elit.',
    avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=300&auto=format&fit=crop&q=80',
    pos: { top: '74%', left: '22%' },
    size: 'w-10 h-10 sm:w-12 sm:h-12'
  },
  {
    id: 5,
    name: 'Marcus Brody',
    location: 'Sydney, Australia',
    quote: 'Tempus felis vitae sit est quisque imperdiet. Luctus cum purus bibendum risus nibh cursus integer dolor.',
    avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=300&auto=format&fit=crop&q=80',
    pos: { top: '49%', left: '77%' },
    size: 'w-14 h-14 sm:w-16 sm:h-16'
  },
  {
    id: 6,
    name: 'Chloe Bennett',
    location: 'New York, USA',
    quote: 'Purus bibendum risus nibh cursus integer dolor sit amet. Amet aliquam condimentum integer dolor.',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=300&auto=format&fit=crop&q=80',
    pos: { top: '34%', left: '84%' },
    size: 'w-12 h-12 sm:w-14 sm:h-14'
  },
  {
    id: 7,
    name: 'Liam Vance',
    location: 'Austin, USA',
    quote: 'Integer dolor sit amet, consectetur adipiscing elit commodo volutpat integer dolor sit amet.',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=300&auto=format&fit=crop&q=80',
    pos: { top: '70%', left: '75%' },
    size: 'w-10 h-10 sm:w-12 sm:h-12'
  },
  {
    id: 8,
    name: 'Mia Larsson',
    location: 'Stockholm, Sweden',
    quote: 'Condimentum pretium purus bibendum risus nibh cursus integer dolor. Sit amet quisque tempus elit purus.',
    avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=300&auto=format&fit=crop&q=80',
    pos: { top: '65%', left: '88%' },
    size: 'w-10 h-10 sm:w-12 sm:h-12'
  }
];

export default function ClientTestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isFading, setIsFading] = useState(false);

  const handlePrev = () => {
    setIsFading(true);
    setTimeout(() => {
      setActiveIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
      setIsFading(false);
    }, 150);
  };

  const handleNext = () => {
    setIsFading(true);
    setTimeout(() => {
      setActiveIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
      setIsFading(false);
    }, 150);
  };

  const selectTestimonial = (index) => {
    if (index === activeIndex) return;
    setIsFading(true);
    setTimeout(() => {
      setActiveIndex(index);
      setIsFading(false);
    }, 150);
  };

  return (
    <section className="relative min-h-[920px] bg-white text-[#181824] font-outfit py-20 px-6 sm:px-10 lg:px-16 overflow-hidden flex flex-col justify-between select-none">
      
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-100/40 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-20 right-[15%] w-60 h-60 bg-rose-100/40 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="text-center max-w-3xl mx-auto space-y-4 z-10">
        <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-black text-[#151329] tracking-tight">
          Client Testimonial
        </h2>
        <p className="text-gray-400 text-xs sm:text-sm leading-relaxed max-w-xl mx-auto font-normal">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Luctus cum purus bibendum risus
          nibh cursus integer dolor, commodo. Amet, aliquam condimentum.
        </p>
      </div>

      <div className="hidden lg:block absolute inset-0 pointer-events-none z-10">
        {testimonials.slice(1).map((item, idx) => {
          const actualIndex = idx + 1;
          const isActive = activeIndex === actualIndex;

          return (
            <button
              key={item.id}
              onClick={() => selectTestimonial(actualIndex)}
              style={{ top: item.pos.top, left: item.pos.left }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full overflow-hidden border-2 transition-all duration-500 pointer-events-auto cursor-pointer group shadow-lg ${
                item.size || 'w-12 h-12'
              } ${
                isActive 
                  ? 'border-[#9887ff] ring-4 ring-[#9887ff]/20 scale-125' 
                  : 'border-white opacity-85 hover:opacity-100 hover:scale-110 hover:border-[#ffaab7]'
              }`}
            >
              <img
                src={item.avatar}
                alt={item.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </button>
          );
        })}
      </div>

      <div className="relative max-w-xl mx-auto w-full my-auto z-20 pt-8 pb-4">
        
        <div className="flex justify-center -mb-9 relative z-30">
          <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full p-1 bg-white shadow-[0_12px_28px_rgba(0,0,0,0.08)] border border-gray-100/80">
            <img
              src={testimonials[activeIndex].avatar}
              alt={testimonials[activeIndex].name}
              className={`w-full h-full rounded-full object-cover transition-opacity duration-200 ${
                isFading ? 'opacity-40' : 'opacity-100'
              }`}
            />
          </div>
        </div>

        <div className="bg-white/95 backdrop-blur-md rounded-[2.5rem] pt-14 pb-8 px-8 sm:px-12 text-center shadow-[0_20px_50px_rgba(0,0,0,0.04)] border border-gray-100/90 relative">
          
          <div className="flex justify-center mb-3">
            <div className="flex -space-x-1 text-[#dcd6ff]">
              <Quote className="w-8 h-8 rotate-180 fill-current" />
              <Quote className="w-8 h-8 rotate-180 fill-current" />
            </div>
          </div>

          <p
            className={`text-xs sm:text-sm text-gray-500 font-normal leading-relaxed min-h-[72px] transition-opacity duration-200 ${
              isFading ? 'opacity-0' : 'opacity-100'
            }`}
          >
            {testimonials[activeIndex].quote}
          </p>
        </div>

        <div className="mt-8 flex items-center justify-center gap-6 sm:gap-8">
          <button
            onClick={handlePrev}
            aria-label="Previous Testimonial"
            className="w-9 h-9 rounded-full bg-[#ffaab7] hover:bg-[#ff93a3] text-white flex items-center justify-center transition-all duration-200 shadow-sm hover:shadow-md hover:scale-105 active:scale-95 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 stroke-[2.5]" />
          </button>

          <div className="text-center min-w-[140px]">
            <h4
              className={`text-sm sm:text-base font-extrabold text-[#151329] tracking-tight transition-opacity duration-200 ${
                isFading ? 'opacity-0' : 'opacity-100'
              }`}
            >
              {testimonials[activeIndex].name}
            </h4>
            <p
              className={`text-[11px] sm:text-xs text-gray-400 font-normal mt-0.5 transition-opacity duration-200 ${
                isFading ? 'opacity-0' : 'opacity-100'
              }`}
            >
              {testimonials[activeIndex].location}
            </p>
          </div>

          <button
            onClick={handleNext}
            aria-label="Next Testimonial"
            className="w-9 h-9 rounded-full bg-[#ffaab7] hover:bg-[#ff93a3] text-white flex items-center justify-center transition-all duration-200 shadow-sm hover:shadow-md hover:scale-105 active:scale-95 cursor-pointer"
          >
            <ArrowRight className="w-4 h-4 stroke-[2.5]" />
          </button>
        </div>

      </div>

      <div className="lg:hidden flex items-center justify-center gap-2.5 pt-4 overflow-x-auto pb-2 z-20">
        {testimonials.map((item, index) => (
          <button
            key={item.id}
            onClick={() => selectTestimonial(index)}
            className={`w-9 h-9 rounded-full overflow-hidden border-2 transition-all shrink-0 ${
              activeIndex === index
                ? 'border-[#9887ff] scale-110 shadow-md'
                : 'border-transparent opacity-60 hover:opacity-100'
            }`}
          >
            <img src={item.avatar} alt={item.name} className="w-full h-full object-cover" />
          </button>
        ))}
      </div>

    </section>
  );
}