import React, { useState } from 'react';
import { 
  Menu, 
  X, 
  Search, 
  MapPin, 
  DollarSign, 
  Home, 
  ChevronUp, 
  ChevronDown, 
  Phone, 
  Mail,
  Grid
} from 'lucide-react';
import Navbar from './Navbar';
import image from "../../assets/Mask group.png"

const slides = [
  {
    id: 1,
    title: "Signature Homes",
    headingLine1: "All homes are for a lifetime.",
    headingLine2: "This one is once in a lifetime.",
    image: image,
    defaultLocation: "Ahmedabad, India",
    defaultPrice: "$1000 - $10,000",
    defaultType: "Apartment"
  },
  {
    id: 2,
    title: "Exclusive Living",
    headingLine1: "Where elegance meets comfort.",
    headingLine2: "A timeless sanctuary awaits.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=80",
    defaultLocation: "Mumbai, India",
    defaultPrice: "$2500 - $15,000",
    defaultType: "Villa"
  },
  {
    id: 3,
    title: "Prime Residences",
    headingLine1: "Crafted for luxury living.",
    headingLine2: "Designed to inspire every day.",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=2000&q=80",
    defaultLocation: "Bengaluru, India",
    defaultPrice: "$1500 - $12,000",
    defaultType: "Penthouse"
  },
  {
    id: 4,
    title: "Coastal Retreats",
    headingLine1: "Wake up to serene ocean views.",
    headingLine2: "Peace and grandeur combined.",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=2000&q=80",
    defaultLocation: "Goa, India",
    defaultPrice: "$3000 - $20,000",
    defaultType: "Beach Villa"
  },
  {
    id: 5,
    title: "Skyline Suites",
    headingLine1: "Rise above the city lights.",
    headingLine2: "Modern sophistication redefined.",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=2000&q=80",
    defaultLocation: "Delhi NCR, India",
    defaultPrice: "$2000 - $18,000",
    defaultType: "Duplex"
  }
];

export default function RealEstateHero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [filters, setFilters] = useState({
    location: "Ahmedabad, India",
    price: "$1000 - $10,000",
    type: "Apartment"
  });

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    alert(`Searching properties in ${filters.location} | Price: ${filters.price} | Type: ${filters.type}`);
  };

  return (
    <div className="relative min-h-screen bg-[#fff] flex flex-col font-bon-serif selection:bg-[#c3a878] selection:text-white">
      <div className="relative min-h-[90vh] lg:min-h-[80vh] flex flex-col overflow-hidden">
        {slides.map((slide, idx) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              idx === currentSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-105 pointer-events-none'
            } transition-transform duration-1000`}
          >
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0c1829]/90 via-[#0c1829]/40 to-transparent lg:w-3/5" />
            <div className="absolute inset-0 bg-black/25" />
          </div>
        ))}

       <Navbar/>
        <div className="relative z-20 flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 flex items-center">
          <div className="grid grid-cols-12 w-full items-center py-12 lg:py-0">
            <div className="col-span-12 lg:col-span-1 flex lg:flex-col items-center justify-between lg:justify-center gap-4 mb-6 lg:mb-0 text-white/70">
              <button 
                onClick={prevSlide}
                className="p-1.5 hover:text-white hover:bg-white/10 rounded-full transition"
                aria-label="Previous Slide"
              >
                <ChevronUp className="w-5 h-5" />
              </button>
              
              <div className="flex lg:flex-col items-center gap-2">
                <span className="text-xs tracking-widest font-mono text-white">
                  {slides[currentSlide].id}
                </span>
                <div className="w-8 lg:w-px h-px lg:h-12 bg-white/30" />
                <span className="text-xs tracking-widest font-mono text-white/50">
                  {slides.length}
                </span>
              </div>

              <button 
                onClick={nextSlide}
                className="p-1.5 hover:text-white hover:bg-white/10 rounded-full transition"
                aria-label="Next Slide"
              >
                <ChevronDown className="w-5 h-5" />
              </button>
            </div>
            <div className="col-span-12 lg:col-span-11 lg:pl-10 space-y-4 max-w-2xl">
              <h2 className="text-[#c3a878] text-3xl sm:text-4xl md:text-5xl font-bon-script italic tracking-wide">
                {slides[currentSlide].title}
              </h2>
              <h1 className="text-white text-3xl sm:text-5xl md:text-5xl font-bon-serif font-light leading-[1.15] tracking-tight">
                {slides[currentSlide].headingLine1} <br className="hidden sm:inline" />
                <span className="text-white/95">{slides[currentSlide].headingLine2}</span>
              </h1>
            </div>

          </div>
        </div>

      </div>
      <div className="relative z-30 max-w-5xl mx-auto w-full px-4 sm:px-6 -mt-16 lg:-mt-12 mb-12">
        <form 
          onSubmit={handleSearch}
          className="bg-white rounded-2xl shadow-2xl p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-center border border-slate-100"
        >
          <div className="flex items-center gap-3 px-3 py-2 border-b sm:border-b-0 sm:border-r border-slate-100">
            <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 shrink-0">
              <MapPin className="w-5 h-5" />
            </div>
            <div className="flex flex-col flex-1 min-w-0">
              <label className="flex text-xs font-bold text-slate-900 tracking-wider">Location</label>
              <input
                type="text"
                value={filters.location}
                onChange={(e) => setFilters({ ...filters, location: e.target.value })}
                className="text-xs text-slate-500 bg-transparent focus:outline-none truncate"
                placeholder="City, Country"
              />
            </div>
          </div>
          <div className="flex items-center gap-3 px-3 py-2 border-b sm:border-b-0 lg:border-r border-slate-100">
            <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 shrink-0">
              <DollarSign className="w-5 h-5" />
            </div>
            <div className="flex flex-col flex-1 min-w-0">
              <label className="flex text-xs font-bold text-slate-900 tracking-wider">Price</label>
              <input
                type="text"
                value={filters.price}
                onChange={(e) => setFilters({ ...filters, price: e.target.value })}
                className="text-xs text-slate-500 bg-transparent focus:outline-none truncate"
                placeholder="Min - Max"
              />
            </div>
          </div>
          <div className="flex items-center gap-3 px-3 py-2 border-b sm:border-b-0 sm:border-r lg:border-r-0 border-slate-100">
            <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 shrink-0">
              <Home className="w-5 h-5" />
            </div>
            <div className="flex flex-col flex-1 min-w-0">
              <label className="text-xs flex font-bold text-slate-900 tracking-wider">Type of Property</label>
              <select
                value={filters.type}
                onChange={(e) => setFilters({ ...filters, type: e.target.value })}
                className="text-xs text-slate-500 bg-transparent focus:outline-none cursor-pointer"
              >
                <option value="Apartment">Apartment</option>
                <option value="Villa">Villa</option>
                <option value="Penthouse">Penthouse</option>
                <option value="Duplex">Duplex</option>
                <option value="Commercial">Commercial</option>
              </select>
            </div>
          </div>
          <div className="w-full">
            <button
              type="submit"
              className="w-full bg-[#c3a878] hover:bg-[#b09464] active:scale-[0.98] transition-all text-white font-medium py-3.5 px-6 rounded-xl flex items-center justify-center gap-2.5 shadow-md shadow-[#c3a878]/25"
            >
              <Search className="w-4 h-4 text-white/90" />
              <span className="text-start text-sm tracking-wide">Search</span>
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}