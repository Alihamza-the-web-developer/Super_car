import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { AirportTransferBookingData } from "../types/booking";

export default function BookingForm() {
  const [, setLocation] = useLocation();
  const [bookingData, setBookingData] = useState<AirportTransferBookingData>({});
  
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
      setLocation("/checkout");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
      <Navbar />
      
      {/* Header */}
      <section className="pt-20 pb-12 bg-gradient-to-r from-slate-900 via-blue-900 to-slate-800 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1556075798-4825dfaaf498?ixlib=rb-4.0.3')] bg-cover bg-center opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-green-400 text-black text-sm font-medium mb-6">
              ✓ Vehicle Selected - Step 2 of 3
            </div>
            <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-yellow-200 bg-clip-text text-transparent">
              Customer Details
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Please provide your information to finalize the booking
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Customer Details Form */}
          <div className="lg:col-span-2">
            <Card className="shadow-luxury">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-charcoal mb-6">Client Details</h2>
                
                <div className="bg-gray-100 p-4 rounded-lg mb-6">
                  <div className="flex items-center gap-2 text-sm text-gray-700">
                    <span>Have an account?</span>
                    <button className="text-blue-600 hover:underline font-medium">
                      Log in
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      First name *
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-luxury-gold focus:border-transparent"
                      placeholder="Enter your first name"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Last name *
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-luxury-gold focus:border-transparent"
                      placeholder="Enter your last name"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-luxury-gold focus:border-transparent"
                      placeholder="Enter your email"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-luxury-gold focus:border-transparent"
                      placeholder="Enter your phone number"
                    />
                  </div>
                </div>

                <div className="mt-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Add your message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-luxury-gold focus:border-transparent"
                    placeholder="Any special requests or additional information..."
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Booking Details */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <Card className="shadow-2xl border-0 bg-gradient-to-br from-white to-blue-50">
                <CardContent className="p-8">
                  <div className="flex items-center gap-3 mb-8">
                    <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold text-sm">📋</span>
                    </div>
                    <h2 className="text-2xl font-bold text-slate-800">Booking Summary</h2>
                  </div>
                  
                  <div className="space-y-4 mb-6">
                    <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
                      <div className="flex justify-between items-center">
                        <span className="text-slate-600 font-medium">✈️ Service</span>
                        <span className="font-semibold text-blue-700">Airport Transfer</span>
                      </div>
                    </div>
                    
                    {bookingData.car && (
                      <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                        <div className="space-y-3">
                          <div className="flex items-center gap-3 mb-3">
                            <img 
                              src={bookingData.car.image} 
                              alt={bookingData.car.name}
                              className="w-16 h-12 object-cover rounded-lg"
                            />
                            <div>
                              <div className="font-semibold text-slate-800">{bookingData.car.name}</div>
                              <div className="text-xs text-blue-600">{bookingData.car.type}</div>
                            </div>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-600">Base Fare</span>
                            <span className="font-medium">${bookingData.basePrice || bookingData.car.price}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-600">Airport Fee</span>
                            <span className="font-medium">${bookingData.airportFee || 25}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-600">Service Charge</span>
                            <span className="font-medium">${bookingData.serviceCharge || 15}</span>
                          </div>
                        </div>
                      </div>
                    )}
                    
                    {bookingData.date && (
                      <div className="bg-purple-50 p-4 rounded-xl border border-purple-100">
                        <div className="flex justify-between mb-2">
                          <span className="text-slate-600 font-medium">📅 Date</span>
                          <span className="font-semibold text-purple-700">
                            {new Date(bookingData.date).toLocaleDateString('en-US', { 
                              weekday: 'short', 
                              month: 'short', 
                              day: 'numeric' 
                            })}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-600 font-medium">⏰ Time</span>
                          <span className="font-semibold text-purple-700">{bookingData.time}</span>
                        </div>
                      </div>
                    )}
                    
                    <div className="bg-orange-50 p-4 rounded-xl border border-orange-100">
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-slate-600 font-medium">📍 Pickup</span>
                        </div>
                        <div className="text-sm text-orange-700 font-medium">{bookingData.pickup}</div>
                        <div className="flex justify-between mt-3">
                          <span className="text-slate-600 font-medium">🎯 Destination</span>
                        </div>
                        <div className="text-sm text-orange-700 font-medium">{bookingData.destination}</div>
                      </div>
                    </div>
                  </div>
                  
                  {bookingData.car && (
                    <div className="border-t-2 border-dashed border-gray-300 pt-6 mb-8">
                      <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-xl border border-green-200">
                        <div className="flex justify-between items-center">
                          <span className="text-lg font-bold text-slate-800">Total Amount</span>
                          <div className="text-right">
                            <div className="text-2xl font-bold text-green-600">${bookingData.totalPrice || (bookingData.basePrice || bookingData.car.price) + 40}</div>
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
                      className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-4 text-lg rounded-xl disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl transition-all duration-300"
                    >
                      <span className="flex items-center justify-center gap-2">
                        Continue to Checkout
                        <span className="text-xl">→</span>
                      </span>
                    </Button>
                    
                    <Button
                      onClick={() => setLocation("/airport-transfer-booking")}
                      variant="outline"
                      className="w-full border-2 border-gray-300 text-gray-700 hover:bg-gray-50 py-3 rounded-xl transition-all duration-300"
                    >
                      ← Back to Vehicle Selection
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
