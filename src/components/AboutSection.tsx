import React from 'react';
import { ChefHat, Award, Heart } from 'lucide-react';

const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-gradient-to-b from-stone-900 to-amber-900">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Our <span className="text-golden-400 font-serif">Story</span>
            </h2>
            <div className="w-24 h-1 bg-golden-400 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-gray-300 text-lg leading-relaxed">
                Founded in 2015, SpiceVilla began as a dream to bring authentic Indian flavors 
                alongside continental classics to discerning food lovers. Our journey started with 
                traditional family recipes passed down through generations.
              </p>
              <p className="text-gray-300 text-lg leading-relaxed">
                Today, we continue to honor these traditions while embracing modern culinary 
                techniques, creating a dining experience that celebrates both heritage and innovation.
              </p>
              
              <div className="grid grid-cols-3 gap-4 pt-8">
                <div className="text-center">
                  <ChefHat className="w-8 h-8 text-golden-400 mx-auto mb-2" />
                  <p className="text-white font-semibold">Expert Chefs</p>
                </div>
                <div className="text-center">
                  <Award className="w-8 h-8 text-golden-400 mx-auto mb-2" />
                  <p className="text-white font-semibold">Award Winning</p>
                </div>
                <div className="text-center">
                  <Heart className="w-8 h-8 text-golden-400 mx-auto mb-2" />
                  <p className="text-white font-semibold">Made with Love</p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="relative overflow-hidden rounded-lg shadow-2xl">
                <img
                  src="https://images.pexels.com/photos/887827/pexels-photo-887827.jpeg?auto=compress&cs=tinysrgb&w=600&h=800&fit=crop"
                  alt="Chef in action"
                  className="w-full h-96 object-cover transform hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-amber-900/50 to-transparent"></div>
              </div>
              <div className="absolute -bottom-6 -right-6 bg-golden-400 text-amber-900 p-6 rounded-lg shadow-xl">
                <p className="font-bold text-2xl">9+</p>
                <p className="text-sm font-semibold">Years of Excellence</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;