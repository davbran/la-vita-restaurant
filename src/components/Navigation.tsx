import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import ReservationButton from './ReservationButton';

const Navigation: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="bg-primary-600">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center z-10">
            <img src="/logos/svg/logo-no-background.svg" alt="Logo" className="h-12 w-auto" />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8 z-10">
            <Link to="/" className="text-white bg-transparent hover:text-coral transition-colors">
              Home
            </Link>
            <Link to="/menu" className="text-white bg-transparent hover:text-coral transition-colors">
              Menu
            </Link>
            <Link to="/about" className="text-white bg-transparent hover:text-coral transition-colors">
              About
            </Link>
            <Link to="/contact" className="text-white bg-transparent hover:text-coral transition-colors">
              Contact
            </Link>
            <ReservationButton />
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white hover:text-coral transition-colors"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {isMenuOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        <div
          className={`md:hidden ${
            isMenuOpen ? 'block' : 'hidden'
          } transition-all duration-300 ease-in-out`}
        >
          <div className="px-2 pt-2 pb-3 space-y-1">
            <Link
              to="/"
              className="block px-3 py-2 text-white bg-primary-600 hover:text-coral"
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/menu"
              className="block px-3 py-2 text-white bg-primary-600 hover:text-coral transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Menu
            </Link>
            <Link
              to="/about"
              className="block px-3 py-2 text-white bg-primary-600 hover:text-coral transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              About
            </Link>
            <Link
              to="/contact"
              className="block px-3 py-2 text-white bg-primary-600 hover:text-coral transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Contact
            </Link>
            <ReservationButton className="block px-3 py-2 text-white bg-primary-600 hover:text-coral transition-colors -m-5" />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation; 