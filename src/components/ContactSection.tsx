import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="py-20 bg-gradient-to-b from-stone-900 to-amber-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Visit <span className="text-golden-400 font-serif">SpiceVilla</span>
          </h2>
          <div className="w-24 h-1 bg-golden-400 mx-auto mb-6"></div>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Find us in the heart of the city and experience exceptional dining
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <div className="space-y-8">
            <div className="flex items-start space-x-4">
              <div className="bg-golden-400 p-3 rounded-full flex-shrink-0">
                <MapPin className="w-6 h-6 text-amber-900" />
              </div>
              <div>
                <h3 className="text-white font-semibold text-lg mb-2">Address</h3>
                <p className="text-gray-300">
                  123 Culinary Street<br />
                  Downtown District<br />
                  New York, NY 10001
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="bg-golden-400 p-3 rounded-full flex-shrink-0">
                <Phone className="w-6 h-6 text-amber-900" />
              </div>
              <div>
                <h3 className="text-white font-semibold text-lg mb-2">Phone</h3>
                <p className="text-gray-300">
                  Reservations: (555) 123-4567<br />
                  General: (555) 123-4568
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="bg-golden-400 p-3 rounded-full flex-shrink-0">
                <Mail className="w-6 h-6 text-amber-900" />
              </div>
              <div>
                <h3 className="text-white font-semibold text-lg mb-2">Email</h3>
                <p className="text-gray-300">
                  reservations@spicevilla.com<br />
                  info@spicevilla.com
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="bg-golden-400 p-3 rounded-full flex-shrink-0">
                <Clock className="w-6 h-6 text-amber-900" />
              </div>
              <div>
                <h3 className="text-white font-semibold text-lg mb-2">Hours</h3>
                <div className="text-gray-300 space-y-1">
                  <p>Monday - Thursday: 5:00 PM - 10:00 PM</p>
                  <p>Friday - Saturday: 5:00 PM - 11:00 PM</p>
                  <p>Sunday: 5:00 PM - 9:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-stone-800 rounded-lg overflow-hidden shadow-xl">
            <div className="h-96 bg-gradient-to-br from-golden-400/20 to-amber-900/20 flex items-center justify-center border-2 border-dashed border-golden-400/30">
              <div className="text-center">
                <MapPin className="w-16 h-16 text-golden-400 mx-auto mb-4" />
                <p className="text-gray-300 text-lg">Interactive Map</p>
                <p className="text-gray-400 text-sm mt-2">Google Maps integration would be embedded here</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 text-center">
          <div className="bg-amber-900/20 p-8 rounded-lg border border-golden-400/20 max-w-4xl mx-auto">
            <h3 className="text-golden-400 font-semibold text-xl mb-4">Parking & Accessibility</h3>
            <div className="grid md:grid-cols-2 gap-6 text-gray-300">
              <div>
                <h4 className="font-semibold text-white mb-2">Parking</h4>
                <ul className="space-y-1">
                  <li>• Complimentary valet service</li>
                  <li>• Street parking available</li>
                  <li>• Nearby parking garage</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-white mb-2">Accessibility</h4>
                <ul className="space-y-1">
                  <li>• Wheelchair accessible entrance</li>
                  <li>• Accessible restrooms</li>
                  <li>• Braille menus available</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;