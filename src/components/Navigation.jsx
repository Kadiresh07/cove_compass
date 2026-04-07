import { useState } from 'react';
import { Link } from 'react-router-dom';
import logoImg from '../assets/logo.jpg';

const Navigation = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <nav className="bg-white shadow-md fixed w-full z-10">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <div className="flex items-center">
          <div className="flex items-center">
            <img 
              src={logoImg} 
              alt="Company Logo" 
              width="50" 
              height="50"
              className="rounded-full mr-3"
            />
            <div className="text-2xl font-bold text-blue-900">Cove And Compass</div>
          </div>
          <div className={`${isMobileMenuOpen ? 'block' : 'hidden'} md:flex ml-10 space-x-6`}>
            <a href="#" className="text-gray-700 hover:text-blue-700 font-medium">Home</a>
            <a href="#" className="text-gray-700 hover:text-blue-600 font-medium">Destinations</a>
            <a href="#" className="text-gray-700 hover:text-blue-600 font-medium">Experiences</a>
            <a href="#" className="text-gray-700 hover:text-blue-600 font-medium">About Us</a>
            <a href="#" className="text-gray-700 hover:text-blue-600 font-medium">Contact</a>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <Link 
            to="/auth" 
            className="hidden md:block text-gray-700 hover:text-blue-600 font-medium"
          >
            Sign In
          </Link>
          <Link 
            to="/auth" 
            className="hidden md:block bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition"
          >
            Register
          </Link>
          <button 
            className="md:hidden text-gray-700"
            onClick={toggleMobileMenu}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;