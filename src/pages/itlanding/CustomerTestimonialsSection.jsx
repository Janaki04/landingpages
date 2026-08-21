import React, { useState } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';

const testimonialsData = [
  {
    id: 1,
    rating: 5,
    quote:
      '“You made it so simple. My new site is so much faster and easier to work with than my old site. I just choose the page, make the change.”',
    name: 'Leslie Alexander',
    role: 'Founder',
    avatar:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
  },
  {
    id: 2,
    rating: 5,
    quote:
      '“Simply the best. Better than all the rest. I’d recommend this product to beginners and advanced users.”',
    name: 'Jacob Jones',
    role: 'Co-Founder',
    avatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80',
  },
  {
    id: 3,
    rating: 5,
    quote:
      '“I cannot believe that I have got a brand new landing page after getting Omega. It was super easy to edit and faster and easier to work.”',
    name: 'Jenny Wilson',
    role: 'Chief Marketing Officer',
    avatar:
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&auto=format&fit=crop&q=80',
  },
  {
    id: 4,
    rating: 5,
    quote:
      '“The support and attention to detail from the team is unmatched. Our conversion rates spiked significantly after launch.”',
    name: 'Guy Hawkins',
    role: 'Product Lead',
    avatar:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&auto=format&fit=crop&q=80',
  },
  {
    id: 5,
    rating: 5,
    quote:
      '“Exceptional design system and lightning-fast execution. Building new pages takes minutes instead of hours.”',
    name: 'Kristin Watson',
    role: 'Design Director',
    avatar:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&auto=format&fit=crop&q=80',
  },
];

export default function CustomerTestimonialsSection() {
  const [startIndex, setStartIndex] = useState(0);

  const visibleCards = testimonialsData.slice(startIndex, startIndex + 3);
  const displayCards =
    visibleCards.length < 3
      ? [...visibleCards, ...testimonialsData.slice(0, 3 - visibleCards.length)]
      : visibleCards;

  const handlePrev = () => {
    setStartIndex((prev) => (prev === 0 ? testimonialsData.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev === testimonialsData.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="py-24 px-6 sm:px-10 lg:px-16 bg-[#e8f7fa] font-raleway text-[#172b4d] relative selection:bg-[#008ba8]/20 selection:text-[#008ba8]">
      <div className="max-w-7xl mx-auto space-y-12 sm:space-y-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="space-y-3 text-left">
            <span className="text-xs sm:text-sm font-semibold tracking-wider text-[#008ba8] uppercase">
              TESTIMONIAL
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-[#152338] tracking-tight leading-tight">
              What our customer <br className="hidden sm:inline" />
              say about this
            </h2>
          </div>

          <div className="flex items-center gap-3 self-start sm:self-end">
            <button
              onClick={handlePrev}
              aria-label="Previous Testimonial"
              className="w-11 h-11 rounded-full bg-[#d0edf4] hover:bg-[#bce4ee] text-[#008ba8] flex items-center justify-center transition-all duration-200 active:scale-95 cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5 stroke-[2.5]" />
            </button>
            <button
              onClick={handleNext}
              aria-label="Next Testimonial"
              className="w-11 h-11 rounded-full bg-[#008ba8] hover:bg-[#007891] text-white flex items-center justify-center transition-all duration-200 active:scale-95 shadow-md shadow-[#008ba8]/20 cursor-pointer"
            >
              <ChevronRight className="w-5 h-5 stroke-[2.5]" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {displayCards.map((item, index) => (
            <div
              key={`${item.id}-${index}`}
              className="bg-white rounded-[2rem] p-8 sm:p-10 flex flex-col justify-between shadow-[0_15px_35px_rgba(0,0,0,0.03)] border border-white/80 hover:shadow-[0_20px_45px_rgba(0,139,168,0.08)] hover:-translate-y-1 transition-all duration-300 text-left"
            >
              <div className="space-y-6">
                <div className="flex items-center gap-1 text-[#f59e0b]">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>

                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed font-normal">
                  {item.quote}
                </p>
              </div>

              <div className="flex items-center gap-4 pt-8 mt-auto">
                <img
                  src={item.avatar}
                  alt={item.name}
                  className="w-12 h-12 rounded-full object-cover shrink-0 border border-gray-100"
                />
                <div className="space-y-0.5">
                  <h4 className="text-sm font-bold text-[#152338]">{item.name}</h4>
                  <p className="text-xs text-gray-400 font-medium">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}