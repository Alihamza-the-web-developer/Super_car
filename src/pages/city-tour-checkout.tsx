import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { CityTourBookingData } from "../types/booking";

export default function CityTourCheckout() {
  const [, setLocation] = useLocation();
  const [bookingData, setBookingData] = useState<CityTourBookingData>({});
  
  // Get booking data from localStorage
  useEffect(() => {
    const stored = localStorage.getItem('bookingData');
    if (stored) {
      setBookingData(JSON.parse(stored));
    }
  }, []);
  
  const [showPayment, setShowPayment] = useState(false);
  const [paymentData, setPaymentData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    country: "",
    address: "",
    city: ""
  });
  
  // Update payment data when booking data loads
  useEffect(() => {
    if (bookingData.customer) {
      setPaymentData(prev => ({
        ...prev,
        firstName: bookingData.customer?.firstName || "",
        lastName: bookingData.customer?.lastName || "",
        phone: bookingData.customer?.phone || ""
      }));
    }
  }, [bookingData]);

  const handlePaymentInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setPaymentData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleContinue = () => {
    if (!showPayment) {
      setShowPayment(true);
    } else {
      // Process payment
      alert("City Tour booking confirmed! You will receive a confirmation email with your tour guide details shortly.");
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
              🎉 Final Step - Complete Your City Tour Booking
            </div>
            <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">
              Secure Checkout
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Review your details and complete your luxury city tour booking
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Customer Details */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Account Section */}
            <Card className="shadow-2xl border-0 bg-white/90 backdrop-blur-sm">
              <CardContent className="p-8">
                <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
                  <div className="flex items-center gap-2 text-sm text-purple-800">
                    <span>Have an account?</span>
                    <button className="text-purple-700 hover:underline font-medium">
                      Log in
                    </button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Customer Details */}
            <Card className="shadow-2xl border-0 bg-white/90 backdrop-blur-sm">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-slate-800 mb-6">Customer details</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      value={bookingData.customer?.email || ""}
                      readOnly
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl bg-gray-50 text-slate-800"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      First name *
                    </label>
                    <input
                      type="text"
                      value={bookingData.customer?.firstName || ""}
                      readOnly
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl bg-gray-50 text-slate-800"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Last name *
                    </label>
                    <input
                      type="text"
                      value={bookingData.customer?.lastName || ""}
                      readOnly
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl bg-gray-50 text-slate-800"
                    />
                  </div>
                </div>

                <div className="mt-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone *
                  </label>
                  <input
                    type="tel"
                    value={bookingData.customer?.phone || ""}
                    readOnly
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl bg-gray-50 text-slate-800"
                  />
                </div>

                {!showPayment ? (
                  <Button
                    onClick={handleContinue}
                    className="w-full mt-8 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-bold py-4 text-lg rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    Continue to Payment
                  </Button>
                ) : null}
              </CardContent>
            </Card>

            {/* Payment Section - Shows after clicking Continue */}
            {showPayment && (
              <>
                <Card className="shadow-2xl border-0 bg-white/90 backdrop-blur-sm">
                  <CardContent className="p-8">
                    <h2 className="text-2xl font-bold text-slate-800 mb-6">Payment</h2>
                    
                    <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6 mb-8">
                      <p className="text-yellow-800 text-sm font-semibold">
                        <strong>We're not able to accept online payments at the moment.</strong>
                      </p>
                      <p className="text-yellow-700 text-sm mt-2">
                        Please contact us to complete your purchase. Our team will reach out to arrange payment and confirm your tour details. Thanks!
                      </p>
                    </div>

                    <h3 className="text-xl font-semibold text-slate-800 mb-6">Billing address</h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          First name *
                        </label>
                        <input
                          type="text"
                          name="firstName"
                          value={paymentData.firstName}
                          onChange={handlePaymentInputChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Last name *
                        </label>
                        <input
                          type="text"
                          name="lastName"
                          value={paymentData.lastName}
                          onChange={handlePaymentInputChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        />
                      </div>
                    </div>

                    <div className="mt-6">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Phone *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={paymentData.phone}
                        onChange={handlePaymentInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Country *
                        </label>
                        <select
                          name="country"
                          value={paymentData.country}
                          onChange={handlePaymentInputChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        >
                          <option value="">Select country</option>
                          <option value="US">United States</option>
                          <option value="CA">Canada</option>
                          <option value="UK">United Kingdom</option>
                          <option value="AU">Australia</option>
                          <option value="DE">Germany</option>
                          <option value="FR">France</option>
                          <option value="IT">Italy</option>
                          <option value="ES">Spain</option>
                        </select>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          City *
                        </label>
                        <input
                          type="text"
                          name="city"
                          value={paymentData.city}
                          onChange={handlePaymentInputChange}
                          placeholder="Enter your city"
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        />
                      </div>
                    </div>

                    <div className="mt-6">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Address *
                      </label>
                      <input
                        type="text"
                        name="address"
                        value={paymentData.address}
                        onChange={handlePaymentInputChange}
                        placeholder="Enter your full address"
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      />
                    </div>
                  </CardContent>
                </Card>
              </>
            )}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <Card className="shadow-2xl border-0 bg-gradient-to-br from-white to-purple-50">
                <CardContent className="p-8">
                  <div className="flex items-center gap-3 mb-8">
                    <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold text-sm">📋</span>
                    </div>
                    <h2 className="text-2xl font-bold text-slate-800">Order Summary</h2>
                  </div>
                  
                  <div className="space-y-4 mb-8">
                    <div className="bg-purple-50 p-4 rounded-xl border border-purple-100">
                      <div className="flex justify-between items-center">
                        <span className="text-slate-600 font-medium">🏛️ Service</span>
                        <span className="font-semibold text-purple-700">{bookingData.service || 'City Tour'}</span>
                      </div>
                    </div>
                    
                    {bookingData.tour && (
                      <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                        <div className="space-y-4">
                          <div className="flex items-center gap-3">
                            <img 
                              src={bookingData.tour.image} 
                              alt={bookingData.tour.name}
                              className="w-20 h-14 object-cover rounded-lg"
                            />
                            <div className="flex-1">
                              <div className="font-semibold text-slate-800">{bookingData.tour.name}</div>
                              <div className="text-sm text-purple-600">{bookingData.tour.type}</div>
                              <div className="text-xs text-gray-500">Duration: {bookingData.tour.duration}</div>
                            </div>
                          </div>
                          
                          <div className="space-y-2 pt-3 border-t border-gray-100">
                            <div className="flex justify-between text-sm">
                              <span className="text-slate-600">Tour Price ({bookingData.guests ?? 1} guest{(bookingData.guests ?? 1) > 1 ? 's' : ''})</span>
                              <span className="font-medium">${(bookingData.basePrice || bookingData.tour.price) * (bookingData.guests || 1)}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span className="text-slate-600">Professional Guide</span>
                              <span className="font-medium">${bookingData.guideFee || 50}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span className="text-slate-600">Service Fee</span>
                              <span className="font-medium">${bookingData.serviceFee || 25}</span>
                            </div>
                            <div className="flex justify-between text-sm text-green-600">
                              <span className="font-medium">Taxes & Permits</span>
                              <span className="font-medium">Included</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                    
                    {bookingData.date && (
                      <div className="bg-indigo-50 p-4 rounded-xl border border-indigo-100">
                        <div className="flex justify-between mb-2">
                          <span className="text-slate-600 font-medium">📅 Date & Time</span>
                        </div>
                        <div className="text-indigo-700 font-semibold">
                          {new Date(bookingData.date).toLocaleDateString('en-US', { 
                            weekday: 'long',
                            month: 'long', 
                            day: 'numeric',
                            year: 'numeric'
                          })}
                        </div>
                        <div className="text-indigo-600 text-sm">at {bookingData.time}</div>
                      </div>
                    )}
                    
                    <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
                      <div className="space-y-2">
                        <div className="text-slate-600 font-medium text-sm">🎯 Tour Information</div>
                        <div className="space-y-1">
                          <div className="text-xs text-slate-500">Guests:</div>
                          <div className="text-blue-700 font-medium text-sm">{bookingData.guests || 1} people</div>
                          {bookingData.specialRequests && (
                            <>
                              <div className="text-xs text-slate-500 mt-2">Special Requests:</div>
                              <div className="text-blue-700 font-medium text-sm">{bookingData.specialRequests}</div>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                    
                    {bookingData.customer && (
                      <div className="bg-green-50 p-4 rounded-xl border border-green-100">
                        <div className="text-slate-600 font-medium text-sm mb-2">👤 Customer</div>
                        <div className="text-green-700 font-medium">
                          {bookingData.customer.firstName} {bookingData.customer.lastName}
                        </div>
                        <div className="text-green-600 text-sm">{bookingData.customer.email}</div>
                        <div className="text-green-600 text-sm">{bookingData.customer.phone}</div>
                      </div>
                    )}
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
                  
                  <div className="text-center mb-6">
                    <div className="flex items-center justify-center gap-2 text-sm text-green-600 mb-2">
                      <span className="text-green-500">✓</span>
                      <span>SSL Encrypted & Secure</span>
                    </div>
                    <div className="flex items-center justify-center gap-2 text-sm text-blue-600">
                      <span className="text-blue-500">🛡️</span>
                      <span>Protected Transaction</span>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    {showPayment && (
                      <Button
                        onClick={handleContinue}
                        className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-bold py-4 text-lg rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                      >
                        <span className="flex items-center justify-center gap-2">
                          🎉 Complete City Tour Booking
                        </span>
                      </Button>
                    )}
                    
                    <Button
                      onClick={() => setLocation("/city-tour-booking-form")}
                      variant="outline"
                      className="w-full border-2 border-gray-300 text-gray-700 hover:bg-gray-50 py-3 rounded-xl transition-all duration-300"
                    >
                      ← Back to Customer Details
                    </Button>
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
