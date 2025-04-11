import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-azure text-white">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Contact Information */}
          <div>
            <h3 className="text-xl font-serif mb-4">Contact Us</h3>
            <p>123 Italian Street</p>
            <p>Cardiff, CF10 1AB</p>
            <p>Phone: (029) 1234 5678</p>
            <p>Email: info@ladolcevita.co.uk</p>
          </div>

          {/* Opening Hours */}
          <div>
            <h3 className="text-xl font-serif mb-4">Opening Hours</h3>
            <p>Monday - Friday: 11:00 - 23:00</p>
            <p>Saturday: 10:00 - 00:00</p>
            <p>Sunday: 10:00 - 22:00</p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-serif mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/menu" className="hover:text-terracotta transition-colors">Menu</Link></li>
              <li><Link to="/about" className="hover:text-terracotta transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-terracotta transition-colors">Contact</Link></li>
            </ul>
          </div>
        </div>

        {/* Social Media Links */}
        <div className="mt-8 pt-8 border-t border-white/20">
          <div className="flex justify-center space-x-6">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-terracotta transition-colors">
              Facebook
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-terracotta transition-colors">
              Instagram
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-terracotta transition-colors">
              Twitter
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} La Dolce Vita. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer; 