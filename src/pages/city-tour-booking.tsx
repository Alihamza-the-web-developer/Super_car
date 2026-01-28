import { useState, useEffect, useRef } from "react";
import { useLocation } from "wouter";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface Tour {
  id: string;
  name: string;
  image: string;
  duration: string;
  type: string;
  maxGuests: number;
  price: number;
  highlights: string[];
  description: string;
}

const availableTours: Tour[] = [
  {
    id: "1",
    name: "Historic Downtown Tour",
    image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    duration: "3 hours",
    type: "Cultural Heritage",
    maxGuests: 6,
    price: 120,
    highlights: ["Historic Buildings", "Local Museums", "Cultural Sites", "Photo Opportunities", "Expert Guide"],
    description: "Explore the rich history and cultural heritage of our beautiful city"
  },
  {
    id: "2", 
    name: "Scenic City Highlights",
    image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    duration: "4 hours",
    type: "Scenic Tour",
    maxGuests: 8,
    price: 150,
    highlights: ["Panoramic Views", "Iconic Landmarks", "Scenic Stops", "Professional Photography", "Luxury Vehicle"],
    description: "Discover the most breathtaking views and iconic landmarks in ultimate comfort"
  },
  {
    id: "3",
    name: "Culinary & Food Tour",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    duration: "5 hours",
    type: "Culinary Experience",
    maxGuests: 4,
    price: 200,
    highlights: ["Fine Dining", "Local Delicacies", "Wine Tasting", "Chef Interactions", "Private Dining"],
    description: "Savor the finest local cuisine with our exclusive culinary experience"
  },
  {
    id: "4",
    name: "Luxury Shopping Tour",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    duration: "6 hours",
    type: "Shopping Experience",
    maxGuests: 4,
    price: 180,
    highlights: ["Designer Boutiques", "Personal Shopper", "VIP Access", "Luxury Brands", "Private Styling"],
    description: "Experience exclusive shopping with VIP access to the finest boutiques"
  },
  {
    id: "5",
    name: "Nightlife & Entertainment",
    image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    duration: "6 hours",
    type: "Entertainment",
    maxGuests: 8,
    price: 250,
    highlights: ["Exclusive Venues", "VIP Access", "Premium Drinks", "Live Entertainment", "Late Night Dining"],
    description: "Experience the city's vibrant nightlife with exclusive VIP access"
  },
  {
    id: "6",
    name: "Custom Private Tour",
    image: "https://images.unsplash.com/photo-1542759564-7ccbb6ac450a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    duration: "Flexible",
    type: "Bespoke Experience",
    maxGuests: 12,
    price: 350,
    highlights: ["Personalized Itinerary", "Private Guide", "Flexible Schedule", "Custom Stops", "Luxury Transportation"],
    description: "Create your perfect city tour with our bespoke private experience"
  }
];

function AnimatedCard({ children, index }: { children: React.ReactNode; index: number }) {
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            setIsVisible(true);
          }, index * 200); // Stagger animation
        }
      },
      { threshold: 0.1 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, [index]);

  return (
    <div
      ref={cardRef}
      className={`transform transition-all duration-700 ease-out ${
        isVisible 
          ? 'translate-y-0 opacity-100' 
          : 'translate-y-12 opacity-0'
      }`}
    >
      {children}
    </div>
  );
}

export default function CityTourBooking() {
  const [selectedTour, setSelectedTour] = useState<Tour | null>(null);
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [guests, setGuests] = useState(1);
  const [specialRequests, setSpecialRequests] = useState("");
  const [, setLocation] = useLocation();

  const handleNext = () => {
    if (selectedTour && selectedDate && selectedTime) {
      // Calculate total with fees
      const basePrice = selectedTour.price;
      const guideFee = 50;
      const serviceFee = 25;
      const totalPrice = basePrice + guideFee + serviceFee;
      
      // Store complete booking data in localStorage
      const bookingData = {
        service: "City Tour",
        tour: selectedTour,
        date: selectedDate,
        time: selectedTime,
        guests: guests,
        specialRequests: specialRequests,
        basePrice: basePrice,
        guideFee: guideFee,
        serviceFee: serviceFee,
        totalPrice: totalPrice
      };
      localStorage.setItem('bookingData', JSON.stringify(bookingData));
      setLocation("/city-tour-booking-form");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-to-r from-purple-900 via-blue-900 to-indigo-800 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1477587458883-47145ed94245?ixlib=rb-4.0.3')] bg-cover bg-center opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-purple-400 text-black text-sm font-medium mb-6">
              🏛️ Premium City Tours & Experiences
            </div>
            <h1 className="font-serif text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">
              Elite City Tours
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
              Discover the city's hidden gems and iconic landmarks with our luxury guided tours. Personalized experiences with professional guides and premium transportation.
            </p>
            <div className="flex justify-center items-center gap-8 mt-8 text-sm text-gray-300">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                Professional Guides
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></span>
                Luxury Vehicles
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></span>
                Custom Itineraries
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Tour Selection & Details */}
          <div className="lg:col-span-2 space-y-10">
            
            {/* Trip Details */}
            <Card className="shadow-2xl border-0 bg-white/80 backdrop-blur-sm">
              <CardContent className="p-10">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">1</span>
                  </div>
                  <h2 className="text-3xl font-bold text-slate-800">Tour Details</h2>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2">
                      <span className="text-purple-500">📅</span> Date
                    </label>
                    <input
                      type="date"
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-purple-500/20 focus:border-purple-500 transition-all duration-300 bg-gray-50 hover:bg-white text-slate-800"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2">
                      <span className="text-orange-500">⏰</span> Preferred Time
                    </label>
                    <select
                      value={selectedTime}
                      onChange={(e) => setSelectedTime(e.target.value)}
                      className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-purple-500/20 focus:border-purple-500 transition-all duration-300 bg-gray-50 hover:bg-white text-slate-800"
                    >
                      <option value="">Select time slot</option>
                      <option value="09:00">09:00 AM - Morning Tour</option>
                      <option value="13:00">01:00 PM - Afternoon Tour</option>
                      <option value="17:00">05:00 PM - Evening Tour</option>
                      <option value="19:00">07:00 PM - Sunset Tour</option>
                    </select>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2">
                      <span className="text-blue-500">👥</span> Number of Guests
                    </label>
                    <select
                      value={guests}
                      onChange={(e) => setGuests(Number(e.target.value))}
                      className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-purple-500/20 focus:border-purple-500 transition-all duration-300 bg-gray-50 hover:bg-white text-slate-800"
                    >
                      {[1,2,3,4,5,6,7,8,9,10,11,12].map(num => (
                        <option key={num} value={num}>{num} Guest{num > 1 ? 's' : ''}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2">
                      <span className="text-green-500">💬</span> Special Requests
                    </label>
                    <textarea
                      value={specialRequests}
                      onChange={(e) => setSpecialRequests(e.target.value)}
                      placeholder="Any special requirements or preferences..."
                      rows={3}
                      className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-purple-500/20 focus:border-purple-500 transition-all duration-300 bg-gray-50 hover:bg-white text-slate-800 placeholder-gray-500"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Tour Selection */}
            <Card className="shadow-2xl border-0 bg-white/80 backdrop-blur-sm">
              <CardContent className="p-10">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">2</span>
                  </div>
                  <h2 className="text-3xl font-bold text-slate-800">Select Your Premium Tour</h2>
                </div>
                
                <div className="grid grid-cols-1 gap-8">
                  {availableTours.map((tour, index) => (
                    <AnimatedCard key={tour.id} index={index}>
                      <div
                        onClick={() => setSelectedTour(tour)}
                        className={`group border-2 rounded-2xl p-8 cursor-pointer transition-all duration-500 hover:shadow-2xl transform hover:scale-[1.02] ${
                          selectedTour?.id === tour.id
                            ? 'border-gradient-to-r from-purple-500 to-indigo-600 bg-gradient-to-r from-purple-50 to-indigo-50 shadow-xl'
                            : 'border-gray-200 hover:border-purple-300 bg-white hover:bg-gradient-to-r hover:from-gray-50 hover:to-purple-50'
                        }`}
                      >
                        <div className="flex flex-col md:flex-row items-start md:items-center gap-8">
                          <div className="relative overflow-hidden rounded-xl">
                            <img
                              src={tour.image}
                              alt={tour.name}
                              className="w-full md:w-56 h-40 object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                            {selectedTour?.id === tour.id && (
                              <div className="absolute top-2 right-2 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                                <span className="text-white text-sm">✓</span>
                              </div>
                            )}
                          </div>
                          
                          <div className="flex-1">
                            <div className="flex items-start justify-between mb-4">
                              <div>
                                <h3 className="text-2xl font-bold text-slate-800 mb-1">{tour.name}</h3>
                                <p className="text-sm text-purple-600 font-semibold">{tour.type}</p>
                              </div>
                              <div className="text-right">
                                <div className="text-3xl font-bold text-green-600">${tour.price}</div>
                                <div className="text-sm text-gray-500">per person</div>
                              </div>
                            </div>
                            
                            <div className="flex items-center gap-6 text-sm text-slate-600 mb-6">
                              <span className="flex items-center gap-2 bg-purple-50 px-3 py-1 rounded-full">
                                <span className="text-purple-500">⏱️</span>
                                {tour.duration}
                              </span>
                              <span className="flex items-center gap-2 bg-blue-50 px-3 py-1 rounded-full">
                                <span className="text-blue-500">👥</span>
                                Up to {tour.maxGuests} guests
                              </span>
                            </div>
                            
                            <p className="text-slate-600 mb-4">{tour.description}</p>
                            
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                              {tour.highlights.map((highlight, index) => (
                                <span
                                  key={index}
                                  className="flex items-center gap-1 px-3 py-2 bg-gradient-to-r from-slate-50 to-gray-100 text-slate-700 text-xs rounded-lg border border-gray-200 hover:border-purple-300 transition-colors"
                                >
                                  <span className="w-1.5 h-1.5 bg-purple-500 rounded-full"></span>
                                  {highlight}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </AnimatedCard>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Booking Summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <Card className="shadow-2xl border-0 bg-gradient-to-br from-white to-purple-50">
                <CardContent className="p-8">
                  <div className="flex items-center gap-3 mb-8">
                    <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold text-sm">📋</span>
                    </div>
                    <h2 className="text-2xl font-bold text-slate-800">Booking Summary</h2>
                  </div>
                  
                  <div className="space-y-4 mb-8">
                    <div className="bg-purple-50 p-4 rounded-xl border border-purple-100">
                      <div className="flex justify-between items-center">
                        <span className="text-slate-600 font-medium">🏛️ Service</span>
                        <span className="font-semibold text-purple-700">Elite City Tour</span>
                      </div>
                    </div>
                    
                    {selectedTour && (
                      <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                        <div className="space-y-3">
                          <div className="flex items-center gap-3 mb-3">
                            <img 
                              src={selectedTour.image} 
                              alt={selectedTour.name}
                              className="w-16 h-12 object-cover rounded-lg"
                            />
                            <div>
                              <div className="font-semibold text-slate-800">{selectedTour.name}</div>
                              <div className="text-xs text-purple-600">{selectedTour.type}</div>
                            </div>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-600">Tour Price ({guests} guest{guests > 1 ? 's' : ''})</span>
                            <span className="font-medium">${selectedTour.price * guests}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-600">Professional Guide</span>
                            <span className="font-medium">$50</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-600">Service Fee</span>
                            <span className="font-medium">$25</span>
                          </div>
                        </div>
                      </div>
                    )}
                    
                    {selectedDate && (
                      <div className="bg-indigo-50 p-4 rounded-xl border border-indigo-100">
                        <div className="flex justify-between mb-2">
                          <span className="text-slate-600 font-medium">📅 Date</span>
                          <span className="font-semibold text-indigo-700">
                            {new Date(selectedDate).toLocaleDateString('en-US', { 
                              weekday: 'short', 
                              month: 'short', 
                              day: 'numeric' 
                            })}
                          </span>
                        </div>
                        {selectedTime && (
                          <div className="flex justify-between">
                            <span className="text-slate-600 font-medium">⏰ Time</span>
                            <span className="font-semibold text-indigo-700">{selectedTime}</span>
                          </div>
                        )}
                      </div>
                    )}
                    
                    {guests > 1 && (
                      <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
                        <div className="flex justify-between">
                          <span className="text-slate-600 font-medium">👥 Guests</span>
                          <span className="font-semibold text-blue-700">{guests} people</span>
                        </div>
                      </div>
                    )}
                  </div>
                  
                  {selectedTour && (
                    <div className="border-t-2 border-dashed border-gray-300 pt-6 mb-8">
                      <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-xl border border-green-200">
                        <div className="flex justify-between items-center">
                          <span className="text-lg font-bold text-slate-800">Total Amount</span>
                          <div className="text-right">
                            <div className="text-2xl font-bold text-green-600">${(selectedTour.price * guests) + 50 + 25}</div>
                            <div className="text-xs text-green-500">All inclusive</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  <Button
                    onClick={handleNext}
                    disabled={!selectedTour || !selectedDate || !selectedTime}
                    className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-bold py-4 text-lg rounded-xl disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                  >
                    <span className="flex items-center justify-center gap-2">
                      Continue to Customer Details
                      <span className="text-xl">→</span>
                    </span>
                  </Button>
                  
                  <div className="mt-6 space-y-3">
                    <div className="flex items-center justify-center gap-2 text-sm text-green-600">
                      <span className="text-green-500">✓</span>
                      <span>SSL Encrypted & Secure</span>
                    </div>
                    <div className="flex items-center justify-center gap-2 text-sm text-blue-600">
                      <span className="text-blue-500">🛡️</span>
                      <span>100% Money-Back Guarantee</span>
                    </div>
                    <div className="flex items-center justify-center gap-2 text-sm text-purple-600">
                      <span className="text-purple-500">★</span>
                      <span>4.9/5 Customer Rating</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
