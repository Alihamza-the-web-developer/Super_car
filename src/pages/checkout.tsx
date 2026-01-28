import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { AirportTransferBookingData } from "../types/booking";

export default function Checkout() {
  const [, setLocation] = useLocation();
  const [bookingData, setBookingData] = useState<AirportTransferBookingData>({});
  
  // Get booking data from localStorage

  // use effct cards type from local stroafge checkout( payment type  )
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
      alert("Booking confirmed! You will receive a confirmation email shortly.");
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
              🎉 Final Step - Complete Your Booking
            </div>
            <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-yellow-200 bg-clip-text text-transparent">
              Secure Checkout
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Review your details and complete your luxury airport transfer booking
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Customer Details */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Account Section */}
            <Card className="shadow-lg">
              <CardContent className="p-6">
                <div className="bg-gray-100 p-4 rounded-lg">
                  <div className="flex items-center gap-2 text-sm text-gray-700">
                    <span>Have an account?</span>
                    <button className="text-blue-600 hover:underline font-medium">
                      Log in
                    </button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Customer Details */}
            <Card className="shadow-lg">
              <CardContent className="p-6">
                <h2 className="text-xl font-bold text-charcoal mb-4">Customer details</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      value={bookingData.customer?.email || ""}
                      readOnly
                      className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50"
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
                      className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50"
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
                      className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50"
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone *
                  </label>
                  <input
                    type="tel"
                    value={bookingData.customer?.phone || ""}
                    readOnly
                    className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50"
                  />
                </div>

                {!showPayment ? (
                  <Button
                    onClick={handleContinue}
                    className="w-full mt-6 bg-primary-black hover:bg-gray-800 text-white py-3 rounded-md"
                  >
                    Continue
                  </Button>
                ) : null}
              </CardContent>
            </Card>

            {/* Payment Section - Shows after clicking Continue */}
            {showPayment && (
              <>
                <Card className="shadow-lg">
                  <CardContent className="p-6">
                    <h2 className="text-xl font-bold text-charcoal mb-4">Payment</h2>
                    
                    <div className="bg-yellow-50 border border-yellow-200 rounded-md p-4 mb-6">
                      <p className="text-yellow-800 text-sm">
                        <strong>We're not able to accept online payments at the moment.</strong>
                      </p>
                      <p className="text-yellow-700 text-sm mt-1">
                        Please contact us to complete your purchase. Thanks.
                      </p>
                    </div>

                    <h3 className="text-lg font-medium text-charcoal mb-4">Billing address</h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          First name *
                        </label>
                        <input
                          type="text"
                          name="firstName"
                          value={paymentData.firstName}
                          onChange={handlePaymentInputChange}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                    </div>

                    <div className="mt-4">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Phone *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={paymentData.phone}
                        onChange={handlePaymentInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>

                    <div className="mt-4">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Country/Region *
                      </label>
                      <select
                        name="country"
                        value={paymentData.country}
                        onChange={handlePaymentInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="">Select Country</option>
                        <option value="US">United States</option>
                        <option value="UK">United Kingdom</option>
                        <option value="CA">Canada</option>
                        <option value="AU">Australia</option>
                      </select>
                    </div>

                    <div className="mt-4">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Address *
                      </label>
                      <input
                        type="text"
                        name="address"
                        value={paymentData.address}
                        onChange={handlePaymentInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Street address"
                      />
                    </div>

                    <div className="mt-4">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        City *
                      </label>
                      <input
                        type="text"
                        name="city"
                        value={paymentData.city}
                        onChange={handlePaymentInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="City"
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
              <Card className="shadow-2xl border-0 bg-gradient-to-br from-white to-blue-50">
                <CardContent className="p-8">
                  <div className="flex items-center gap-3 mb-8">
                    <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold text-sm">📋</span>
                    </div>
                    <h2 className="text-2xl font-bold text-slate-800">Order Summary</h2>
                  </div>
                  
                  <div className="space-y-4 mb-8">
                    <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
                      <div className="flex justify-between items-center">
                        <span className="text-slate-600 font-medium">✈️ Service</span>
                        <span className="font-semibold text-blue-700">{bookingData.service || 'Airport Transfer'}</span>
                      </div>
                    </div>
                    
                    {bookingData.car && (
                      <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                        <div className="space-y-4">
                          <div className="flex items-center gap-3">
                            <img 
                              src={bookingData.car.image} 
                              alt={bookingData.car.name}
                              className="w-20 h-14 object-cover rounded-lg"
                            />
                            <div className="flex-1">
                              <div className="font-semibold text-slate-800">{bookingData.car.name}</div>
                              <div className="text-sm text-blue-600">{bookingData.car.type}</div>
                              <div className="text-xs text-gray-500">Up to {bookingData.car.passengers} passengers</div>
                            </div>
                          </div>
                          
                          <div className="space-y-2 pt-3 border-t border-gray-100">
                            <div className="flex justify-between text-sm">
                              <span className="text-slate-600">Base Fare</span>
                              <span className="font-medium">${bookingData.basePrice || bookingData.car.price}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span className="text-slate-600">Airport Fee</span>
                              <span className="font-medium">${bookingData.airportFee || 25}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span className="text-slate-600">Service Charge</span>
                              <span className="font-medium">${bookingData.serviceCharge || 15}</span>
                            </div>
                            <div className="flex justify-between text-sm text-green-600">
                              <span className="font-medium">Taxes & Tolls</span>
                              <span className="font-medium">Included</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                    
                    {bookingData.date && (
                      <div className="bg-purple-50 p-4 rounded-xl border border-purple-100">
                        <div className="flex justify-between mb-2">
                          <span className="text-slate-600 font-medium">📅 Date & Time</span>
                        </div>
                        <div className="text-purple-700 font-semibold">
                          {new Date(bookingData.date).toLocaleDateString('en-US', { 
                            weekday: 'long',
                            month: 'long', 
                            day: 'numeric',
                            year: 'numeric'
                          })}
                        </div>
                        <div className="text-purple-600 text-sm">at {bookingData.time}</div>
                      </div>
                    )}
                    
                    <div className="bg-orange-50 p-4 rounded-xl border border-orange-100">
                      <div className="space-y-2">
                        <div className="text-slate-600 font-medium text-sm">📍 Route Details</div>
                        <div className="space-y-1">
                          <div className="text-xs text-slate-500">From:</div>
                          <div className="text-orange-700 font-medium text-sm">{bookingData.pickup}</div>
                          <div className="text-xs text-slate-500 mt-2">To:</div>
                          <div className="text-orange-700 font-medium text-sm">{bookingData.destination}</div>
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
                  
                  {bookingData.car && (
                    <div className="border-t-2 border-dashed border-gray-300 pt-6 mb-8">
                      <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-xl border border-green-200">
                        <div className="flex justify-between items-center">
                          <span className="text-lg font-bold text-slate-800">Total Amount</span>
                          <div className="text-right">
                            <div className="text-2xl font-bold text-green-600">
                              ${bookingData.totalPrice || (bookingData.basePrice || bookingData.car.price) + 40}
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
                          🎉 Complete Booking
                        </span>
                      </Button>
                    )}
                    
                    <Button
                      onClick={() => setLocation("/booking-form")}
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
