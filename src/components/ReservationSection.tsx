import React, { useState } from 'react';
import { Calendar, Clock, Users, Phone } from 'lucide-react';

const ReservationSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '2'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    alert('Reservation request submitted! We will contact you shortly to confirm.');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="reservations" className="py-20 bg-stone-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Make a <span className="text-golden-400 font-serif">Reservation</span>
          </h2>
          <div className="w-24 h-1 bg-golden-400 mx-auto mb-6"></div>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Reserve your table for an unforgettable dining experience
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="bg-golden-400 p-3 rounded-full">
                    <Phone className="w-6 h-6 text-amber-900" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold text-lg">Call Us</h3>
                    <p className="text-gray-300">(555) 123-4567</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="bg-golden-400 p-3 rounded-full">
                    <Clock className="w-6 h-6 text-amber-900" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold text-lg">Opening Hours</h3>
                    <p className="text-gray-300">Mon-Sun: 5:00 PM - 11:00 PM</p>
                  </div>
                </div>

                <div className="bg-amber-900/20 p-6 rounded-lg border border-golden-400/20">
                  <h3 className="text-golden-400 font-semibold text-lg mb-3">Special Occasions</h3>
                  <p className="text-gray-300 mb-4">
                    Planning a special celebration? Let us know in advance and we'll make it memorable with special arrangements.
                  </p>
                  <ul className="text-gray-300 space-y-1">
                    <li>• Birthday celebrations</li>
                    <li>• Anniversary dinners</li>
                    <li>• Business meetings</li>
                    <li>• Private dining options</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-amber-900/20 p-8 rounded-lg shadow-xl border border-golden-400/20">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-white font-semibold mb-2">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-stone-800 text-white rounded-lg border border-golden-400/30 focus:border-golden-400 focus:outline-none transition-colors"
                    placeholder="Enter your full name"
                  />
                </div>

                <div>
                  <label className="block text-white font-semibold mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-stone-800 text-white rounded-lg border border-golden-400/30 focus:border-golden-400 focus:outline-none transition-colors"
                    placeholder="Enter your email"
                  />
                </div>

                <div>
                  <label className="block text-white font-semibold mb-2">Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-stone-800 text-white rounded-lg border border-golden-400/30 focus:border-golden-400 focus:outline-none transition-colors"
                    placeholder="Enter your phone number"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-white font-semibold mb-2">
                      <Calendar className="w-4 h-4 inline mr-2" />
                      Date
                    </label>
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-stone-800 text-white rounded-lg border border-golden-400/30 focus:border-golden-400 focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-white font-semibold mb-2">
                      <Clock className="w-4 h-4 inline mr-2" />
                      Time
                    </label>
                    <select
                      name="time"
                      value={formData.time}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-stone-800 text-white rounded-lg border border-golden-400/30 focus:border-golden-400 focus:outline-none transition-colors"
                    >
                      <option value="">Select time</option>
                      <option value="17:00">5:00 PM</option>
                      <option value="17:30">5:30 PM</option>
                      <option value="18:00">6:00 PM</option>
                      <option value="18:30">6:30 PM</option>
                      <option value="19:00">7:00 PM</option>
                      <option value="19:30">7:30 PM</option>
                      <option value="20:00">8:00 PM</option>
                      <option value="20:30">8:30 PM</option>
                      <option value="21:00">9:00 PM</option>
                      <option value="21:30">9:30 PM</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-white font-semibold mb-2">
                    <Users className="w-4 h-4 inline mr-2" />
                    Number of Guests
                  </label>
                  <select
                    name="guests"
                    value={formData.guests}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-stone-800 text-white rounded-lg border border-golden-400/30 focus:border-golden-400 focus:outline-none transition-colors"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                      <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
                    ))}
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full bg-golden-500 hover:bg-golden-600 text-amber-900 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
                >
                  Book Table
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReservationSection;