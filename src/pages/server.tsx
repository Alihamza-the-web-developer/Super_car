import { Helmet } from 'react-helmet-async';
import Navbar from '../components/navbar';
import Footer from '../components/footer';
import TestimonialsCarouselFixed from '../components/testimonials-carousel-fixed';
import { useLocation } from 'wouter';

export default function ServerPage() {
  const [, setLocation] = useLocation();

  const handleBookNow = () => {
    setLocation('/airport-transfer-booking');
  };

  const handleExploreWebsite = () => {
    setLocation('/');
  };

  return (
    <>
      <Helmet>
        <title>Server Solutions | Luxury Transportation</title>
        <meta name="description" content="Premium server solutions for your transportation business needs." />
      </Helmet>
      
      <Navbar />
      
      <div className="min-h-screen bg-gradient-to-b from-slate-900 to-black pt-24">
        {/* Hero Section with Parallax Effect */}
        <div className="relative h-[50vh] md:h-[60vh] overflow-hidden">
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ 
              backgroundImage: "url('/icons/suv.jpg')", 
              backgroundAttachment: "fixed",
              filter: "brightness(0.4)"
            }}
          ></div>
          <div className="absolute inset-0 bg-black bg-opacity-50"></div>
          <div className="relative h-full flex items-center justify-center">
            <div className="text-center px-6">
              <h1 className="font-serif text-5xl md:text-7xl font-bold text-white mb-6 drop-shadow-lg">
                <span className="text-yellow-400">Server</span> Solutions
              </h1>
              <div className="w-24 h-1 bg-yellow-400 mx-auto mb-6"></div>
              <p className="text-xl md:text-2xl text-white font-light max-w-3xl mx-auto">
                Powerful and reliable server solutions for your transportation business
              </p>
            </div>
          </div>
        </div>
        
        {/* Main Server Solutions Section */}
        <div className="py-20 bg-gradient-to-b from-black to-slate-900">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-6">
                Our <span className="text-yellow-400">Server</span> Solutions
              </h2>
              <div className="w-24 h-1 bg-yellow-400 mx-auto mb-8"></div>
              <p className="text-xl text-gray-300 font-light max-w-3xl mx-auto">
                Cutting-edge server technology to power your transportation business
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-8 rounded-3xl border-2 border-yellow-400 shadow-luxury transform transition-all duration-300 hover:scale-105">
                <div className="bg-black w-20 h-20 rounded-xl flex items-center justify-center mb-8 mx-auto">
                  <i className="fas fa-server text-yellow-400 text-4xl"></i>
                </div>
                <h3 className="font-serif text-2xl font-semibold text-white mb-4 text-center">
                  Dedicated Servers
                </h3>
                <div className="w-16 h-0.5 bg-yellow-400 mx-auto mb-6"></div>
                <p className="text-gray-300 text-center">
                  High-performance dedicated servers with 99.9% uptime guarantee for your mission-critical transportation applications.
                </p>
              </div>
              
              <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-8 rounded-3xl border-2 border-yellow-400 shadow-luxury transform transition-all duration-300 hover:scale-105">
                <div className="bg-black w-20 h-20 rounded-xl flex items-center justify-center mb-8 mx-auto">
                  <i className="fas fa-cloud text-yellow-400 text-4xl"></i>
                </div>
                <h3 className="font-serif text-2xl font-semibold text-white mb-4 text-center">
                  Cloud Solutions
                </h3>
                <div className="w-16 h-0.5 bg-yellow-400 mx-auto mb-6"></div>
                <p className="text-gray-300 text-center">
                  Scalable cloud infrastructure designed specifically for transportation businesses with real-time fleet management capabilities.
                </p>
              </div>
              
              <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-8 rounded-3xl border-2 border-yellow-400 shadow-luxury transform transition-all duration-300 hover:scale-105">
                <div className="bg-black w-20 h-20 rounded-xl flex items-center justify-center mb-8 mx-auto">
                  <i className="fas fa-shield-alt text-yellow-400 text-4xl"></i>
                </div>
                <h3 className="font-serif text-2xl font-semibold text-white mb-4 text-center">
                  Security Solutions
                </h3>
                <div className="w-16 h-0.5 bg-yellow-400 mx-auto mb-6"></div>
                <p className="text-gray-300 text-center">
                  Enterprise-grade security protocols to protect your customer data and business operations with 24/7 monitoring.
                </p>
              </div>
            </div>
          </div>
        </div>
        
        {/* 24/7 Service Section */}
        <div className="py-20 bg-gradient-to-b from-slate-900 to-black">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-6">
                <span className="text-yellow-400">24/7</span> Server Support
              </h2>
              <div className="w-24 h-1 bg-yellow-400 mx-auto mb-8"></div>
              <p className="text-xl text-gray-300 font-light max-w-3xl mx-auto">
                Round-the-clock technical support for your server infrastructure
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-10 rounded-3xl border-2 border-yellow-400 shadow-luxury">
                <div className="bg-black w-20 h-20 rounded-xl flex items-center justify-center mb-8 mx-auto">
                  <i className="fas fa-headset text-yellow-400 text-4xl"></i>
                </div>
                <h3 className="font-serif text-2xl font-semibold text-white mb-4 text-center">
                  Technical Support
                </h3>
                <div className="w-16 h-0.5 bg-yellow-400 mx-auto mb-6"></div>
                <p className="text-gray-300 text-center">
                  Our dedicated technical support team is available 24/7 to assist with any server issues, ensuring your transportation business runs smoothly at all times.
                </p>
              </div>
              
              <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-10 rounded-3xl border-2 border-yellow-400 shadow-luxury">
                <div className="bg-black w-20 h-20 rounded-xl flex items-center justify-center mb-8 mx-auto">
                  <i className="fas fa-sync text-yellow-400 text-4xl"></i>
                </div>
                <h3 className="font-serif text-2xl font-semibold text-white mb-4 text-center">
                  Continuous Monitoring
                </h3>
                <div className="w-16 h-0.5 bg-yellow-400 mx-auto mb-6"></div>
                <p className="text-gray-300 text-center">
                  Our advanced monitoring systems track server performance 24/7, proactively identifying and resolving issues before they impact your business operations.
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
                What our valued clients say about our server solutions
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
                onClick={handleExploreWebsite}
                className="bg-transparent hover:bg-yellow-400 text-yellow-400 hover:text-black font-bold py-4 px-8 border-2 border-yellow-400 hover:border-transparent rounded-full transition-all duration-300 transform hover:scale-105 shadow-xl"
              >
                Explore Our Website
              </button>
              
              <button 
                onClick={handleBookNow}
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