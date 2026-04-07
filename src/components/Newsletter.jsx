import { useState } from 'react';

const Newsletter = () => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Newsletter subscription:', email);
    // Handle newsletter subscription logic here
    setEmail('');
    alert('Thank you for subscribing to our newsletter!');
  };

  return (
    <section className="py-16 bg-blue-600 text-white">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Subscribe to Our Newsletter</h2>
          <p className="mb-8">Get exclusive deals, travel tips, and updates delivered to your inbox</p>
          <form onSubmit={handleSubmit}>
            <div className="flex flex-col md:flex-row gap-4">
              <input 
                type="email" 
                placeholder="Enter your email address" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="flex-grow px-4 py-3 rounded-md text-gray-800 focus:outline-none focus:ring-2 focus:ring-teal-300"
              />
              <button 
                type="submit"
                className="bg-yellow-500 hover:bg-yellow-600 text-white font-medium px-6 py-3 rounded-md transition"
              >
                Subscribe
              </button>
            </div>
          </form>
          <p className="text-sm mt-4 text-teal-100">
            By subscribing, you agree to receive marketing emails from Cove And Compass
          </p>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;