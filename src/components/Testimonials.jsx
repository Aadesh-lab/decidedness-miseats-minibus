import React, { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const Testimonials = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // TODO: Uncomment when backend is ready
    // const fetchTestimonials = async () => {
    //   try {
    //     const response = await axios.get('/api/testimonials');
    //     setTestimonials(response.data);
    //   } catch (error) {
    //     console.error('Error fetching testimonials:', error);
    //   } finally {
    //     setLoading(false);
    //   }
    // };
    // fetchTestimonials();

    // Mock data for development
    setTimeout(() => {
      const mockTestimonials = [
        {
          id: 1,
          name: "Michael Thompson",
          position: "CEO, Tech Innovations",
          image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
          rating: 5,
          text: "Elite Motors exceeded all my expectations. The team's knowledge and passion for luxury cars is unmatched. They helped me find the perfect Ferrari that I've been dreaming of for years. The entire process was seamless and professional.",
          car: "Ferrari 488 GTB",
          date: "2024-01-15"
        },
        {
          id: 2,
          name: "Sarah Johnson",
          position: "Investment Banker",
          image: "https://images.unsplash.com/photo-1494790108755-2616c395ca25?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
          rating: 5,
          text: "Outstanding service from start to finish. The attention to detail and commitment to customer satisfaction is remarkable. My Lamborghini purchase was handled with such professionalism and care. I wouldn't buy luxury cars anywhere else.",
          car: "Lamborghini Huracán",
          date: "2024-02-08"
        },
        {
          id: 3,
          name: "David Rodriguez",
          position: "Real Estate Developer",
          image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
          rating: 5,
          text: "Elite Motors is simply the best in the business. Their inventory is incredible, and their team's expertise is second to none. They made my McLaren purchase an unforgettable experience. Highly recommended for anyone seeking luxury automotive excellence.",
          car: "McLaren 720S",
          date: "2024-02-20"
        },
        {
          id: 4,
          name: "Jennifer Chen",
          position: "Surgeon",
          image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
          rating: 5,
          text: "The level of service and expertise at Elite Motors is exceptional. They understood exactly what I was looking for and found me the perfect Porsche 911. The team's dedication to customer satisfaction is truly impressive.",
          car: "Porsche 911 Turbo S",
          date: "2024-03-05"
        },
        {
          id: 5,
          name: "Robert Williams",
          position: "Entrepreneur",
          image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
          rating: 5,
          text: "Elite Motors delivered an exceptional experience from beginning to end. Their knowledge of luxury vehicles and commitment to finding the perfect match for each client is unparalleled. My Aston Martin purchase was handled flawlessly.",
          car: "Aston Martin DB12",
          date: "2024-03-12"
        }
      ];
      setTestimonials(mockTestimonials);
      setLoading(false);
    }, 1000);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    if (testimonials.length > 0) {
      const interval = setInterval(nextSlide, 5000);
      return () => clearInterval(interval);
    }
  }, [testimonials.length]);

  const renderStars = (rating) => {
    return [...Array(5)].map((_, index) => (
      <Star 
        key={index} 
        className={`h-5 w-5 ${index < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
      />
    ));
  };

  if (loading) {
    return (
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="h-8 bg-gray-200 rounded w-64 mx-auto mb-4 animate-pulse"></div>
            <div className="h-6 bg-gray-200 rounded w-96 mx-auto animate-pulse"></div>
          </div>
          <div className="bg-gray-50 rounded-3xl p-12">
            <div className="max-w-4xl mx-auto">
              <div className="h-32 bg-gray-200 rounded mb-8 animate-pulse"></div>
              <div className="flex items-center justify-center gap-4">
                <div className="w-16 h-16 bg-gray-200 rounded-full animate-pulse"></div>
                <div>
                  <div className="h-6 bg-gray-200 rounded w-32 mb-2 animate-pulse"></div>
                  <div className="h-4 bg-gray-200 rounded w-24 animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (testimonials.length === 0) {
    return null;
  }

  const currentTestimonial = testimonials[currentSlide];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            What Our <span className="text-red-600">Clients Say</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Don't just take our word for it. Hear from our satisfied clients who have found 
            their dream cars through Elite Motors.
          </p>
        </div>

        <div className="relative bg-gray-50 rounded-3xl p-12 shadow-xl">
          <div className="max-w-4xl mx-auto">
            {/* Quote Icon */}
            <div className="text-center mb-8">
              <Quote className="h-16 w-16 text-red-600 mx-auto opacity-20" />
            </div>

            {/* Rating */}
            <div className="flex justify-center mb-6">
              {renderStars(currentTestimonial.rating)}
            </div>

            {/* Testimonial Text */}
            <blockquote className="text-xl md:text-2xl text-gray-700 text-center mb-8 leading-relaxed italic">
              "{currentTestimonial.text}"
            </blockquote>

            {/* Client Info */}
            <div className="flex flex-col md:flex-row items-center justify-center gap-6 mb-8">
              <img 
                src={currentTestimonial.image} 
                alt={currentTestimonial.name}
                className="w-16 h-16 rounded-full object-cover"
              />
              <div className="text-center md:text-left">
                <h4 className="text-xl font-bold text-gray-900">{currentTestimonial.name}</h4>
                <p className="text-gray-600">{currentTestimonial.position}</p>
                <p className="text-sm text-red-600 font-semibold mt-1">
                  Purchased: {currentTestimonial.car}
                </p>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-center gap-4">
              <button 
                onClick={prevSlide}
                className="p-3 rounded-full bg-white shadow-lg hover:shadow-xl transition-shadow duration-300 text-gray-600 hover:text-red-600"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              
              {/* Dots */}
              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`w-3 h-3 rounded-full transition-colors duration-300 ${
                      index === currentSlide ? 'bg-red-600' : 'bg-gray-300 hover:bg-gray-400'
                    }`}
                  />
                ))}
              </div>
              
              <button 
                onClick={nextSlide}
                className="p-3 rounded-full bg-white shadow-lg hover:shadow-xl transition-shadow duration-300 text-gray-600 hover:text-red-600"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </div>
          </div>
        </div>

        {/* Additional Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
          <div className="text-center">
            <div className="text-4xl font-bold text-red-600 mb-2">500+</div>
            <div className="text-gray-600">Happy Customers</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-red-600 mb-2">4.9/5</div>
            <div className="text-gray-600">Average Rating</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-red-600 mb-2">98%</div>
            <div className="text-gray-600">Satisfaction Rate</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;