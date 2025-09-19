import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-primary-600 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Contact Information */}
          <div>
            <h3 className="text-xl font-brand mb-4 text-mint">Contact Us</h3>
            <p className="text-primary-100">5 Wellfield Road</p>
            <p className="text-primary-100">Cardiff, CF24 3NZ</p>
            <p className="text-primary-100">Wales, United Kingdom</p>
            <p className="mt-2 text-primary-100">
              Phone: <a href="tel:02920480161" className="hover:text-coral transition-colors bg-primary-600 text-primary-200 px-2 py-1 rounded-md">029 2048 0161</a>
            </p>
            <p className="text-primary-100">
              Email: <a href="mailto:ciao@ladolcevitacardiff.com" className="hover:text-coral transition-colors bg-primary-600 text-primary-200 px-2 py-1 rounded-md">ciao@ladolcevitacardiff.com</a>
            </p>
          </div>

          {/* Opening Hours */}
          <div>
            <h3 className="text-xl font-brand mb-4 text-mint">Opening Hours</h3>
            <p className="text-primary-100">Monday: Closed</p>
            <p className="text-primary-100">Tuesday-Thursday: 17:00-21:30</p>
            <p className="text-primary-100">Friday-Saturday: 12:00-15:00 & 17:00-21:30</p>
            <p className="text-primary-100">Sunday: 12:00-15:00 & 17:00-21:00</p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-brand mb-4 text-mint">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link 
                  to="/menu" 
                  className="inline-block text-primary-100 hover:text-white transition-colors py-1 px-3 rounded-md hover:bg-primary-500"
                >
                  Menu
                </Link>
              </li>
              <li>
                <Link 
                  to="/about" 
                  className="inline-block text-primary-100 hover:text-white transition-colors py-1 px-3 rounded-md hover:bg-primary-500"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link 
                  to="/contact" 
                  className="inline-block text-primary-100 hover:text-white transition-colors py-1 px-3 rounded-md hover:bg-primary-500"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Social Media Links */}
        <div className="mt-8 pt-8 border-t border-primary-500">
          <div className="flex justify-center space-x-6">
            <a href="https://facebook.com/lavitacardiff" target="_blank" rel="noopener noreferrer" className="text-primary-100 hover:text-white transition-colors">
              <span className="sr-only">Facebook</span>
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
              </svg>
            </a>
            <a href="https://instagram.com/ladolcevitacardiff" target="_blank" rel="noopener noreferrer" className="text-primary-100 hover:text-white transition-colors">
              <span className="sr-only">Instagram</span>
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" />
              </svg>
            </a>
            <a href="https://www.tripadvisor.co.uk/Restaurant_Review-g186460-d4599579-Reviews-La_Dolce_Vita-Cardiff_South_Wales_Wales.html" target="_blank" rel="noopener noreferrer" className="text-primary-100 hover:text-white transition-colors">
              <span className="sr-only">TripAdvisor</span>
              <svg className="w-6 h-6 mt-1" fill="currentColor" viewBox="0 0 512 512">
                <path d="M474.4 101.2l37.7-37.4h-76.4C392.9 29 321.8 0 255.9 0c-66 0-136.5 29-179.3 63.8H0l37.7 37.4C14.4 124.4 0 156.5 0 192c0 70.8 57.4 128.2 128.2 128.2 32.5 0 62.2-12.1 84.8-32.1l43.4 31.9 42.9-31.2-.5-1.2c22.7 20.2 52.5 32.5 85.3 32.5 70.8 0 128.2-57.4 128.2-128.2-.1-35.4-14.6-67.5-37.9-90.7zM128.2 288.2C75 288.2 32 245.1 32 192s43.1-96.2 96.2-96.2 96.2 43.1 96.2 96.2c-.1 53.1-43.1 96.2-96.2 96.2zm256 0c-53.1 0-96.2-43.1-96.2-96.2s43.1-96.2 96.2-96.2 96.2 43.1 96.2 96.2c-.1 53.1-43.1 96.2-96.2 96.2z"/>
              </svg>
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 text-center text-sm text-primary-100">
          <p className="font-brand">&copy; {new Date().getFullYear()} La Dolce Vita. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer; 