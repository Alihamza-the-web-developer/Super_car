import { useState, useEffect } from "react";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";

export default function LincolnContinentalDetail() {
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
            backgroundImage: "url('/icons/continental-sedan.jpg')",
            filter: "brightness(0.6)"
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent"></div>
        <div className="relative h-full flex items-end">
          <div className="container mx-auto px-6 pb-16">
            <div className={`transform transition-all duration-1000 ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              <h1 className="text-5xl md:text-6xl font-bold mb-4">Lincoln Continental Sedan</h1>
              <p className="text-xl text-gray-300 max-w-2xl">Experience unparalleled luxury and sophistication with our flagship sedan</p>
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
                The Lincoln Continental represents the pinnacle of American luxury. With its distinctive design, powerful performance, and sophisticated technology, 
                the Continental delivers an exceptional driving experience that combines comfort, style, and innovation.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
                <div className="bg-gray-900 p-6 rounded-xl">
                  <h3 className="text-xl font-semibold mb-4 text-blue-300">Engine Specifications</h3>
                  <ul className="space-y-3 text-gray-300">
                    <li className="flex items-center">
                      <span className="text-blue-400 mr-2">•</span>
                      <span><strong>Engine Type:</strong> 3.0L Twin-Turbocharged V6</span>
                    </li>
                    <li className="flex items-center">
                      <span className="text-blue-400 mr-2">•</span>
                      <span><strong>Horsepower:</strong> 400 hp @ 5,750 rpm</span>
                    </li>
                    <li className="flex items-center">
                      <span className="text-blue-400 mr-2">•</span>
                      <span><strong>Torque:</strong> 400 lb-ft @ 2,750 rpm</span>
                    </li>
                    <li className="flex items-center">
                      <span className="text-blue-400 mr-2">•</span>
                      <span><strong>Transmission:</strong> 6-speed SelectShift® automatic</span>
                    </li>
                    <li className="flex items-center">
                      <span className="text-blue-400 mr-2">•</span>
                      <span><strong>Drive Type:</strong> All-Wheel Drive (AWD)</span>
                    </li>
                  </ul>
                </div>
                <div className="bg-gray-900 p-6 rounded-xl">
                  <h3 className="text-xl font-semibold mb-4 text-blue-300">Performance</h3>
                  <ul className="space-y-3 text-gray-300">
                    <li className="flex items-center">
                      <span className="text-blue-400 mr-2">•</span>
                      <span><strong>0-60 MPH:</strong> 5.5 seconds</span>
                    </li>
                    <li className="flex items-center">
                      <span className="text-blue-400 mr-2">•</span>
                      <span><strong>Top Speed:</strong> 155 mph (electronically limited)</span>
                    </li>
                    <li className="flex items-center">
                      <span className="text-blue-400 mr-2">•</span>
                      <span><strong>Fuel Economy:</strong> 18 city / 27 highway mpg</span>
                    </li>
                    <li className="flex items-center">
                      <span className="text-blue-400 mr-2">•</span>
                      <span><strong>Suspension:</strong> Adaptive suspension with Lincoln Drive Control</span>
                    </li>
                    <li className="flex items-center">
                      <span className="text-blue-400 mr-2">•</span>
                      <span><strong>Braking:</strong> High-performance disc brakes with ABS</span>
                    </li>
                  </ul>
                </div>
              </div>
            </section>

            <section className={`transform transition-all duration-1000 delay-200 ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              <h2 className="text-3xl font-bold mb-6 text-blue-400">Special Features</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-gray-900 p-6 rounded-xl">
                  <h3 className="text-xl font-semibold mb-4 text-blue-300">Luxury Interior</h3>
                  <ul className="space-y-3 text-gray-300">
                    <li className="flex items-center">
                      <span className="text-blue-400 mr-2">•</span>
                      <span><strong>Perfect Position Seats:</strong> 30-way adjustable with massage function</span>
                    </li>
                    <li className="flex items-center">
                      <span className="text-blue-400 mr-2">•</span>
                      <span><strong>Premium Materials:</strong> Hand-wrapped leather dashboard and door panels</span>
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
                      <span><strong>Rear Seating:</strong> Reclining rear seats with heating, cooling, and massage</span>
                    </li>
                  </ul>
                </div>
                <div className="bg-gray-900 p-6 rounded-xl">
                  <h3 className="text-xl font-semibold mb-4 text-blue-300">Technology</h3>
                  <ul className="space-y-3 text-gray-300">
                    <li className="flex items-center">
                      <span className="text-blue-400 mr-2">•</span>
                      <span><strong>SYNC® 3:</strong> Voice-activated technology with 10" touchscreen</span>
                    </li>
                    <li className="flex items-center">
                      <span className="text-blue-400 mr-2">•</span>
                      <span><strong>Revel® Ultima Audio:</strong> 19-speaker premium sound system</span>
                    </li>
                    <li className="flex items-center">
                      <span className="text-blue-400 mr-2">•</span>
                      <span><strong>Head-Up Display:</strong> Customizable information projected onto windshield</span>
                    </li>
                    <li className="flex items-center">
                      <span className="text-blue-400 mr-2">•</span>
                      <span><strong>Digital Instrument Cluster:</strong> 12.3" configurable LCD display</span>
                    </li>
                    <li className="flex items-center">
                      <span className="text-blue-400 mr-2">•</span>
                      <span><strong>Connectivity:</strong> 4G LTE Wi-Fi hotspot for up to 10 devices</span>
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
                    <span><strong>Lincoln Co-Pilot360™:</strong> Comprehensive suite of driver-assist technologies</span>
                  </li>
                  <li className="flex items-center">
                    <span className="text-blue-400 mr-2">•</span>
                    <span><strong>Pre-Collision Assist:</strong> With automatic emergency braking</span>
                  </li>
                  <li className="flex items-center">
                    <span className="text-blue-400 mr-2">•</span>
                    <span><strong>360-Degree Camera:</strong> With split-view display</span>
                  </li>
                  <li className="flex items-center">
                    <span className="text-blue-400 mr-2">•</span>
                    <span><strong>Adaptive Cruise Control:</strong> With stop-and-go and lane centering</span>
                  </li>
                  <li className="flex items-center">
                    <span className="text-blue-400 mr-2">•</span>
                    <span><strong>Active Park Assist Plus:</strong> Hands-free parallel and perpendicular parking</span>
                  </li>
                  <li className="flex items-center">
                    <span className="text-blue-400 mr-2">•</span>
                    <span><strong>Head-Up Display:</strong> Keeps your eyes on the road with key information</span>
                  </li>
                </ul>
              </div>
            </section>

            <section className={`transform transition-all duration-1000 delay-400 ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              <h2 className="text-3xl font-bold mb-6 text-blue-400">Exterior Design</h2>
              <p className="text-lg text-gray-300 mb-6">
                The Lincoln Continental's exterior design is a perfect blend of classic elegance and modern sophistication. 
                Its distinctive silhouette and thoughtful details create a commanding presence on the road.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
                <div className="bg-gray-900 p-6 rounded-xl">
                  <h3 className="text-xl font-semibold mb-4 text-blue-300">Signature Elements</h3>
                  <ul className="space-y-3 text-gray-300">
                    <li className="flex items-center">
                      <span className="text-blue-400 mr-2">•</span>
                      <span><strong>Illuminated Welcome Sequence:</strong> Distinctive lighting that activates as you approach</span>
                    </li>
                    <li className="flex items-center">
                      <span className="text-blue-400 mr-2">•</span>
                      <span><strong>Signature Grille:</strong> Bold mesh pattern with chrome finish</span>
                    </li>
                    <li className="flex items-center">
                      <span className="text-blue-400 mr-2">•</span>
                      <span><strong>E-Latch Door Handles:</strong> Elegant door handles integrated into the beltline</span>
                    </li>
                    <li className="flex items-center">
                      <span className="text-blue-400 mr-2">•</span>
                      <span><strong>LED Lighting:</strong> Adaptive LED headlamps and distinctive tail lamps</span>
                    </li>
                    <li className="flex items-center">
                      <span className="text-blue-400 mr-2">•</span>
                      <span><strong>Panoramic Moonroof:</strong> Power-retractable with solar tint</span>
                    </li>
                  </ul>
                </div>
                <div className="bg-gray-900 p-6 rounded-xl">
                  <h3 className="text-xl font-semibold mb-4 text-blue-300">Dimensions & Wheels</h3>
                  <ul className="space-y-3 text-gray-300">
                    <li className="flex items-center">
                      <span className="text-blue-400 mr-2">•</span>
                      <span><strong>Length:</strong> 201.4 inches</span>
                    </li>
                    <li className="flex items-center">
                      <span className="text-blue-400 mr-2">•</span>
                      <span><strong>Width:</strong> 82.3 inches (with mirrors)</span>
                    </li>
                    <li className="flex items-center">
                      <span className="text-blue-400 mr-2">•</span>
                      <span><strong>Height:</strong> 58.5 inches</span>
                    </li>
                    <li className="flex items-center">
                      <span className="text-blue-400 mr-2">•</span>
                      <span><strong>Wheelbase:</strong> 117.9 inches</span>
                    </li>
                    <li className="flex items-center">
                      <span className="text-blue-400 mr-2">•</span>
                      <span><strong>Wheels:</strong> 20-inch polished aluminum with dark tarnish finish</span>
                    </li>
                  </ul>
                </div>
              </div>
            </section>

            <section className={`transform transition-all duration-1000 delay-500 ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              <h2 className="text-3xl font-bold mb-6 text-blue-400">Chauffeur Experience</h2>
              <p className="text-lg text-gray-300 mb-6">
                Our professional chauffeurs are trained to provide an exceptional experience that goes beyond transportation. 
                When you book the Lincoln Continental, you're not just reserving a luxury vehicle – you're securing a premium service experience.
              </p>
              <div className="bg-gray-900 p-6 rounded-xl">
                <ul className="space-y-3 text-gray-300">
                  <li className="flex items-center">
                    <span className="text-blue-400 mr-2">•</span>
                    <span><strong>Professional Attire:</strong> Chauffeurs are impeccably dressed in formal business attire</span>
                  </li>
                  <li className="flex items-center">
                    <span className="text-blue-400 mr-2">•</span>
                    <span><strong>Personalized Service:</strong> Tailored to your preferences and requirements</span>
                  </li>
                  <li className="flex items-center">
                    <span className="text-blue-400 mr-2">•</span>
                    <span><strong>Local Knowledge:</strong> Extensive familiarity with routes, venues, and attractions</span>
                  </li>
                  <li className="flex items-center">
                    <span className="text-blue-400 mr-2">•</span>
                    <span><strong>Punctuality:</strong> Always arrives 15 minutes before scheduled pickup time</span>
                  </li>
                  <li className="flex items-center">
                    <span className="text-blue-400 mr-2">•</span>
                    <span><strong>Discretion:</strong> Professional confidentiality and privacy</span>
                  </li>
                  <li className="flex items-center">
                    <span className="text-blue-400 mr-2">•</span>
                    <span><strong>Assistance:</strong> Door-to-door service with luggage handling</span>
                  </li>
                </ul>
              </div>
            </section>

            <section className={`transform transition-all duration-1000 delay-600 ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              <h2 className="text-3xl font-bold mb-6 text-blue-400">Perfect For</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-gray-900 p-6 rounded-xl text-center">
                  <div className="text-blue-400 text-4xl mb-4">✈️</div>
                  <h3 className="text-xl font-semibold mb-2">Airport Transfers</h3>
                  <p className="text-gray-300">Start and end your journey in comfort with our reliable airport transfer service</p>
                </div>
                <div className="bg-gray-900 p-6 rounded-xl text-center">
                  <div className="text-blue-400 text-4xl mb-4">💼</div>
                  <h3 className="text-xl font-semibold mb-2">Business Travel</h3>
                  <p className="text-gray-300">Make a professional impression and work on the go with our business-ready amenities</p>
                </div>
                <div className="bg-gray-900 p-6 rounded-xl text-center">
                  <div className="text-blue-400 text-4xl mb-4">🥂</div>
                  <h3 className="text-xl font-semibold mb-2">Special Occasions</h3>
                  <p className="text-gray-300">Celebrate in style with our luxury transportation for weddings, anniversaries, and events</p>
                </div>
              </div>
            </section>
          </div>

          {/* Right Column - Booking Info
          div = app.css 'terms of text-wp p-9 celebrate in div section 
          className class he p vite testimonials.tsx services.jsx ome occasions make a professional impression and work on the go with our business ready aneniteies p
          ' */}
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
                      <span className="font-semibold">4 Passengers</span>
                    </div>
                    <div className="flex justify-between items-center border-b border-gray-700 pb-3">
                      <span className="text-gray-400">Luggage</span>
                      <span className="font-semibold">3 Large Suitcases</span>
                    </div>
                    <div className="flex justify-between items-center border-b border-gray-700 pb-3">
                      <span className="text-gray-400">Chauffeur</span>
                      <span className="font-semibold">Professional Driver</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-400">Amenities</span>
                      <span className="font-semibold">Premium</span>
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
                      <span>Climate control</span>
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