import { Helmet } from 'react-helmet-async';
import Services from '../components/services';
import Footer from '../components/footer';
import Navbar from '../components/navbar';
import TestimonialsCarouselFixed from '../components/testimonials-carousel-fixed';

export default function ServicesPage() {
  return (
    <>
      <Helmet>
        <title>Our Services | Luxury Transportation</title>
        <meta name="description" content="Premium transportation services including airport transfers, city tours, and event hire." />
      </Helmet>
      
      <Navbar />
      
      <div className="min-h-screen bg-gradient-to-b from-slate-900 to-black pt-24">
        {/* Hero Section with Parallax Effect */}
        <div className="relative h-[50vh] md:h-[60vh] overflow-hidden">
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ 
              backgroundImage: "url('/icons/mer-f.jpg')", 
              backgroundAttachment: "fixed",
              filter: "brightness(0.4)"
            }}
          ></div>
          <div className="absolute inset-0 bg-black bg-opacity-50"></div>
          <div className="relative h-full flex items-center justify-center">
            <div className="text-center px-6">
              <h1 className="font-serif text-5xl md:text-7xl font-bold text-white mb-6 drop-shadow-lg">
                <span className="text-yellow-400">Premium</span> Services
              </h1>
              <div className="w-24 h-1 bg-yellow-400 mx-auto mb-6"></div>
              <p className="text-xl md:text-2xl text-white font-light max-w-3xl mx-auto">
                Experience unparalleled luxury and comfort with our elite transportation solutions
              </p>
            </div>
          </div>
        </div>
        
        {/* Main Services Component */}
        <Services />
        
        {/* Why Choose Us Section */}
        <div className="py-20 bg-gradient-to-b from-black to-slate-900">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-6">
                Why Choose <span className="text-yellow-400">Our Services</span>
              </h2>
              <div className="w-24 h-1 bg-yellow-400 mx-auto mb-8"></div>
              <p className="text-xl text-gray-300 font-light max-w-3xl mx-auto">
                We pride ourselves on delivering exceptional service that exceeds expectations
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-8 rounded-3xl border-2 border-yellow-400 shadow-luxury transform transition-all duration-300 hover:scale-105">
                <div className="bg-black w-20 h-20 rounded-xl flex items-center justify-center mb-8 mx-auto">
                  <i className="fas fa-clock text-yellow-400 text-4xl"></i>
                </div>
                <h3 className="font-serif text-2xl font-semibold text-white mb-4 text-center">
                  Punctuality Guaranteed
                </h3>
                <div className="w-16 h-0.5 bg-yellow-400 mx-auto mb-6"></div>
                <p className="text-gray-300 text-center">
                  We understand the importance of time. Our drivers are always punctual, ensuring you reach your destination on schedule.
                </p>
              </div>
              
              <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-8 rounded-3xl border-2 border-yellow-400 shadow-luxury transform transition-all duration-300 hover:scale-105">
                <div className="bg-black w-20 h-20 rounded-xl flex items-center justify-center mb-8 mx-auto">
                  <i className="fas fa-star text-yellow-400 text-4xl"></i>
                </div>
                <h3 className="font-serif text-2xl font-semibold text-white mb-4 text-center">
                  Premium Fleet
                </h3>
                <div className="w-16 h-0.5 bg-yellow-400 mx-auto mb-6"></div>
                <p className="text-gray-300 text-center">
                  Our fleet consists of only the finest luxury vehicles, meticulously maintained to provide you with a comfortable and stylish journey.
                </p>
              </div>
              
              <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-8 rounded-3xl border-2 border-yellow-400 shadow-luxury transform transition-all duration-300 hover:scale-105">
                <div className="bg-black w-20 h-20 rounded-xl flex items-center justify-center mb-8 mx-auto">
                  <i className="fas fa-user-tie text-yellow-400 text-4xl"></i>
                </div>
                <h3 className="font-serif text-2xl font-semibold text-white mb-4 text-center">
                  Professional Chauffeurs
                </h3>
                <div className="w-16 h-0.5 bg-yellow-400 mx-auto mb-6"></div>
                <p className="text-gray-300 text-center">
                  Our professional chauffeurs are trained to provide exceptional service with discretion, ensuring your journey is smooth and enjoyable.
                </p>
              </div>
            </div>
            
            {/* Call to Action */}
            <div className="mt-16 text-center">
              <button 
                onClick={() => window.location.href = '/airport-transfer-booking'}
                className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold py-4 px-8 rounded-full transition-all duration-300 transform hover:scale-105 shadow-xl"
              >
                Book Your Luxury Experience
              </button>
            </div>
          </div>
        </div>
        
        {/* 24/7 Service Section */}
        <div className="py-20 bg-gradient-to-b from-slate-900 to-black">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-6">
                <span className="text-yellow-400">24/7</span> Service
              </h2>
              <div className="w-24 h-1 bg-yellow-400 mx-auto mb-8"></div>
              <p className="text-xl text-gray-300 font-light max-w-3xl mx-auto">
                Our luxury transportation is available around the clock, whenever you need us
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-10 rounded-3xl border-2 border-yellow-400 shadow-luxury">
                <div className="bg-black w-20 h-20 rounded-xl flex items-center justify-center mb-8 mx-auto">
                  <i className="fas fa-headset text-yellow-400 text-4xl"></i>
                </div>
                <h3 className="font-serif text-2xl font-semibold text-white mb-4 text-center">
                  Always Available Support
                </h3>
                <div className="w-16 h-0.5 bg-yellow-400 mx-auto mb-6"></div>
                <p className="text-gray-300 text-center">
                  Our dedicated customer service team is available 24/7 to assist with bookings, changes, or any questions you may have about our services.
                </p>
              </div>
              
              <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-10 rounded-3xl border-2 border-yellow-400 shadow-luxury">
                <div className="bg-black w-20 h-20 rounded-xl flex items-center justify-center mb-8 mx-auto">
                  <i className="fas fa-car text-yellow-400 text-4xl"></i>
                </div>
                <h3 className="font-serif text-2xl font-semibold text-white mb-4 text-center">
                  Round-the-Clock Transportation
                </h3>
                <div className="w-16 h-0.5 bg-yellow-400 mx-auto mb-6"></div>
                <p className="text-gray-300 text-center">
                  Whether it's an early morning airport transfer or late-night event transportation, our professional chauffeurs are ready to serve you at any hour.
                </p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Testimonials Section */}
        <div className="py-20 bg-gradient-to-b from-black to-slate-900">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-6">
                Client <span className="text-yellow-400">Testimonials</span>
              </h2>
              <div className="w-24 h-1 bg-yellow-400 mx-auto mb-8"></div>
              <p className="text-xl text-gray-300 font-light max-w-3xl mx-auto">
                What our valued clients say about our luxury transportation services
              </p>
            </div>
            
            <TestimonialsCarouselFixed />
          </div>
        </div>
        
        {/* Experience Website Section */}
        <div className="py-20 bg-gradient-to-b from-slate-900 to-black">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-6">
                Experience Our <span className="text-yellow-400">Website</span>
              </h2>
              <div className="w-24 h-1 bg-yellow-400 mx-auto mb-8"></div>
              <p className="text-xl text-gray-300 font-light max-w-3xl mx-auto">
                Discover more about our luxury transportation services and offerings
              </p>
            </div>
            
            <div className="flex flex-col md:flex-row justify-center items-center gap-8">
              <button 
                onClick={() => window.location.href = '/'}
                className="bg-transparent hover:bg-yellow-400 text-yellow-400 hover:text-black font-bold py-4 px-8 border-2 border-yellow-400 hover:border-transparent rounded-full transition-all duration-300 transform hover:scale-105 shadow-xl"
              >
                Explore Our Website
              </button>
              
              <button 
                onClick={() => window.location.href = '/airport-transfer-booking'}
                className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold py-4 px-8 rounded-full transition-all duration-300 transform hover:scale-105 shadow-xl"
              >
                Book Now
              </button>
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </>
  );
}