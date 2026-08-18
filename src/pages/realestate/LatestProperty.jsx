import React, { useState } from 'react';
import { 
  Bed, 
  Bath, 
  Maximize, 
  Share2, 
  Heart, 
  Plus, 
  ChevronLeft, 
  ChevronRight 
} from 'lucide-react';

const propertyListings = [
  {
    id: 1,
    title: "Townhouse for Rent",
    price: "$100 / sp.ft.",
    description: "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.",
    beds: 3,
    baths: 4,
    area: "30,000 ft",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
    agent: {
      name: "Leslie Alexander",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"
    }
  },
  {
    id: 2,
    title: "Luxury Penthouse",
    price: "$200 / sp.ft.",
    description: "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.",
    beds: 3,
    baths: 4,
    area: "30,000 ft",
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80",
    agent: {
      name: "Ronald Richards",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80"
    }
  },
  {
    id: 3,
    title: "Lavish Duplex Villa",
    price: "$350 / sp.ft.",
    description: "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.",
    beds: 3,
    baths: 4,
    area: "30,000 ft",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80",
    agent: {
      name: "Courtney Henry",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80"
    }
  },
  {
    id: 4,
    title: "Lavish Duplex Villa",
    price: "$350 / sp.ft.",
    description: "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.",
    beds: 3,
    baths: 4,
    area: "30,000 ft",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80",
    agent: {
      name: "Jenny Wilson",
      avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80"
    }
  },
  {
    id: 5,
    title: "Villa with Amazing View",
    price: "$400 / sp.ft.",
    description: "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.",
    beds: 3,
    baths: 4,
    area: "30,000 ft",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80",
    agent: {
      name: "Esther Howard",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80"
    }
  },
  {
    id: 6,
    title: "Townhouse for Rent",
    price: "$100 / sp.ft.",
    description: "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.",
    beds: 3,
    baths: 4,
    area: "30,000 ft",
    image: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=800&q=80",
    agent: {
      name: "Albert Flores",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80"
    }
  }
];

export default function LatestProperty() {
  const [favorites, setFavorites] = useState({});

  const toggleFavorite = (id) => {
    setFavorites((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const handleShare = (title) => {
    if (navigator.share) {
      navigator.share({
        title: title,
        url: window.location.href
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert(`Link copied to clipboard for: ${title}`);
    }
  };

  return (
    <section className="w-full bg-[#fbfbfd] py-16 sm:py-24 px-4 sm:px-6 lg:px-16 font-bon-script">
      <div className="max-w-7xl mx-auto">
        
        <div className="flex items-end justify-between mb-12 sm:mb-16">
          <div>
            <span className="block text-3xl sm:text-4xl lg:text-5xl text-[#c3a878] font-bon-script italic tracking-wide">
              Explore
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl text-slate-900 font-bon-serif font-normal -mt-1 sm:-mt-2">
              Latest Property
            </h2>
          </div>

          <div className="flex items-center space-x-3">
            <button
              aria-label="Previous properties"
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-slate-100 hover:bg-slate-200 active:scale-95 text-slate-600 flex items-center justify-center transition-all duration-200"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              aria-label="Next properties"
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#c3a878] hover:bg-[#b09464] active:scale-95 text-white flex items-center justify-center transition-all duration-200 shadow-md shadow-[#c3a878]/30"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {propertyListings.map((property) => (
            <div
              key={property.id}
              className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col border border-slate-100/80"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                <img
                  src={property.image}
                  alt={property.title}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                />
              </div>

              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-slate-900 text-lg font-bold tracking-tight">
                  {property.title}
                </h3>
                <p className="text-slate-400 text-xs font-normal mt-0.5 mb-3">
                  {property.price}
                </p>

                <p className="text-slate-500 text-xs leading-relaxed font-light line-clamp-3 mb-6">
                  {property.description}
                </p>

                <div className="flex items-center space-x-6 text-slate-500 text-xs pb-6 border-b border-slate-100">
                  <div className="flex items-center gap-1.5">
                    <Bed className="w-4 h-4 text-slate-600" />
                    <span>{property.beds}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Bath className="w-4 h-4 text-slate-600" />
                    <span>{property.baths}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Maximize className="w-4 h-4 text-slate-600" />
                    <span>{property.area}</span>
                  </div>
                </div>

                <div className="pt-4 flex items-center justify-between mt-auto">
                  <div className="flex items-center gap-3">
                    <img
                      src={property.agent.avatar}
                      alt={property.agent.name}
                      className="w-9 h-9 rounded-full object-cover border border-slate-100"
                    />
                    <span className="text-slate-900 font-bold text-xs">
                      {property.agent.name}
                    </span>
                  </div>

                  <div className="flex items-center space-x-1">
                    <button
                      onClick={() => handleShare(property.title)}
                      className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-50 rounded-lg transition"
                      aria-label="Share property"
                    >
                      <Share2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => toggleFavorite(property.id)}
                      className={`p-2 rounded-lg transition ${
                        favorites[property.id]
                          ? 'text-red-500 bg-red-50'
                          : 'text-slate-400 hover:text-red-500 hover:bg-slate-50'
                      }`}
                      aria-label="Save to favorites"
                    >
                      <Heart
                        className={`w-4 h-4 ${
                          favorites[property.id] ? 'fill-current' : ''
                        }`}
                      />
                    </button>
                    <button
                      onClick={() => alert(`Opening details for ${property.title}`)}
                      className="p-2 text-slate-400 hover:text-[#c3a878] hover:bg-slate-50 rounded-lg transition"
                      aria-label="Add or view more"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}