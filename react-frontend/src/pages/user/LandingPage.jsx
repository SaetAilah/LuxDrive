import React from 'react';
import Navbar from '../../components/ui/Navbar';
import Card from '../../components/ui/Card';
import PrimaryButton from '../../components/ui/PrimaryButton';

const LandingPage = ({ onExplore, onOrder }) => {
  const features = [
    {
      icon: "🚀",
      title: "Instant Delivery",
      description: "Get your dream car delivered to your doorstep within 48 hours with our express service."
    },
    {
      icon: "🛡️",
      title: "5-Year Warranty",
      description: "Comprehensive coverage with 24/7 roadside assistance and maintenance included."
    },
    {
      icon: "💳",
      title: "Flexible Financing",
      description: "0% APR available for qualified buyers with customizable payment plans."
    },
    {
      icon: "⚡",
      title: "Tech Ready",
      description: "All vehicles come with latest connectivity and smart features pre-installed."
    },
    {
      icon: "🌱",
      title: "Eco Friendly",
      description: "Hybrid and electric options available with carbon offset programs."
    },
    {
      icon: "⭐",
      title: "Elite Service",
      description: "Dedicated concierge service and priority maintenance scheduling."
    }
  ];

  const brands = [
    { name: "Tesla", logo: "⚡", count: "12 models" },
    { name: "BMW", logo: "🔷", count: "8 models" },
    { name: "Mercedes", logo: "⭐", count: "10 models" },
    { name: "Audi", logo: "🔶", count: "6 models" },
    { name: "Ford", logo: "🔵", count: "15 models" },
    { name: "Toyota", logo: "🔴", count: "9 models" }
  ];

  const stats = [
    { number: "2.1s", label: "Fastest 0-60" },
    { number: "500+", label: "Mile Range" },
    { number: "1200hp", label: "Peak Power" },
    { number: "99%", label: "Satisfaction" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black">
      <Navbar onGetStarted={onExplore} />
      
      {/* Hero Section - New Layout */}
      <section className="relative w-full min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 py-8 sm:py-16 overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-80 h-80 bg-red-500/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-orange-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-red-500/10 rounded-full blur-3xl animate-pulse delay-500"></div>
        </div>
        
        <div className="relative z-10 w-full max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="text-left">
              {/* Main Heading */}
              <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white mb-6 leading-tight">
                REDEFINE
                <span className="block bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent mt-4">
                  DRIVING
                </span>
              </h1>
              
              {/* Subtitle */}
              <p className="text-xl sm:text-2xl text-gray-300 mb-8 max-w-2xl leading-relaxed">
                Where cutting-edge technology meets unparalleled performance. 
                Experience automotive excellence reimagined.
              </p>

              {/* Performance Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center p-4 rounded-2xl bg-gray-800/50 backdrop-blur-sm border border-red-500/30">
                    <div className="text-2xl sm:text-3xl font-bold text-orange-400 mb-2">{stat.number}</div>
                    <div className="text-sm text-gray-300">{stat.label}</div>
                  </div>
                ))}
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <PrimaryButton 
                  label="Explore Collection" 
                  onClick={onExplore}
                  size="large"
                  className="w-full sm:w-auto"
                />
              </div>
            </div>

            {/* Right Content - Visual Element */}
            <div className="relative">
              <div className="bg-gradient-to-br from-gray-800 to-black rounded-3xl p-8 border border-red-500/30 backdrop-blur-sm">
                <div className="text-center">
                  <div className="text-6xl mb-4">🚘</div>
                  <h3 className="text-2xl font-bold text-white mb-4">Beyond Ordinary</h3>
                  <p className="text-gray-300 mb-6">
                    For those who see driving as more than a routine, we bring you vehicles that embody power, precision, and prestige. Discover a collection built to inspire confidence and turn every road into an opportunity to stand out.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <div className="animate-bounce">
            <div className="w-6 h-10 border-2 border-red-500/50 rounded-full flex justify-center hover:border-orange-400/70 transition-colors cursor-pointer">
              <div className="w-1 h-3 bg-orange-400/70 rounded-full mt-3"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Performance Section - New */}
      <section className="w-full py-20 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-white mb-6">
              UNMATCHED <span className="bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">PERFORMANCE</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Engineered for those who demand excellence in every detail
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: "⚡", title: "Instant Power", desc: "0-60 in record time" },
              { icon: "🎯", title: "Precision", desc: "Laser-focused handling" },
              { icon: "🛡️", title: "Safety", desc: "Advanced protection systems" },
              { icon: "💎", title: "Luxury", desc: "Premium craftsmanship" }
            ].map((item, index) => (
              <div key={index} className="text-center p-8 bg-gray-800/50 rounded-3xl border border-red-500/30 hover:border-orange-400/50 transition-all duration-500">
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                <p className="text-gray-300">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section - Moved */}
      <section className="w-full py-20 bg-gradient-to-b from-gray-900 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-white mb-6">
              WHY <span className="bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">LUXDRIVE</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Premium features designed for the modern driver
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card
                key={index}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                onClick={onExplore}
                className="hover:transform hover:-translate-y-2 transition-all duration-500 border border-red-500/50 hover:border-orange-400/70 bg-gray-800/40"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Brands Section - Moved */}
      <section className="w-full py-20 bg-gradient-to-r from-gray-800/50 via-red-500/20 to-gray-800/50 backdrop-blur-sm border-y border-red-500/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h3 className="text-lg font-semibold text-gray-400 uppercase tracking-widest mb-4">
              Trusted by Industry Leaders
            </h3>
            <div className="w-24 h-1 bg-gradient-to-r from-orange-400 to-red-500 mx-auto rounded-full"></div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8">
            {brands.map((brand, index) => (
              <div key={index} className="text-center group p-6 rounded-2xl hover:bg-red-500/20 transition-all duration-500 cursor-pointer border border-red-500/30 hover:border-orange-400/50">
                <div className="text-3xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {brand.logo}
                </div>
                <div className="text-white font-bold text-lg">{brand.name}</div>
                <div className="text-gray-300 text-sm">{brand.count}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA - New Design */}
      <section className="w-full py-20 bg-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-gradient-to-br from-gray-800 to-black rounded-3xl p-12 border border-red-500/30">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-white mb-6">
              READY TO
              <span className="block bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">
                ACCELERATE?
              </span>
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Join thousands of drivers who have elevated their experience with LuxDrive
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <PrimaryButton 
                label="Start Your Journey" 
                onClick={onExplore}
                type="primary"
                size="large"
                className="w-full sm:w-auto"
              />
              <PrimaryButton 
                label="Order Now" 
                onClick={onOrder}
                type="outline"
                size="large"
                className="w-full sm:w-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full bg-black border-t border-red-500/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <h3 className="text-2xl font-bold text-orange-400 mb-4">LUXDRIVE</h3>
              <p className="text-gray-400 mb-6 leading-relaxed">
                Redefining automotive excellence with innovation and passion for driving.
              </p>
              <div className="flex space-x-4">
                {['🚀', '💎', '⭐', '⚡'].map((icon, index) => (
                  <div key={index} className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-red-500 transition-all duration-300 cursor-pointer hover:scale-110 border border-red-500/50">
                    <span className="text-white">{icon}</span>
                  </div>
                ))}
              </div>
            </div>
            
            {[
              {
                title: "VEHICLES",
                items: ['Sports Cars', 'Luxury Sedans', 'Electric Vehicles', 'SUVs']
              },
              {
                title: "SERVICES", 
                items: ['Financing', 'Delivery', 'Maintenance', 'Support']
              },
              {
                title: "COMPANY",
                items: ['About Us', 'Careers', 'Press', 'Contact']
              }
            ].map((column, colIndex) => (
              <div key={colIndex}>
                <h4 className="text-lg font-bold text-white mb-4">{column.title}</h4>
                <ul className="space-y-3">
                  {column.items.map((item, itemIndex) => (
                    <li key={itemIndex}>
                      <a href="#" className="text-gray-400 hover:text-orange-400 transition-colors duration-300">
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          
          <div className="border-t border-red-500/50 mt-12 pt-8 text-center">
            <p className="text-gray-400">
              © 2024 LuxDrive. Driving innovation forward.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;