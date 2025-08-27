import React from 'react';
import { Link } from 'react-router-dom';
import { Award, Users, Car, Shield } from 'lucide-react';

const AboutUs = () => {
  const features = [
    {
      icon: Award,
      title: "25+ Years Experience",
      description: "Over two decades of excellence in luxury automotive sales and service."
    },
    {
      icon: Car,
      title: "Premium Selection",
      description: "Carefully curated collection of the world's finest sports cars and supercars."
    },
    {
      icon: Users,
      title: "Expert Team",
      description: "Passionate automotive specialists dedicated to finding your perfect match."
    },
    {
      icon: Shield,
      title: "Guaranteed Quality",
      description: "Every vehicle undergoes rigorous inspection and comes with comprehensive warranty."
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              About <span className="text-red-600">Elite Motors</span>
            </h2>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              For over 25 years, Elite Motors has been the premier destination for luxury sports cars 
              and supercars. We pride ourselves on offering an unparalleled selection of the world's 
              most prestigious automotive brands, backed by exceptional service and expertise.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Our passion for automotive excellence drives everything we do. From the moment you step 
              into our showroom to long after you drive away in your dream car, we're committed to 
              providing an extraordinary experience that exceeds your expectations.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                to="/about"
                className="bg-red-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors duration-300 text-center"
              >
                Learn More
              </Link>
              <Link 
                to="/contact"
                className="bg-white text-gray-900 px-8 py-3 rounded-lg font-semibold border-2 border-gray-300 hover:border-red-600 hover:text-red-600 transition-all duration-300 text-center"
              >
                Contact Us
              </Link>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80" 
                alt="Luxury car showroom"
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-red-600 rounded-2xl -z-10"></div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gray-900 rounded-2xl -z-10"></div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-20">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div key={index} className="text-center group">
                <div className="bg-white p-6 rounded-2xl shadow-lg group-hover:shadow-xl transition-shadow duration-300 mb-4">
                  <div className="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-red-600 transition-colors duration-300">
                    <IconComponent className="h-8 w-8 text-red-600 group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Stats Section */}
        <div className="bg-gray-900 rounded-3xl p-12 mt-20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">500+</div>
              <div className="text-gray-400 text-lg">Cars Sold</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">25+</div>
              <div className="text-gray-400 text-lg">Luxury Brands</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">10K+</div>
              <div className="text-gray-400 text-lg">Happy Clients</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">98%</div>
              <div className="text-gray-400 text-lg">Satisfaction Rate</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;