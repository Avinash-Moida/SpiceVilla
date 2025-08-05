import React from 'react';
import { Star } from 'lucide-react';

const MenuSection: React.FC = () => {
  const dishes = [
    {
      name: "Butter Chicken",
      description: "Tender chicken in rich tomato-cream sauce",
      price: "$24",
      image: "https://images.pexels.com/photos/2474661/pexels-photo-2474661.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
      rating: 4.9
    },
    {
      name: "Lamb Biryani",
      description: "Aromatic basmati rice with spiced lamb",
      price: "$28",
      image: "https://images.pexels.com/photos/1624487/pexels-photo-1624487.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
      rating: 4.8
    },
    {
      name: "Grilled Salmon",
      description: "Fresh Atlantic salmon with herbs",
      price: "$32",
      image: "https://images.pexels.com/photos/725991/pexels-photo-725991.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
      rating: 4.7
    },
    {
      name: "Paneer Tikka",
      description: "Marinated cottage cheese with spices",
      price: "$22",
      image: "https://images.pexels.com/photos/1633578/pexels-photo-1633578.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
      rating: 4.8
    },
    {
      name: "Beef Wellington",
      description: "Classic pastry-wrapped beef tenderloin",
      price: "$45",
      image: "https://images.pexels.com/photos/769289/pexels-photo-769289.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
      rating: 4.9
    },
    {
      name: "Mango Kulfi",
      description: "Traditional Indian ice cream dessert",
      price: "$12",
      image: "https://images.pexels.com/photos/1126359/pexels-photo-1126359.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop",
      rating: 4.6
    }
  ];

  return (
    <section id="menu" className="py-20 bg-stone-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Our <span className="text-golden-400 font-serif">Signature Dishes</span>
          </h2>
          <div className="w-24 h-1 bg-golden-400 mx-auto mb-6"></div>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Discover our carefully crafted menu featuring the finest Indian and Continental cuisine
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {dishes.map((dish, index) => (
            <div
              key={index}
              className="bg-amber-900/20 rounded-lg overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group"
            >
              <div className="relative overflow-hidden">
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-golden-400 text-amber-900 px-2 py-1 rounded-full flex items-center space-x-1">
                  <Star className="w-4 h-4 fill-current" />
                  <span className="text-sm font-semibold">{dish.rating}</span>
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-bold text-white">{dish.name}</h3>
                  <span className="text-golden-400 font-bold text-lg">{dish.price}</span>
                </div>
                <p className="text-gray-300 leading-relaxed">{dish.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="bg-golden-500 hover:bg-golden-600 text-amber-900 px-8 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105">
            View Full Menu
          </button>
        </div>
      </div>
    </section>
  );
};

export default MenuSection;