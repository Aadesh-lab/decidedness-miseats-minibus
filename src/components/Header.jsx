import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Car } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="fixed w-full top-0 bg-white/90 backdrop-blur-md border-b border-gray-200 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <Car className="h-8 w-8 text-red-600" />
            <span className="text-2xl font-bold text-gray-900">Elite Motors</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-700 hover:text-red-600 transition-colors font-medium">
              Home
            </Link>
            <Link to="/inventory" className="text-gray-700 hover:text-red-600 transition-colors font-medium">
              Inventory
            </Link>
            <Link to="/about" className="text-gray-700 hover:text-red-600 transition-colors font-medium">
              About
            </Link>
            <Link to="/services" className="text-gray-700 hover:text-red-600 transition-colors font-medium">
              Services
            </Link>
            <Link to="/contact" className="text-gray-700 hover:text-red-600 transition-colors font-medium">
              Contact
            </Link>
            <Link 
              to="/contact" 
              className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition-colors font-medium"
            >
              Get Quote
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden p-2 rounded-md text-gray-700 hover:text-red-600 transition-colors"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <nav className="flex flex-col space-y-4">
              <Link to="/" className="text-gray-700 hover:text-red-600 transition-colors font-medium">
                Home
              </Link>
              <Link to="/inventory" className="text-gray-700 hover:text-red-600 transition-colors font-medium">
                Inventory
              </Link>
              <Link to="/about" className="text-gray-700 hover:text-red-600 transition-colors font-medium">
                About
              </Link>
              <Link to="/services" className="text-gray-700 hover:text-red-600 transition-colors font-medium">
                Services
              </Link>
              <Link to="/contact" className="text-gray-700 hover:text-red-600 transition-colors font-medium">
                Contact
              </Link>
              <Link 
                to="/contact" 
                className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition-colors font-medium w-fit"
              >
                Get Quote
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;