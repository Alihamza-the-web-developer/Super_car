import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { CityTourBookingData } from "../types/booking";
export default function CityTourBookingForm() {
  const [, setLocation] = useLocation();
  const [bookingData, setBookingData] = useState<CityTourBookingData>({});
  
  // Get booking data from localStorage
  useEffect(() => {
    const stored = localStorage.getItem('bookingData');
    if (stored) {
      setBookingData(JSON.parse(stored));
    }
  }, []);
  
  // Form state
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: ""
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleNext = () => {
    if (formData.firstName && formData.lastName && formData.email && formData.phone) {
      const checkoutData = {
        ...bookingData,
        customer: formData
      };
      localStorage.setItem('bookingData', JSON.stringify(checkoutData));
      setLocation("/city-tour-checkout");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
      <Navbar />
      
      {/* Header */}
      <section className="pt-20 pb-12 bg-gradient-to-r from-purple-900 via-blue-900 to-indigo-800 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1477587458883-47145ed94245?ixlib=rb-4.0.3')] bg-cover bg-center opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-green-400 text-black text-sm font-medium mb-6">
              ✓ Tour Selected - Step 2 of 3
            </div>
            <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">
              Customer Details
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Please provide your information to finalize your city tour booking
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Customer Details Form */}
          <div className="lg:col-span-2">
            <Card className="shadow-2xl border-0 bg-white/90 backdrop-blur-sm">
              <CardContent className="p-10">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">👤</span>
                  </div>
                  <h2 className="text-3xl font-bold text-slate-800">Client Details</h2>
                </div>
                
                <div className="bg-purple-50 p-4 rounded-lg mb-8 border border-purple-200">
                  <div className="flex items-center gap-2 text-sm text-purple-800">
                    <span>Have an account?</span>
                    <button className="text-purple-700 hover:underline font-medium">
                      Log in for faster booking
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2">
                      <span className="text-blue-500">👤</span> First name *
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      required
                      className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-purple-500/20 focus:border-purple-500 transition-all duration-300 bg-gray-50 hover:bg-white text-slate-800 placeholder-gray-500"
                      placeholder="Enter your first name"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2">
                      <span className="text-green-500">👤</span> Last name *
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      required
                      className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-purple-500/20 focus:border-purple-500 transition-all duration-300 bg-gray-50 hover:bg-white text-slate-800 placeholder-gray-500"
                      placeholder="Enter your last name"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2">
                      <span className="text-orange-500">📧</span> Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-purple-500/20 focus:border-purple-500 transition-all duration-300 bg-gray-50 hover:bg-white text-slate-800 placeholder-gray-500"
                      placeholder="Enter your email address"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2">
                      <span className="text-red-500">📱</span> Phone *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-purple-500/20 focus:border-purple-500 transition-all duration-300 bg-gray-50 hover:bg-white text-slate-800 placeholder-gray-500"
                      placeholder="Enter your phone number"
                    />
                  </div>
                </div>

                <div className="mt-8 space-y-2">
                  <label className="block text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2">
                    <span className="text-purple-500">💬</span> Additional Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={4}
                    className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-purple-500/20 focus:border-purple-500 transition-all duration-300 bg-gray-50 hover:bg-white text-slate-800 placeholder-gray-500"
                    placeholder="Any special requests, dietary restrictions, or additional information..."
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Booking Details */}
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
                  
                  <div className="space-y-4 mb-6">
                    <div className="bg-purple-50 p-4 rounded-xl border border-purple-100">
                      <div className="flex justify-between items-center">
                        <span className="text-slate-600 font-medium">🏛️ Service</span>
                        <span className="font-semibold text-purple-700">{bookingData.service || 'City Tour'}</span>
                      </div>
                    </div>
                    
                    {bookingData.tour && (
                      <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                        <div className="space-y-3">
                          <div className="flex items-center gap-3 mb-3">
                            <img 
                              src={bookingData.tour.image} 
                              alt={bookingData.tour.name}
                              className="w-16 h-12 object-cover rounded-lg"
                            />
                            <div>
                              <div className="font-semibold text-slate-800">{bookingData.tour.name}</div>
                              <div className="text-xs text-purple-600">{bookingData.tour.type}</div>
                            </div>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-600">Tour Price ({bookingData.guests ?? 1} guest{(bookingData.guests ?? 1) > 1 ? 's' : ''})</span>
                            <span className="font-medium">${(bookingData.basePrice || bookingData.tour.price) * (bookingData.guests || 1)}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-600">Professional Guide</span>
                            <span className="font-medium">${bookingData.guideFee || 50}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-600">Service Fee</span>
                            <span className="font-medium">${bookingData.serviceFee || 25}</span>
                          </div>
                        </div>
                      </div>
                    )}
                    
                    {bookingData.date && (
                      <div className="bg-indigo-50 p-4 rounded-xl border border-indigo-100">
                        <div className="flex justify-between mb-2">
                          <span className="text-slate-600 font-medium">📅 Date</span>
                          <span className="font-semibold text-indigo-700">
                            {new Date(bookingData.date).toLocaleDateString('en-US', { 
                              weekday: 'short', 
                              month: 'short', 
                              day: 'numeric' 
                            })}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-600 font-medium">⏰ Time</span>
                          <span className="font-semibold text-indigo-700">{bookingData.time}</span>
                        </div>
                      </div>
                    )}
                    
                    <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
                      <div className="space-y-2">
                        <div className="text-slate-600 font-medium text-sm">🎯 Tour Details</div>
                        <div className="space-y-1">
                          <div className="text-xs text-slate-500">Duration:</div>
                          <div className="text-blue-700 font-medium text-sm">{bookingData.tour?.duration || 'N/A'}</div>
                          <div className="text-xs text-slate-500 mt-2">Guests:</div>
                          <div className="text-blue-700 font-medium text-sm">{bookingData.guests || 1} people</div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {bookingData.tour && (
                    <div className="border-t-2 border-dashed border-gray-300 pt-6 mb-8">
                      <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-xl border border-green-200">
                        <div className="flex justify-between items-center">
                          <span className="text-lg font-bold text-slate-800">Total Amount</span>
                          <div className="text-right">
                            <div className="text-2xl font-bold text-green-600">
                              ${bookingData.totalPrice || ((bookingData.basePrice || bookingData.tour.price) * (bookingData.guests || 1)) + 50 + 25}
                            </div>
                            <div className="text-xs text-green-500">All inclusive</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  <div className="space-y-4">
                    <Button
                      onClick={handleNext}
                      disabled={!formData.firstName || !formData.lastName || !formData.email || !formData.phone}
                      className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-bold py-4 text-lg rounded-xl disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl transition-all duration-300"
                    >
                      <span className="flex items-center justify-center gap-2">
                        Continue to Checkout
                        <span className="text-xl">→</span>
                      </span>
                    </Button>
                    
                    <Button
                      onClick={() => setLocation("/city-tour-booking")}
                      variant="outline"
                      className="w-full border-2 border-gray-300 text-gray-700 hover:bg-gray-50 py-3 rounded-xl transition-all duration-300"
                    >
                      ← Back to Tour Selection
                    </Button>
                  </div>
                  
                  <div className="mt-6 space-y-2 text-center">
                    <div className="flex items-center justify-center gap-2 text-sm text-green-600">
                      <span className="text-green-500">✓</span>
                      <span>SSL Encrypted & Secure</span>
                    </div>
                    <div className="flex items-center justify-center gap-2 text-sm text-blue-600">
                      <span className="text-blue-500">🛡️</span>
                      <span>Your information is protected</span>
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
