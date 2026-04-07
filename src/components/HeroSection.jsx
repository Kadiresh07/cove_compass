import { useState } from 'react';
import heroBg from '../assets/hero-bg.jpg';

const HeroSection = () => {
  const [searchData, setSearchData] = useState({
    destination: '',
    date: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setSearchData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSearch = (e) => {
    e.preventDefault();
    console.log('Search data:', searchData);
    // Handle search logic here
  };

  return (
    <section 
      className="hero-section h-screen flex items-center justify-center pt-16"
      style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${heroBg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
          Discover Your Perfect Journey
        </h1>
        <p className="text-xl text-white mb-8 max-w-2xl mx-auto">
          Explore amazing destinations around the world with our expertly crafted travel experiences.
        </p>
        
        {/* Search Box */}
        <div className="bg-white rounded-lg shadow-lg p-6 max-w-3xl mx-auto">
          <form onSubmit={handleSearch}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div>
                <label className="block text-gray-700 text-sm font-medium mb-2">Where to?</label>
                <input 
                  type="text" 
                  name="destination"
                  placeholder="Search destinations" 
                  value={searchData.destination}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>
              <div>
                <label className="block text-gray-700 text-sm font-medium mb-2">When?</label>
                <input 
                  type="date" 
                  name="date"
                  value={searchData.date}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>
              <div className="flex items-end">
                <button 
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-md transition"
                >
                  Find Adventures
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;