import React, { useState } from 'react';
import PrimaryButton from '../../components/ui/PrimaryButton';

const Listing = ({ onOrder, onBack }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const carsPerPage = 6;

  const cars = [
    {
      id: 1,
      model: "Honda Civic Turbo",
      image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEh7sheXRf3yLjz8Xih_k4gBj6lh8d3o_4unEVeR5gQ1gvN1CG9IJRz4KEOR-kE4hN_OfN1wuJmT8-_98QyRYZM6UCx7lWNnbNlJy7B9qyrAVvmT8UG7_4HuN38tQ2ASlx6jQG5p16dKJIR-naF5lzMm5pUSkNS260kGiR93gMKpZ58G7c8i2v04tRRW6Q/s1024/2022_honda_civic_rs_turbo_00.jpg",
      description: "Sporty compact sedan with turbocharged engine and advanced safety features.",
      price: "$25,500",
      category: "sedan",
      features: ["Turbo Engine", "LED Headlights", "Apple CarPlay", "Safety Sense"],
      rating: 4.8,
      year: 2024,
      mileage: "32 MPG",
      transmission: "CVT"
    },
    {
      id: 2,
      model: "Toyota Camry Hybrid",
      image: "https://images.pexels.com/photos/170811/pexels-photo-170811.jpeg",
      description: "Fuel-efficient midsize sedan with premium interior and smooth hybrid drive.",
      price: "$31,200",
      category: "sedan",
      features: ["Hybrid", "Leather Seats", "Sunroof", "JBL Audio"],
      rating: 4.7,
      year: 2024,
      mileage: "52 MPG",
      transmission: "eCVT"
    },
    {
      id: 3,
      model: "2025 Toyota GR Supra",
      image: "https://d3amihv3gny8d3.cloudfront.net/ToyotaNewBern/research/2025/supra/images/mlp-img-perf.jpg",
      description: "Iconic sports car with 5.0L V8 engine and aggressive styling.",
      price: "$56,250",
      category: "sports",
      features: ["5.0L V8", "Sport Suspension", "Premium Sound", "Track Apps"],
      rating: 4.9,
      year: 2024,
      mileage: "18 MPG",
      transmission: "10-Speed Auto"
    },
    {
      id: 4,
      model: "Chevrolet Camaro",
      image: "https://chevrolet.com.ph/wp-content/uploads/2022/06/camaro-Garnet-Red-Tincoat-Metallic-min.png",
      description: "An iconic sports car with bold design, precision thrills, advanced performance, aerodynamic sculpting, and driver-centric technologies.",
      price: "$48,890",
      category: "sports",
      features: ["6.2L V8", "Magnetic Ride Control", "Performance Exhaust", "Brembo Brakes"],
      rating: 4.9,
      year: 2024,
      mileage: "26 MPG",
      transmission: "8-Speed Paddle Shift with Automatic Modes"
    },
    {
      id: 5,
      model: "BMW 3 Series",
      image: "https://images.pexels.com/photos/3729464/pexels-photo-3729464.jpeg",
      description: "Luxury sports sedan with precision handling and premium technology.",
      price: "$45,500",
      category: "luxury",
      features: ["M Sport Package", "Heated Seats", "Head-Up Display", "Parking Assist"],
      rating: 4.8,
      year: 2024,
      mileage: "30 MPG",
      transmission: "8-Speed Auto"
    },
    {
      id: 6,
      model: "Audi A4 Quattro",
      image: "https://images.pexels.com/photos/1149831/pexels-photo-1149831.jpeg",
      description: "Sophisticated luxury compact with legendary quattro all-wheel drive.",
      price: "$43,900",
      category: "luxury",
      features: ["Quattro AWD", "Virtual Cockpit", "Bang & Olufsen", "Driver Assistance"],
      rating: 4.7,
      year: 2024,
      mileage: "29 MPG",
      transmission: "7-Speed Auto"
    },
    {
      id: 7,
      model: "Mercedes C-Class",
      image: "https://images.pexels.com/photos/2365572/pexels-photo-2365572.jpeg",
      description: "Elegant luxury sedan with cutting-edge technology and premium comfort.",
      price: "$48,200",
      category: "luxury",
      features: ["MBUX System", "Ambient Lighting", "Burmester Audio", "Active Safety"],
      rating: 4.9,
      year: 2024,
      mileage: "28 MPG",
      transmission: "9-Speed Auto"
    },
    {
      id: 8,
      model: "Tesla Model 3",
      image: "https://images.pexels.com/photos/358189/pexels-photo-358189.jpeg",
      description: "All-electric sedan with autopilot and instant acceleration.",
      price: "$44,000",
      category: "electric",
      features: ["Autopilot", "Supercharging", "Glass Roof", "Premium Interior"],
      rating: 4.8,
      year: 2024,
      mileage: "134 MPGe",
      transmission: "Single-Speed"
    },
    {
      id: 9,
      model: "Kia EV6",
      image: "https://d1hv7ee95zft1i.cloudfront.net/custom/car-model-photo/original/kia-ev6-673ade4903fc1.webp",
      description: "A sleek all-electric crossover that delivers instant power, long range, and cutting-edge technology.",
      price: "$49,500",
      category: "electric",
      features: ["Vehicle-to-Load (V2L)", "360° Camera", "Lane Keep Assist", "Touchscreen Display"],
      rating: 4.8,
      year: 2024,
      mileage: "117 MPGe",
      transmission: "Single-Speed Automatic Transmission"
    },
    {
      id: 10,
      model: "Hyundai Tucson Hybrid",
      image: "https://www.huttonandmeade.com/images/new-brands/hyundai/tucson-hybrid/tucson-hybrid-01.webp?v=1.001",
      description: "Modern SUV with hybrid efficiency and spacious, tech-filled interior.",
      price: "$34,800",
      category: "suv",
      features: ["Hybrid AWD", "Panoramic Sunroof", "Smart Sense", "Wireless Charging"],
      rating: 4.6,
      year: 2024,
      mileage: "38 MPG",
      transmission: "6-Speed Auto"
    },
    {
      id: 11,
      model: "Chevrolet Tahoe RST",
      image: "https://www.autoindustriya.com/cdn-cgi/image/width=1280,quality=60,format=auto/images/posts/post22866.jpg",
      description: "Full-size SUV with powerful V8 and premium towing capabilities.",
      price: "$68,500",
      category: "suv",
      features: ["6.2L V8", "Magnetic Ride", "Premium Package", "Towing Package"],
      rating: 4.7,
      year: 2024,
      mileage: "17 MPG",
      transmission: "10-Speed Auto"
    }
  ];

  const categories = [
    { id: 'all', name: 'All Vehicles', icon: '🚗' },
    { id: 'sedan', name: 'Sedans', icon: '🚙' },
    { id: 'suv', name: 'SUVs', icon: '🚘' },
    { id: 'sports', name: 'Sports', icon: '🏎️' },
    { id: 'luxury', name: 'Luxury', icon: '💎' },
    { id: 'electric', name: 'Electric', icon: '⚡' }
  ];

  const filteredCars = cars.filter(car => {
    const matchesSearch = car.model.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || car.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const indexOfLastCar = currentPage * carsPerPage;
  const indexOfFirstCar = indexOfLastCar - carsPerPage;
  const currentCars = filteredCars.slice(indexOfFirstCar, indexOfLastCar);
  const totalPages = Math.ceil(filteredCars.length / carsPerPage);

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black">
      {/* Header */}
      <nav className="bg-black/80 backdrop-blur-md shadow-2xl py-4 sm:py-6 px-4 sm:px-6 sticky top-0 z-40 border-b border-red-500/30">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-orange-400 hover:text-orange-300 font-semibold transition-colors group w-full sm:w-auto justify-center sm:justify-start"
          >
            <span className="group-hover:-translate-x-1 transition-transform">←</span>
            Back to Home
          </button>
          <h1 className="text-2xl sm:text-3xl font-bold text-white text-center bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent order-first sm:order-none">
            Premium Vehicle Collection
          </h1>
          <div className="text-base sm:text-lg text-gray-300 font-medium bg-gray-800/50 px-3 sm:px-4 py-2 rounded-full w-full sm:w-auto text-center border border-red-500/30">
            {filteredCars.length} Vehicles Available
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {/* Hero Section */}
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-4">
            DISCOVER YOUR <span className="bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">PERFECT DRIVE</span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto">
            Explore our curated collection of premium vehicles, each engineered for exceptional performance and luxury.
          </p>
        </div>

        {/* Search and Filter Section */}
        <div className="bg-gray-800/60 backdrop-blur-sm rounded-3xl shadow-xl p-6 sm:p-8 mb-8 sm:mb-12 border border-red-500/30">
          {/* Search Bar - Moved to Top */}
          <div className="mb-6">
            <div className="relative max-w-2xl mx-auto">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <span className="text-gray-400 text-lg">🔍</span>
              </div>
              <input
                type="text"
                placeholder="Search vehicles by model name..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full pl-12 pr-4 py-4 border border-red-500/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent bg-gray-700/50 text-white placeholder-gray-400 text-lg"
              />
            </div>
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map(category => (
              <button
                key={category.id}
                onClick={() => {
                  setSelectedCategory(category.id);
                  setCurrentPage(1);
                }}
                className={`flex items-center gap-2 px-4 sm:px-5 py-3 rounded-full font-medium transition-all duration-300 text-sm sm:text-base border ${
                  selectedCategory === category.id
                    ? 'bg-gradient-to-r from-orange-500 to-red-600 text-white shadow-lg transform scale-105 border-orange-400/50'
                    : 'bg-gray-700/80 text-gray-300 hover:bg-gray-600 border-red-500/30 hover:border-orange-400/50'
                }`}
              >
                <span className="text-lg">{category.icon}</span>
                <span>{category.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mb-8 sm:mb-12">
          {[
            { number: "11+", label: "Total Models" },
            { number: "4.8★", label: "Avg Rating" },
            { number: "2024", label: "Latest Year" },
            { number: "5", label: "Categories" }
          ].map((stat, index) => (
            <div key={index} className="text-center p-4 sm:p-6 rounded-2xl bg-gray-800/50 backdrop-blur-sm transition-all  duration-500 group border border-red-500/30 hover:border-orange-400/50">
              <div className="text-xl sm:text-2xl font-bold text-orange-400 mb-2">{stat.number}</div>
              <div className="text-sm text-gray-300">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Car Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-8 mb-8 sm:mb-12">
          {currentCars.map(car => (
            <div key={car.id} className="bg-gray-800/60 backdrop-blur-sm rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-500 group border border-red-500/30 hover:border-orange-400/50">
              <div className="relative overflow-hidden">
                <img
                  src={car.image}
                  alt={car.model}
                  className="w-full h-48 sm:h-56 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-3 right-3 bg-gradient-to-r from-orange-500 to-red-600 text-white px-3 py-1 rounded-full text-xs sm:text-sm font-semibold shadow-lg border border-orange-400/30">
                  {car.category.toUpperCase()}
                </div>
                <div className="absolute top-3 left-3 bg-black/90 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs sm:text-sm font-semibold border border-red-500/30">
                  {car.year}
                </div>
                <div className="absolute bottom-3 left-3 flex items-center gap-1 bg-black/70 text-white px-3 py-1 rounded-full border border-red-500/30">
                  <span className="text-yellow-400">⭐</span>
                  <span className="text-xs sm:text-sm font-semibold">{car.rating}</span>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 group-hover:text-orange-400 transition-colors">
                  {car.model}
                </h3>
                <p className="text-gray-300 mb-4 leading-relaxed text-sm sm:text-base">{car.description}</p>
                
                {/* Additional Specs */}
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="text-center bg-gray-700/50 rounded-xl p-3 border border-red-500/30">
                    <div className="text-xs text-gray-400 mb-1">Fuel Economy</div>
                    <div className="text-sm font-semibold text-orange-400">{car.mileage}</div>
                  </div>
                  <div className="text-center bg-gray-700/50 rounded-xl p-3 border border-red-500/30">
                    <div className="text-xs text-gray-400 mb-1">Transmission</div>
                    <div className="text-sm font-semibold text-orange-400">{car.transmission}</div>
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {car.features.slice(0, 3).map((feature, index) => (
                    <span key={index} className="bg-orange-500/20 text-orange-300 px-3 py-1 rounded-full text-xs border border-orange-500/30">
                      {feature}
                    </span>
                  ))}
                  {car.features.length > 3 && (
                    <span className="bg-gray-700/50 text-gray-400 px-3 py-1 rounded-full text-xs border border-red-500/30">
                      +{car.features.length - 3} more
                    </span>
                  )}
                </div>
                
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div>
                    <div className="text-xl sm:text-2xl font-bold text-orange-400">{car.price}</div>
                    <div className="text-xs sm:text-sm text-gray-400">Starting Price</div>
                  </div>
                  <PrimaryButton 
                    label="Order Now" 
                    onClick={() => onOrder(car)}
                    type="primary"
                    size="medium"
                    className="w-full sm:w-auto"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* No Results Message */}
        {currentCars.length === 0 && (
          <div className="text-center py-16 sm:py-20 bg-gray-800/60 rounded-3xl shadow-xl border border-red-500/30">
            <div className="text-6xl sm:text-7xl mb-6">🚗</div>
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">No vehicles found</h3>
            <p className="text-gray-400 mb-6 text-lg">Try adjusting your search or filter criteria</p>
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('all');
              }}
              className="text-orange-400 hover:text-orange-300 font-semibold text-lg"
            >
              Clear all filters
            </button>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex flex-wrap justify-center gap-3">
            <button
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="px-4 sm:px-6 py-3 border border-red-500/30 rounded-xl disabled:opacity-50 hover:bg-gray-700 transition-colors font-medium flex items-center gap-2 text-base text-gray-300"
            >
              ← Previous
            </button>
            
            {[...Array(totalPages)].map((_, index) => (
              <button
                key={index + 1}
                onClick={() => setCurrentPage(index + 1)}
                className={`px-4 sm:px-6 py-3 rounded-xl font-medium transition-all text-base border ${
                  currentPage === index + 1
                    ? 'bg-gradient-to-r from-orange-500 to-red-600 text-white shadow-lg border-orange-400/50'
                    : 'border-red-500/30 hover:bg-gray-700 text-gray-300'
                }`}
              >
                {index + 1}
              </button>
            ))}
            
            <button
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="px-4 sm:px-6 py-3 border border-red-500/30 rounded-xl disabled:opacity-50 hover:bg-gray-700 transition-colors font-medium flex items-center gap-2 text-base text-gray-300"
            >
              Next →
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Listing;