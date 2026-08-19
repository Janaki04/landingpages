import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import image from "../../assets/Rectangle 4102.png"
import image1 from "../../assets/Rectangle 4104.png"
import image2 from "../../assets/Rectangle 4106.png"
import image3 from "../../assets/Rectangle 4108.png"
import image4 from "../../assets/Rectangle 4109.png"  
import image5 from "../../assets/Rectangle 4110.png"  


const cityData = [
  {
    id: 1,
    city: "New York",
    country: "United State",
    image: image,
    propertiesCount: 142
  },
  {
    id: 2,
    city: "London",
    country: "United Kingdom",
    image: image1,
    propertiesCount: 98
  },
  {
    id: 3,
    city: "Hong Kong",
    country: "China",
    image: image2,
    propertiesCount: 67
  },
  {
    id: 4,
    city: "Delhi",
    country: "India",
    image: image3,
    propertiesCount: 114
  },
  {
    id: 5,
    city: "Aukland",
    country: "New Zeland",
    image: image4,
    propertiesCount: 52
  },
  {
    id: 6,
    city: "Maleborn",
    country: "Australia",
    image: image5,
    propertiesCount: 89
  },
  {
    id: 7,
    city: "Paris",
    country: "France",
    image: image3,
    propertiesCount: 120
  },
  {
    id: 8,
    city: "Tokyo",
    country: "Japan",
    image: image2,
    propertiesCount: 175
  },
  {
    id: 9,
    city: "Dubai",
    country: "United Arab Emirates",
    image: image1,
    propertiesCount: 210
  }
];

export default function ExploreCities() {
  const [currentPage, setCurrentPage] = useState(0);
  const itemsPerPage = 6;
  const totalPages = Math.ceil(cityData.length / itemsPerPage);

  const handlePrev = () => {
    setCurrentPage((prev) => (prev === 0 ? totalPages - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentPage((prev) => (prev === totalPages - 1 ? 0 : prev + 1));
  };

  const currentCities = cityData.slice(
    currentPage * itemsPerPage,
    (currentPage + 1) * itemsPerPage
  );

  return (
    <section className="w-full bg-white py-2 px-4 sm:px-6 lg:px-16 font-bon-serif">
      <div className="max-w-7xl mx-auto">
        
        <div className="flex items-end justify-between mb-10 sm:mb-12">
          <div>
            <span className="block text-3xl sm:text-4xl lg:text-5xl text-[#c3a878] font-bon-script italic tracking-wide">
              Explore
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl text-slate-900 font-bon-serif -mt-1 sm:-mt-2">
              Cities
            </h2>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={handlePrev}
              aria-label="Previous page"
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-slate-100 hover:bg-slate-200 active:scale-95 text-slate-600 flex items-center justify-center transition-all duration-200"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              aria-label="Next page"
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#c3a878] hover:bg-[#b09464] active:scale-95 text-white flex items-center justify-center transition-all duration-200 shadow-md shadow-[#c3a878]/30"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {currentCities.map((item) => (
            <div
              key={item.id}
              onClick={() => alert(`Navigating to luxury properties in ${item.city}`)}
              className="group cursor-pointer rounded-2xl overflow-hidden bg-[#0c1829] flex flex-col shadow-lg transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl"
            >
              <div className="relative w-full aspect-[4/3] overflow-hidden bg-slate-200">
                <img
                  src={item.image}
                  alt={`${item.city}, ${item.country}`}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                  loading="lazy"
                />
              </div>

              <div className="p-5 sm:p-6 bg-[#0c1829] flex items-center justify-between">
                <div>
                  <h3 className="text-white text-base sm:text-lg font-bold tracking-wide group-hover:text-[#c3a878] transition-colors">
                    {item.city}
                  </h3>
                  <p className="text-slate-400 text-xs sm:text-sm font-light mt-0.5">
                    {item.country}
                  </p>
                </div>
                <span className="text-[11px] font-medium tracking-wider text-slate-500 uppercase">
                  {item.propertiesCount} listings
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}