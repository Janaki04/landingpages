import React, { useState } from 'react';
import { Phone, Star, ChevronLeft, ChevronRight } from 'lucide-react';

const agents = [
  {
    id: 1,
    name: "Jane Cooper",
    phone: "(319) 555-0115",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 2,
    name: "Leslie Alexander",
    phone: "(671) 555-0110",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 3,
    name: "Darlene Robertson",
    phone: "(303) 555-0105",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 4,
    name: "Arlene McCoy",
    phone: "(270) 555-0117",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80"
  }
];

const testimonialsData = [
  {
    id: 1,
    rating: 5,
    quote: "You made it so simple. My new site is so much faster and easier to work with than my old site. I just choose the page, make the change.",
    author: "Leslie Alexander",
    role: "Founder",
    avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=200&q=80"
  },
  {
    id: 2,
    rating: 5,
    quote: "Simply the best. Better than all the rest. I’d recommend this product to beginners and advanced users.",
    author: "Jacob Jones",
    role: "Co-Founder",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80"
  },
  {
    id: 3,
    rating: 5,
    quote: "I cannot believe that I have got a brand new landing page after getting Omega. It was super easy to edit and faster and easier to work.",
    author: "Jenny Wilson",
    role: "Chief Marketing Officer",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80"
  },
  {
    id: 4,
    rating: 5,
    quote: "Exceptional luxury properties and unmatched advisory service. They helped us find our dream penthouse in record time.",
    author: "Robert Fox",
    role: "Managing Director",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80"
  },
  {
    id: 5,
    rating: 5,
    quote: "The seamless process from touring to closing exceeded all our expectations. Truly a first-class real estate experience.",
    author: "Kristin Watson",
    role: "Architectural Designer",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80"
  }
];

export default function AgentsAndTestimonials() {
  const [currentTestimonialIndex, setCurrentTestimonialIndex] = useState(0);
  const itemsPerPage = 3;
  const maxIndex = Math.max(0, testimonialsData.length - itemsPerPage);

  const handlePrevTestimonial = () => {
    setCurrentTestimonialIndex((prev) => (prev > 0 ? prev - 1 : maxIndex));
  };

  const handleNextTestimonial = () => {
    setCurrentTestimonialIndex((prev) => (prev < maxIndex ? prev + 1 : 0));
  };

  const visibleTestimonials = testimonialsData.slice(
    currentTestimonialIndex,
    currentTestimonialIndex + itemsPerPage
  );

  return (
    <div className="w-full bg-[#f8faff] text-slate-800 font-sans selection:bg-[#c3a878] selection:text-white">
      
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-16 pt-8 sm:pt-8 pb-16">
        <div className="mb-12">
          <span className="flex text-3xl sm:text-4xl lg:text-5xl text-[#c3a878] font-serif italic tracking-wide">
            Explore
          </span>
          <h2 className="text-start text-3xl sm:text-4xl lg:text-5xl text-slate-900 font-serif font-normal -mt-1 sm:-mt-2">
            Our Agents
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {agents.map((agent) => (
            <div 
              key={agent.id} 
              className="relative group flex flex-col items-center"
            >
              <div className="relative w-full aspect-[4/5] rounded-[2rem] overflow-hidden bg-slate-200 shadow-md transition-all duration-500 group-hover:shadow-xl">
                <img
                  src={agent.image}
                  alt={agent.name}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>

              <div className="w-[84%] -mt-10 relative z-10 bg-[#0c1829] text-white py-3.5 px-4 rounded-xl shadow-xl flex flex-col items-center justify-center transition-all duration-300 group-hover:bg-[#12223a] group-hover:-translate-y-1">
                <h3 className="text-sm font-bold tracking-wide text-white">
                  {agent.name}
                </h3>
                <a
                  href={`tel:${agent.phone.replace(/[^0-9]/g, '')}`}
                  className="flex items-center gap-1.5 text-[11px] text-slate-400 hover:text-[#c3a878] transition-colors mt-0.5"
                >
                  <Phone className="w-3 h-3 rotate-[15deg]" />
                  <span>{agent.phone}</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-16 pb-20 sm:pb-28">
        <div className="flex items-end justify-between mb-12">
          <div>
            <span className="flex text-3xl sm:text-4xl lg:text-5xl text-[#c3a878] font-serif italic tracking-wide">
              Explore
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl text-slate-900 font-serif font-normal -mt-1 sm:-mt-2">
              Our Testimonials
            </h2>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={handlePrevTestimonial}
              aria-label="Previous testimonials"
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-slate-100 hover:bg-slate-200 active:scale-95 text-slate-600 flex items-center justify-center transition-all duration-200"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNextTestimonial}
              aria-label="Next testimonials"
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#c3a878] hover:bg-[#b09464] active:scale-95 text-white flex items-center justify-center transition-all duration-200 shadow-md shadow-[#c3a878]/30"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {visibleTestimonials.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-100/80 flex flex-col justify-between hover:shadow-lg transition-all duration-300"
            >
              <div>
                <div className="flex items-center space-x-1 text-amber-400 mb-5">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>

                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-normal mb-8">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="flex items-center gap-3.5 pt-4">
                <img
                  src={item.avatar}
                  alt={item.author}
                  className="w-10 h-10 rounded-full object-cover border border-slate-100"
                />
                <div className="flex flex-col">
                  <span className="text-slate-900 font-bold text-xs sm:text-sm">
                    {item.author}
                  </span>
                  <span className="text-slate-400 text-[11px] sm:text-xs font-light">
                    {item.role}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}