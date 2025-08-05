import React from 'react';
import { Facebook, Instagram, Twitter, Linkedin, Heart } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-stone-900 border-t border-golden-400/20">
      <div className="container mx-auto px-6 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold text-golden-400 mb-4">SpiceVilla</h3>
            <p className="text-gray-300 leading-relaxed mb-6">
              Experience the finest Indian and Continental cuisine in an atmosphere of elegance and warmth. 
              Join us for an unforgettable dining journey that celebrates both tradition and innovation.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="bg-golden-400 p-2 rounded-full text-amber-900 hover:bg-golden-500 transition-colors duration-300"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="bg-golden-400 p-2 rounded-full text-amber-900 hover:bg-golden-500 transition-colors duration-300"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="bg-golden-400 p-2 rounded-full text-amber-900 hover:bg-golden-500 transition-colors duration-300"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="bg-golden-400 p-2 rounded-full text-amber-900 hover:bg-golden-500 transition-colors duration-300"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-300">
              <li><a href="#home" className="hover:text-golden-400 transition-colors duration-300">Home</a></li>
              <li><a href="#about" className="hover:text-golden-400 transition-colors duration-300">About Us</a></li>
              <li><a href="#menu" className="hover:text-golden-400 transition-colors duration-300">Menu</a></li>
              <li><a href="#reservations" className="hover:text-golden-400 transition-colors duration-300">Reservations</a></li>
              <li><a href="#contact" className="hover:text-golden-400 transition-colors duration-300">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold text-lg mb-4">Opening Hours</h4>
            <div className="space-y-2 text-gray-300">
              <div className="flex justify-between">
                <span>Mon - Thu</span>
                <span>5:00 PM - 10:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span>Fri - Sat</span>
                <span>5:00 PM - 11:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span>Sunday</span>
                <span>5:00 PM - 9:00 PM</span>
              </div>
            </div>
            
            <div className="mt-6">
              <h5 className="text-white font-semibold mb-2">Contact</h5>
              <p className="text-gray-300 text-sm">
                (555) 123-4567<br />
                reservations@spicevilla.com
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-golden-400/20 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-300 text-sm mb-4 md:mb-0">
              © 2024 SpiceVilla. All rights reserved.
            </p>
            <p className="text-gray-300 text-sm flex items-center">
              Made with <Heart className="w-4 h-4 text-red-500 mx-1 fill-current" /> for food lovers
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;