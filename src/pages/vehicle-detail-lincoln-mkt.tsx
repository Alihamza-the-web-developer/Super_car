import { useState, useEffect } from "react";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";

export default function LincolnMKTDetail() {
  const [, setLocation] = useLocation();
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />

      {/* Hero Section */}
      <div className="relative h-[60vh] overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center" 
          style={{ 
            backgroundImage: "url('/icons/mkt-sedan.jpg')",
            filter: "brightness(0.6)"
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent"></div>
        <div className="relative h-full flex items-end">
          <div className="container mx-auto px-6 pb-16">
            <div className={`transform transition-all duration-1000 ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              <h1 className="text-5xl md:text-6xl font-bold mb-4">Lincoln MKT Sedan</h1>
              <p className="text-xl text-gray-300 max-w-2xl">Business class excellence for the modern executive traveler</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Left Column - Specifications */}
          <div className="lg:col-span-2 space-y-12">
            <section className={`transform transition-all duration-1000 delay-100 ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              <h2 className="text-3xl font-bold mb-6 text-blue-400">Vehicle Overview</h2>
              <p className="text-lg text-gray-300 mb-6">
                The Lincoln MKT Sedan represents the perfect balance of business-class luxury and practical functionality. 
                With its distinctive design, powerful performance, and executive-focused amenities, the MKT delivers 
                a premium transportation experience for discerning professionals and VIP clients.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
                <div className="bg-gray-900 p-6 rounded-xl">
                  <h3 className="text-xl font-semibold mb-4 text-blue-300">Engine Specifications</h3>
                  <ul className="space-y-3 text-gray-300">
                    <li className="flex items-center">
                      <span className="text-blue-400 mr-2">•</span>
                      <span><strong>Engine Type:</strong> 3.5L Twin-Turbocharged EcoBoost® V6</span>
                    </li>
                    <li className="flex items-center">
                      <span className="text-blue-400 mr-2">•</span>
                      <span><strong>Horsepower:</strong> 365 hp @ 5,500 rpm</span>
                    </li>
                    <li className="flex items-center">
                      <span className="text-blue-400 mr-2">•</span>
                      <span><strong>Torque:</strong> 350 lb-ft @ 3,500 rpm</span>
                    </li>
                    <li className="flex items-center">
                      <span className="text-blue-400 mr-2">•</span>
                      <span><strong>Transmission:</strong> 6-speed SelectShift® automatic</span>
                    </li>
                    <li className="flex items-center">
                      <span className="text-blue-400 mr-2">•</span>
                      <span><strong>Drive Type:</strong> Intelligent All-Wheel Drive (AWD)</span>
                    </li>
                  </ul>
                </div>
                <div className="bg-gray-900 p-6 rounded-xl">
                  <h3 className="text-xl font-semibold mb-4 text-blue-300">Performance</h3>
                  <ul className="space-y-3 text-gray-300">
                    <li className="flex items-center">
                      <span className="text-blue-400 mr-2">•</span>
                      <span><strong>0-60 MPH:</strong> 6.1 seconds</span>
                    </li>
                    <li className="flex items-center">
                      <span className="text-blue-400 mr-2">•</span>
                      <span><strong>Top Speed:</strong> 130 mph (electronically limited)</span>
                    </li>
                    <li className="flex items-center">
                      <span className="text-blue-400 mr-2">•</span>
                      <span><strong>Fuel Economy:</strong> 16 city / 24 highway mpg</span>
                    </li>
                    <li className="flex items-center">
                      <span className="text-blue-400 mr-2">•</span>
                      <span><strong>Suspension:</strong> Continuously Controlled Damping (CCD)</span>
                    </li>
                    <li className="flex items-center">
                      <span className="text-blue-400 mr-2">•</span>
                      <span><strong>Braking:</strong> Four-wheel disc brakes with ABS</span>
                    </li>
                  </ul>
                </div>
              </div>
            </section>

            <section className={`transform transition-all duration-1000 delay-200 ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              <h2 className="text-3xl font-bold mb-6 text-blue-400">Special Features</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-gray-900 p-6 rounded-xl">
                  <h3 className="text-xl font-semibold mb-4 text-blue-300">Executive Interior</h3>
                  <ul className="space-y-3 text-gray-300">
                    <li className="flex items-center">
                      <span className="text-blue-400 mr-2">•</span>
                      <span><strong>Bridge of Weir™ Leather:</strong> Premium leather seating surfaces</span>
                    </li>
                    <li className="flex items-center">
                      <span className="text-blue-400 mr-2">•</span>
                      <span><strong>Spacious Cabin:</strong> Generous headroom and legroom for all passengers</span>
                    </li>
                    <li className="flex items-center">
                      <span className="text-blue-400 mr-2">•</span>
                      <span><strong>Ambient Lighting:</strong> Customizable LED lighting throughout cabin</span>
                    </li>
                    <li className="flex items-center">
                      <span className="text-blue-400 mr-2">•</span>
                      <span><strong>Climate Control:</strong> Tri-zone automatic climate system</span>
                    </li>
                    <li className="flex items-center">
                      <span className="text-blue-400 mr-2">•</span>
                      <span><strong>Rear Comfort:</strong> Heated rear seats with extra legroom</span>
                    </li>
                  </ul>
                </div>
                <div className="bg-gray-900 p-6 rounded-xl">
                  <h3 className="text-xl font-semibold mb-4 text-blue-300">Business Technology</h3>
                  <ul className="space-y-3 text-gray-300">
                    <li className="flex items-center">
                      <span className="text-blue-400 mr-2">•</span>
                      <span><strong>SYNC® 3:</strong> Voice-activated technology with 8" touchscreen</span>
                    </li>
                    <li className="flex items-center">
                      <span className="text-blue-400 mr-2">•</span>
                      <span><strong>THX® II Certified Audio:</strong> Premium sound system with 14 speakers</span>
                    </li>
                    <li className="flex items-center">
                      <span className="text-blue-400 mr-2">•</span>
                      <span><strong>Navigation:</strong> Voice-activated navigation with SiriusXM Traffic</span>
                    </li>
                    <li className="flex items-center">
                      <span className="text-blue-400 mr-2">•</span>
                      <span><strong>Connectivity:</strong> Multiple USB ports and 110V power outlet</span>
                    </li>
                    <li className="flex items-center">
                      <span className="text-blue-400 mr-2">•</span>
                      <span><strong>Wi-Fi:</strong> 4G LTE Wi-Fi hotspot capability</span>
                    </li>
                  </ul>
                </div>
              </div>
            </section>

            <section className={`transform transition-all duration-1000 delay-300 ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              <h2 className="text-3xl font-bold mb-6 text-blue-400">Safety & Driver Assistance</h2>
              <div className="bg-gray-900 p-6 rounded-xl">
                <ul className="space-y-3 text-gray-300">
                  <li className="flex items-center">
                    <span className="text-blue-400 mr-2">•</span>
                    <span><strong>Adaptive Cruise Control:</strong> Maintains safe following distance</span>
                  </li>
                  <li className="flex items-center">
                    <span className="text-blue-400 mr-2">•</span>
                    <span><strong>Collision Warning:</strong> With brake support for emergency situations</span>
                  </li>
                  <li className="flex items-center">
                    <span className="text-blue-400 mr-2">•</span>
                    <span><strong>Blind Spot Information System:</strong> With cross-traffic alert</span>
                  </li>
                  <li className="flex items-center">
                    <span className="text-blue-400 mr-2">•</span>
                    <span><strong>Lane-Keeping System:</strong> Helps maintain lane position</span>
                  </li>
                  <li className="flex items-center">
                    <span className="text-blue-400 mr-2">•</span>
                    <span><strong>Active Park Assist:</strong> Helps with parallel parking maneuvers</span>
                  </li>
                  <li className="flex items-center">
                    <span className="text-blue-400 mr-2">•</span>
                    <span><strong>360-Degree Camera:</strong> For complete visibility around the vehicle</span>
                  </li>
                </ul>
              </div>
            </section>

            <section className={`transform transition-all duration-1000 delay-400 ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              <h2 className="text-3xl font-bold mb-6 text-blue-400">Exterior Design</h2>
              <p className="text-lg text-gray-300 mb-6">
                The Lincoln MKT Sedan features a distinctive exterior design that balances professional presence with modern luxury. 
                Its unique silhouette and thoughtful details create a vehicle that stands out in the executive transportation segment.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
                <div className="bg-gray-900 p-6 rounded-xl">
                  <h3 className="text-xl font-semibold mb-4 text-blue-300">Signature Elements</h3>
                  <ul className="space-y-3 text-gray-300">
                    <li className="flex items-center">
                      <span className="text-blue-400 mr-2">•</span>
                      <span><strong>Split-Wing Grille:</strong> Distinctive Lincoln front fascia</span>
                    </li>
                    <li className="flex items-center">
                      <span className="text-blue-400 mr-2">•</span>
                      <span><strong>Adaptive HID Headlamps:</strong> With auto high-beam functionality</span>
                    </li>
                    <li className="flex items-center">
                      <span className="text-blue-400 mr-2">•</span>
                      <span><strong>Power Liftgate:</strong> Hands-free operation for convenience</span>
                    </li>
                    <li className="flex items-center">
                      <span className="text-blue-400 mr-2">•</span>
                      <span><strong>LED Lighting:</strong> Signature tail lamps and approach lighting</span>
                    </li>
                    <li className="flex items-center">
                      <span className="text-blue-400 mr-2">•</span>
                      <span><strong>Panoramic Vista Roof®:</strong> Fixed glass panel with power sunshade</span>
                    </li>
                  </ul>
                </div>
                <div className="bg-gray-900 p-6 rounded-xl">
                  <h3 className="text-xl font-semibold mb-4 text-blue-300">Dimensions & Wheels</h3>
                  <ul className="space-y-3 text-gray-300">
                    <li className="flex items-center">
                      <span className="text-blue-400 mr-2">•</span>
                      <span><strong>Length:</strong> 207.6 inches</span>
                    </li>
                    <li className="flex items-center">
                      <span className="text-blue-400 mr-2">•</span>
                      <span><strong>Width:</strong> 85.7 inches (with mirrors)</span>
                    </li>
                    <li className="flex items-center">
                      <span className="text-blue-400 mr-2">•</span>
                      <span><strong>Height:</strong> 67.4 inches</span>
                    </li>
                    <li className="flex items-center">
                      <span className="text-blue-400 mr-2">•</span>
                      <span><strong>Wheelbase:</strong> 117.9 inches</span>
                    </li>
                    <li className="flex items-center">
                      <span className="text-blue-400 mr-2">•</span>
                      <span><strong>Wheels:</strong> 20-inch polished aluminum with premium finish</span>
                    </li>
                  </ul>
                </div>
              </div>
            </section>

            <section className={`transform transition-all duration-1000 delay-500 ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              <h2 className="text-3xl font-bold mb-6 text-blue-400">Professional Chauffeur Service</h2>
              <p className="text-lg text-gray-300 mb-6">
                Our Lincoln MKT Sedan comes with professional chauffeur service that elevates your transportation experience.
                Our chauffeurs are trained to provide discreet, efficient, and personalized service for business travelers.
              </p>
              <div className="bg-gray-900 p-6 rounded-xl">
                <ul className="space-y-3 text-gray-300">
                  <li className="flex items-center">
                    <span className="text-blue-400 mr-2">•</span>
                    <span><strong>Professional Appearance:</strong> Chauffeurs in formal business attire</span>
                  </li>
                  <li className="flex items-center">
                    <span className="text-blue-400 mr-2">•</span>
                    <span><strong>Business Etiquette:</strong> Trained in corporate protocol and discretion</span>
                  </li>
                  <li className="flex items-center">
                    <span className="text-blue-400 mr-2">•</span>
                    <span><strong>Schedule Management:</strong> Punctual service with real-time flight tracking</span>
                  </li>
                  <li className="flex items-center">
                    <span className="text-blue-400 mr-2">•</span>
                    <span><strong>Route Optimization:</strong> Knowledge of efficient routes to minimize travel time</span>
                  </li>
                  <li className="flex items-center">
                    <span className="text-blue-400 mr-2">•</span>
                    <span><strong>Concierge Assistance:</strong> Help with luggage and door-to-door service</span>
                  </li>
                  <li className="flex items-center">
                    <span className="text-blue-400 mr-2">•</span>
                    <span><strong>Privacy:</strong> Professional confidentiality for business conversations</span>
                  </li>
                </ul>
              </div>
            </section>

            <section className={`transform transition-all duration-1000 delay-600 ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              <h2 className="text-3xl font-bold mb-6 text-blue-400">Ideal For</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-gray-900 p-6 rounded-xl text-center">
                  <div className="text-blue-400 text-4xl mb-4">✈️</div>
                  <h3 className="text-xl font-semibold mb-2">Airport Transfers</h3>
                  <p className="text-gray-300">Reliable and comfortable transportation to and from airports with flight tracking</p>
                </div>
                <div className="bg-gray-900 p-6 rounded-xl text-center">
                  <div className="text-blue-400 text-4xl mb-4">💼</div>
                  <h3 className="text-xl font-semibold mb-2">Corporate Travel</h3>
                  <p className="text-gray-300">Professional transportation for executives, clients, and business meetings</p>
                </div>
                <div className="bg-gray-900 p-6 rounded-xl text-center">
                  <div className="text-blue-400 text-4xl mb-4">🌃</div>
                  <h3 className="text-xl font-semibold mb-2">City Tours</h3>
                  <p className="text-gray-300">Comfortable exploration of city attractions with knowledgeable chauffeurs</p>
                </div>
              </div>
            </section>
          </div>

          {/* Right Column - Booking Info */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <div className={`bg-gray-900 rounded-xl overflow-hidden shadow-xl transform transition-all duration-1000 delay-400 ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-4">Book This Vehicle</h3>
                  <div className="space-y-4 mb-6">
                    <div className="flex justify-between items-center border-b border-gray-700 pb-3">
                      <span className="text-gray-400">Base Rate</span>
                      <span className="font-semibold">$130/hour</span>
                    </div>
                    <div className="flex justify-between items-center border-b border-gray-700 pb-3">
                      <span className="text-gray-400">Capacity</span>
                      <span className="font-semibold">3 Passengers</span>
                    </div>
                    <div className="flex justify-between items-center border-b border-gray-700 pb-3">
                      <span className="text-gray-400">Luggage</span>
                      <span className="font-semibold">2 Large Suitcases</span>
                    </div>
                    <div className="flex justify-between items-center border-b border-gray-700 pb-3">
                      <span className="text-gray-400">Chauffeur</span>
                      <span className="font-semibold">Professional Driver</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-400">Amenities</span>
                      <span className="font-semibold">Business Class</span>
                    </div>
                  </div>
                  
                  <Button 
                    onClick={() => setLocation('/airport-transfer-booking')}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition-colors"
                  >
                    Book Now
                  </Button>
                  
                  <div className="mt-6 text-center">
                    <p className="text-sm text-gray-400">
                      Need assistance? Call us at
                      <a href="tel:+18001234567" className="text-blue-400 ml-1 hover:underline">
                        1-800-123-4567
                      </a>
                    </p>
                  </div>
                </div>
                
                <div className="bg-gray-800 p-6">
                  <h4 className="font-semibold mb-3 text-lg">Included Amenities</h4>
                  <ul className="space-y-2 text-sm text-gray-300">
                    <li className="flex items-center">
                      <span className="text-green-400 mr-2">✓</span>
                      <span>Complimentary bottled water</span>
                    </li>
                    <li className="flex items-center">
                      <span className="text-green-400 mr-2">✓</span>
                      <span>Wi-Fi connectivity</span>
                    </li>
                    <li className="flex items-center">
                      <span className="text-green-400 mr-2">✓</span>
                      <span>Phone charging cables</span>
                    </li>
                    <li className="flex items-center">
                      <span className="text-green-400 mr-2">✓</span>
                      <span>Daily newspapers</span>
                    </li>
                    <li className="flex items-center">
                      <span className="text-green-400 mr-2">✓</span>
                      <span>Premium sound system</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}