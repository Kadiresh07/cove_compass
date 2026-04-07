const ExperienceSection = () => {
  const experiences = [
    {
      id: 1,
      title: 'Coastal Expedition',
      duration: '7 Days',
      type: 'Small Group',
      rating: 5,
      reviews: 28,
      description: 'Explore stunning coastal landscapes with expert guides, including boat tours and local cuisine.',
      bgGradient: 'from-pink-500 to-red-500'
    },
    {
      id: 2,
      title: 'Cultural Immersion',
      duration: '10 Days',
      type: 'Guided Tour',
      rating: 4,
      reviews: 16,
      description: 'Immerse yourself in local traditions, cuisine, and crafts with our expert cultural guides.',
      bgGradient: 'from-blue-500 to-purple-500'
    },
    {
      id: 3,
      title: 'Wilderness Retreat',
      duration: '5 Days',
      type: 'All-Inclusive',
      rating: 5,
      reviews: 32,
      description: 'Disconnect and recharge in pristine natural settings with comfortable accommodations and guided activities.',
      bgGradient: 'from-green-500 to-teal-500'
    }
  ];

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <span key={index} className={index < rating ? 'text-yellow-500' : 'text-gray-300'}>
        ★
      </span>
    ));
  };

  return (
    <section className="py-16 bg-gray-100">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Featured Experiences</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Unique adventures carefully selected by our travel experts
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {experiences.map((experience) => (
            <div key={experience.id} className="bg-white rounded-lg overflow-hidden shadow-md">
              <div className="relative">
                <div className={`h-48 bg-gradient-to-r ${experience.bgGradient}`}></div>
                <div className="absolute top-4 right-4 bg-yellow-500 text-white text-sm font-bold px-3 py-1 rounded-full">
                  Featured
                </div>
                <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black to-transparent">
                  <h3 className="text-xl font-bold text-white">{experience.title}</h3>
                  <p className="text-white text-sm">{experience.duration} | {experience.type}</p>
                </div>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center">
                    <span className="mr-1">{renderStars(experience.rating)}</span>
                    <span className="text-sm text-gray-600">({experience.reviews} reviews)</span>
                  </div>
                </div>
                <p className="text-gray-600 mb-4">{experience.description}</p>
                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md transition">
                  Learn More
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;