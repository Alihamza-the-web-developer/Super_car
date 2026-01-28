import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { EventHireBookingData } from "../types/booking";
export default function EventHireBookingForm() {
  const [, setLocation] = useLocation();
  const [bookingData, setBookingData] = useState<EventHireBookingData>({});
  
  // Customer form data
  const [customerData, setCustomerData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: ""
  });

  // Get booking data from localStorage
  useEffect(() => {
    const stored = localStorage.getItem('bookingData');
    if (stored) {
      setBookingData(JSON.parse(stored));
    }
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setCustomerData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleContinue = () => {
    if (!customerData.firstName || !customerData.lastName || !customerData.email || !customerData.phone) {
      alert("Please fill in all required fields");
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(customerData.email)) {
      alert("Please enter a valid email address");
      return;
    }

    // Update booking data with customer info
    const updatedBookingData = {
      ...bookingData,
      customer: customerData
    };

    localStorage.setItem('bookingData', JSON.stringify(updatedBookingData));
    setLocation('/event-hire-checkout');
  };

  const handleBack = () => {
    setLocation('/event-hire-booking');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
      <Navbar />
      
      {/* Header */}
      <section className="pt-20 pb-12 bg-gradient-to-r from-purple-900 via-pink-900 to-red-800 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1514525253161-7a46d19cd819?ixlib=rb-4.0.3')] bg-cover bg-center opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-pink-400 text-black text-sm font-medium mb-6">
              📋 Step 2 - Customer Details
            </div>
            <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-pink-200 bg-clip-text text-transparent">
              Complete Your Details
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Please provide your information to finalize your luxury event transportation booking
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Customer Form */}
          <div className="lg:col-span-2">
            <Card className="shadow-2xl border-0 bg-white/90 backdrop-blur-sm">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-10 h-10 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-sm">👤</span>
                  </div>
                  <h2 className="text-2xl font-bold text-slate-800">Customer Information</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      First Name *
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      value={customerData.firstName}
                      onChange={handleInputChange}
                      placeholder="Enter your first name"
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Last Name *
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      value={customerData.lastName}
                      onChange={handleInputChange}
                      placeholder="Enter your last name"
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={customerData.email}
                      onChange={handleInputChange}
                      placeholder="your.email@example.com"
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={customerData.phone}
                      onChange={handleInputChange}
                      placeholder="+1 (555) 123-4567"
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                      required
                    />
                  </div>
                </div>

                <div className="mb-8">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Additional Message (Optional)
                  </label>
                  <textarea
                    name="message"
                    value={customerData.message}
                    onChange={handleInputChange}
                    placeholder="Any additional information about your event or special requirements..."
                    rows={5}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent resize-none"
                  />
                </div>

                <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6 mb-8">
                  <div className="flex items-start gap-3">
                    <span className="text-yellow-600 text-xl">ℹ️</span>
                    <div>
                      <h3 className="text-yellow-800 font-semibold mb-2">Important Information</h3>
                      <ul className="text-yellow-700 text-sm space-y-1">
                        <li>• A confirmation call will be made 24 hours before your event</li>
                        <li>• Our chauffeur will arrive 15 minutes before the scheduled time</li>
                        <li>• Please ensure someone is available at the pickup location</li>
                        <li>• Any changes to booking must be made at least 4 hours in advance</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Button
                    onClick={handleBack}
                    variant="outline"
                    className="flex-1 border-2 border-gray-300 text-gray-700 hover:bg-gray-50 py-3 rounded-xl transition-all duration-300"
                  >
                    ← Back to Event Selection
                  </Button>
                  
                  <Button
                    onClick={handleContinue}
                    className="flex-1 bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 text-white font-bold py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    Continue to Checkout →
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Booking Summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <Card className="shadow-2xl border-0 bg-gradient-to-br from-white to-pink-50">
                <CardContent className="p-8">
                  <div className="flex items-center gap-3 mb-8">
                    <div className="w-10 h-10 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold text-sm">🎉</span>
                    </div>
                    <h3 className="text-2xl font-bold text-slate-800">Booking Summary</h3>
                  </div>

                  <div className="space-y-4 mb-8">
                    <div className="bg-pink-50 p-4 rounded-xl border border-pink-100">
                      <div className="flex justify-between items-center">
                        <span className="text-slate-600 font-medium">🎊 Service</span>
                        <span className="font-semibold text-pink-700">{bookingData.service || 'Event Hire'}</span>
                      </div>
                    </div>

                    {bookingData.event && (
                      <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                        <div className="space-y-4">
                          <div className="flex items-center gap-3">
                            <img 
                              src={bookingData.event.image} 
                              alt={bookingData.event.name}
                              className="w-20 h-14 object-cover rounded-lg"
                            />
                            <div className="flex-1">
                              <div className="font-semibold text-slate-800">{bookingData.event.name}</div>
                              <div className="text-sm text-pink-600">{bookingData.event.type}</div>
                            </div>
                          </div>

                          <div className="space-y-2 pt-3 border-t border-gray-100">
                            <div className="flex justify-between text-sm">
                              <span className="text-slate-600">📅 Date & Time</span>
                              <div className="text-right">
                                <div className="font-medium">
                                  {bookingData.date ? new Date(bookingData.date).toLocaleDateString() : 'Not selected'}
                                </div>
                                <div className="text-xs text-gray-500">{bookingData.time || 'Not selected'}</div>
                              </div>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span className="text-slate-600">⏱️ Duration</span>
                              <span className="font-medium">{bookingData.duration || 4} hours</span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span className="text-slate-600">👥 Guests</span>
                              <span className="font-medium">{bookingData.guests || 1} people</span>
                            </div>
                            {bookingData.venue && (
                              <div className="flex justify-between text-sm">
                                <span className="text-slate-600">📍 Venue</span>
                                <span className="font-medium text-right text-xs">
                                  {bookingData.venue.slice(0, 20)}{bookingData.venue.length > 20 ? '...' : ''}
                                </span>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    )}

                    {bookingData.specialRequests && (
                      <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
                        <div className="text-slate-600 font-medium text-sm mb-2">💬 Special Requests</div>
                        <div className="text-blue-700 text-sm">
                          {bookingData.specialRequests.slice(0, 100)}{bookingData.specialRequests.length > 100 ? '...' : ''}
                        </div>
                      </div>
                    )}
                  </div>

                  {bookingData.totalPrice && (
                    <div className="border-t-2 border-dashed border-gray-300 pt-6 mb-8">
                      <div className="space-y-3 mb-4">
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-600">Base Package Price</span>
                          <span className="font-medium">${bookingData.basePrice}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-600">Service Fee</span>
                          <span className="font-medium">${bookingData.serviceFee}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-600">Luxury Tax</span>
                          <span className="font-medium">${bookingData.luxuryTax}</span>
                        </div>
                      </div>
                      
                      <div className="bg-gradient-to-r from-pink-50 to-purple-50 p-4 rounded-xl border border-pink-200">
                        <div className="flex justify-between items-center">
                          <span className="text-lg font-bold text-slate-800">Total Amount</span>
                          <div className="text-right">
                            <div className="text-2xl font-bold text-pink-600">
                              ${bookingData.totalPrice}
                            </div>
                            <div className="text-xs text-pink-500">All inclusive</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="text-center text-sm text-gray-500">
                    <div className="flex items-center justify-center gap-2 mb-2">
                      <span className="text-green-500">✓</span>
                      <span>24/7 Customer Support</span>
                    </div>
                    <div className="flex items-center justify-center gap-2">
                      <span className="text-blue-500">🔒</span>
                      <span>Secure Booking Process</span>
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
