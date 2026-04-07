const CategorySection = () => {
  const categories = [
    {
      id: 1,
      title: 'City Escapes',
      emoji: '🏙️',
      description: 'Explore vibrant urban centers with guided tours, cultural experiences, and local cuisine.',
      bgColor: 'bg-blue-400'
    },
    {
      id: 2,
      title: 'Beach Getaways',
      emoji: '🏝️',
      description: 'Relax on pristine beaches with crystal clear waters and luxurious oceanfront accommodations.',
      bgColor: 'bg-yellow-400'
    },
    {
      id: 3,
      title: 'Mountain Adventures',
      emoji: '🏔️',
      description: 'Discover breathtaking mountain landscapes with hiking, skiing, and outdoor activities.',
      bgColor: 'bg-green-500'
    },
    {
      id: 4,
      title: 'Cultural Tours',
      emoji: '🏛️',
      description: 'Immerse yourself in rich cultural experiences with guided tours of historical sites and museums.',
      bgColor: 'bg-purple-500'
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Explore Travel Categories</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Find your perfect adventure with our curated travel experiences
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {categories.map((category) => (
            <div key={category.id} className="destination-card bg-white rounded-lg overflow-hidden shadow-md transition duration-300">
              <div className={`h-48 ${category.bgColor} relative`}>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320" className="absolute bottom-0">
                  <path 
                    fill="#ffffff" 
                    fillOpacity="1" 
                    d="M0,224L48,213.3C96,203,192,181,288,181.3C384,181,480,203,576,202.7C672,203,768,181,864,181.3C960,181,1056,203,1152,202.7C1248,203,1344,181,1392,170.7L1440,160L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-white text-center">
                    <span className="text-5xl">{category.emoji}</span>
                    <h3 className="text-2xl font-bold mt-2 drop-shadow-lg">{category.title}</h3>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <p className="text-gray-600 mb-4">{category.description}</p>
                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md transition">
                  Explore
                </button>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-10">
          <button className="bg-white border-2 border-blue-600 text-blue-600 hover:bg-teal-50 font-medium py-2 px-6 rounded-md transition">
            View All Categories
          </button>
        </div>
      </div>
    </section>
  );
};

export default CategorySection;