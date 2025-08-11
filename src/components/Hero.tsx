import React from 'react';
import { ArrowRight } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section id="home" className="relative bg-gradient-to-br from-orange-50 to-blue-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-12 items-center">
          <div className="lg:pr-8">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              Every Pet Deserves a
              <span className="text-orange-500 block">Loving Home</span>
            </h1>
            <p className="mt-6 text-xl text-gray-600 leading-relaxed">
              Help us connect rescued animals with caring families. Browse our adorable companions 
              waiting for their forever homes and make a difference in their lives today.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <button className="bg-orange-500 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-orange-600 transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center group">
                Find Your Pet
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="border-2 border-blue-500 text-blue-500 px-8 py-4 rounded-full font-semibold text-lg hover:bg-blue-500 hover:text-white transition-all duration-300">
                Learn More
              </button>
            </div>
          </div>
          
          <div className="mt-12 lg:mt-0">
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/1108099/pexels-photo-1108099.jpeg"
                alt="Happy dog"
                className="w-full h-96 object-cover rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg">
                <p className="text-3xl font-bold text-orange-500">500+</p>
                <p className="text-gray-600 font-medium">Happy Adoptions</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};