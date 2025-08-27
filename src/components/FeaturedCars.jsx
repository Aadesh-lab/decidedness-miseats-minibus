import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Eye, ArrowRight } from 'lucide-react';

const FeaturedCars = () => {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [favorites, setFavorites] = useState(new Set());

  useEffect(() => {
    // TODO: Uncomment when backend is ready
    // const fetchCars = async () => {
    //   try {
    //     const response = await axios.get('/api/cars?featured=true');
    //     setCars(response.data);
    //   } catch (error) {
    //     console.error('Error fetching cars:', error);
    //   } finally {
    //     setLoading(false);
    //   }
    // };
    // fetchCars();

    // Mock data for development
    setTimeout(() => {
      const mockCars = [
        {
          id: 1,
          name: "Lamborghini Huracán",
          model: "EVO Spyder",
          price: 275000,
          image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
          year: 2024,
          mileage: "0 miles",
          engine: "5.2L V10",
          horsepower: 630,
          featured: true
        },
        {
          id: 2,
          name: "Ferrari 488",
          model: "GTB",
          price: 330000,
          image: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
          year: 2024,
          mileage: "0 miles",
          engine: "3.9L V8 Twin-Turbo",
          horsepower: 661,
          featured: true
        },
        {
          id: 3,
          name: "McLaren 720S",
          model: "Spider",
          price: 315000,
          image: "https://images.unsplash.com/photo-1621135802920-133df287f89c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
          year: 2024,
          mileage: "0 miles",
          engine: "4.0L V8 Twin-Turbo",
          horsepower: 710,
          featured: true
        },
        {
          id: 4,
          name: "Porsche 911",
          model: "Turbo S",
          price: 230000,
          image: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
          year: 2024,
          mileage: "0 miles",
          engine: "3.8L H6 Twin-Turbo",
          horsepower: 640,
          featured: true
        },
        {
          id: 5,
          name: "Aston Martin",
          model: "DB12",
          price: 245000,
          image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
          year: 2024,
          mileage: "0 miles",
          engine: "4.0L V8 Twin-Turbo",
          horsepower: 671,
          featured: true
        },
        {
          id: 6,
          name: "Bentley Continental",
          model: "GT Speed",
          price: 280000,
          image: "https://images.unsplash.com/photo-1563720223428-6cd0ac0c8534?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
          year: 2024,
          mileage: "0 miles",
          engine: "6.0L W12 Twin-Turbo",
          horsepower: 650,
          featured: true
        }
      ];
      setCars(mockCars);
      setLoading(false);
    }, 1000);
  }, []);

  const toggleFavorite = (carId) => {
    const newFavorites = new Set(favorites);
    if (newFavorites.has(carId)) {
      newFavorites.delete(carId);
    } else {
      newFavorites.add(carId);
    }
    setFavorites(newFavorites);
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0
    }).format(price);
  };

  if (loading) {
    return (
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="h-8 bg-gray-200 rounded w-64 mx-auto mb-4 animate-pulse"></div>
            <div className="h-6 bg-gray-200 rounded w-96 mx-auto animate-pulse"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)].map((_, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden animate-pulse">
                <div className="h-64 bg-gray-200"></div>
                <div className="p-6">
                  <div className="h-6 bg-gray-200 rounded mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded w-2/3 mb-4"></div>
                  <div className="h-8 bg-gray-200 rounded w-1/2 mb-4"></div>
                  <div className="space-y-2 mb-6">
                    <div className="h-4 bg-gray-200 rounded"></div>
                    <div className="h-4 bg-gray-200 rounded"></div>
                    <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                  </div>
                  <div className="h-12 bg-gray-200 rounded"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Featured <span className="text-red-600">Collection</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover our handpicked selection of the world's most desirable sports cars. 
            Each vehicle represents the pinnacle of automotive engineering and design.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cars.map((car) => (
            <div key={car.id} className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100">
              {/* Image */}
              <div className="relative overflow-hidden">
                <img 
                  src={car.image} 
                  alt={`${car.name} ${car.model}`}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                {/* Actions */}
                <div className="absolute top-4 right-4 flex gap-2">
                  <button 
                    onClick={() => toggleFavorite(car.id)}
                    className={`p-2 rounded-full backdrop-blur-sm transition-all duration-300 ${
                      favorites.has(car.id) 
                        ? 'bg-red-600 text-white' 
                        : 'bg-white/80 text-gray-700 hover:bg-red-600 hover:text-white'
                    }`}
                  >
                    <Heart className={`h-5 w-5 ${favorites.has(car.id) ? 'fill-current' : ''}`} />
                  </button>
                  <Link 
                    to={`/cars/${car.id}`}
                    className="p-2 rounded-full bg-white/80 text-gray-700 hover:bg-blue-600 hover:text-white backdrop-blur-sm transition-all duration-300"
                  >
                    <Eye className="h-5 w-5" />
                  </Link>
                </div>

                {/* Badge */}
                <div className="absolute bottom-4 left-4">
                  <span className="bg-red-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    Featured
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {car.name} <span className="font-normal text-gray-600">{car.model}</span>
                </h3>
                <p className="text-3xl font-bold text-red-600 mb-4">
                  {formatPrice(car.price)}
                </p>

                {/* Specifications */}
                <div className="space-y-2 text-sm text-gray-600 mb-6">
                  <div className="flex justify-between">
                    <span>Year:</span>
                    <span className="font-semibold text-gray-900">{car.year}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Mileage:</span>
                    <span className="font-semibold text-gray-900">{car.mileage}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Engine:</span>
                    <span className="font-semibold text-gray-900">{car.engine}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Power:</span>
                    <span className="font-semibold text-gray-900">{car.horsepower} HP</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <Link 
                    to={`/cars/${car.id}`}
                    className="flex-1 bg-red-600 text-white text-center py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors duration-300"
                  >
                    View Details
                  </Link>
                  <Link 
                    to={`/contact?car=${car.id}`}
                    className="flex-1 bg-gray-900 text-white text-center py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors duration-300"
                  >
                    Get Quote
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-16">
          <Link 
            to="/inventory"
            className="group inline-flex items-center gap-2 bg-red-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-red-700 transition-all duration-300"
          >
            View All Cars
            <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedCars;