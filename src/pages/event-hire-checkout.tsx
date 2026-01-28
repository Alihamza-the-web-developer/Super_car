import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { EventHireBookingData } from "../types/booking";

export default function EventHireCheckout() {
  const [, setLocation] = useLocation();
  const [bookingData, setBookingData] = useState<EventHireBookingData>({});
  const [showPayment, setShowPayment] = useState(false);
  const [paymentData, setPaymentData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    country: "",
    address: "",
    city: ""
  });

  // Get booking data from localStorage
  useEffect(() => {
    const stored = localStorage.getItem('bookingData');
    if (stored) {
      const data = JSON.parse(stored);
      setBookingData(data);
      if (data.customer) {
        setPaymentData(prev => ({
          ...prev,
          firstName: data.customer.firstName || "",
          lastName: data.customer.lastName || "",
          phone: data.customer.phone || "",
        }));
      }
    }
  }, []);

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
      alert("Event Hire booking confirmed! Our team will contact you shortly to finalize details and payment.");
    }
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
              ✅ Final Step - Complete Your Event Hire Booking
            </div>
            <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-pink-200 bg-clip-text text-transparent">
              Secure Checkout
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Review your details and finalize your luxury event transportation booking
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Customer Details */}
          <div className="lg:col-span-2 space-y-8">
            {/* Account section */}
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

            {/* Customer details (read-only) */}
            <Card className="shadow-2xl border-0 bg-white/90 backdrop-blur-sm">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-slate-800 mb-6">Customer details</h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
                    <input type="email" value={bookingData.customer?.email || ""} readOnly className="w-full px-4 py-3 border border-gray-300 rounded-xl bg-gray-50 text-slate-800" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">First name *</label>
                    <input type="text" value={bookingData.customer?.firstName || ""} readOnly className="w-full px-4 py-3 border border-gray-300 rounded-xl bg-gray-50 text-slate-800" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Last name *</label>
                    <input type="text" value={bookingData.customer?.lastName || ""} readOnly className="w-full px-4 py-3 border border-gray-300 rounded-xl bg-gray-50 text-slate-800" />
                  </div>
                </div>

                <div className="mt-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Phone *</label>
                  <input type="tel" value={bookingData.customer?.phone || ""} readOnly className="w-full px-4 py-3 border border-gray-300 rounded-xl bg-gray-50 text-slate-800" />
                </div>

                {!showPayment ? (
                  <Button onClick={handleContinue} className="w-full mt-8 bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 text-white font-bold py-4 text-lg rounded-xl shadow-lg hover:shadow-xl transition-all duration-300">
                    Continue to Payment
                  </Button>
                ) : null}
              </CardContent>
            </Card>

            {/* Payment Section */}
            {showPayment && (
              <Card className="shadow-2xl border-0 bg-white/90 backdrop-blur-sm">
                <CardContent className="p-8">
                  <h2 className="text-2xl font-bold text-slate-800 mb-6">Payment</h2>

                  <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6 mb-8">
                    <p className="text-yellow-800 text-sm font-semibold"><strong>We're not able to accept online payments at the moment.</strong></p>
                    <p className="text-yellow-700 text-sm mt-2">Please contact us to complete your purchase. Our team will reach out to arrange payment and confirm your event details. Thanks!</p>
                  </div>

                  <h3 className="text-xl font-semibold text-slate-800 mb-6">Billing address</h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">First name *</label>
                      <input type="text" name="firstName" value={paymentData.firstName} onChange={handlePaymentInputChange} className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Last name *</label>
                      <input type="text" name="lastName" value={paymentData.lastName} onChange={handlePaymentInputChange} className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent" />
                    </div>
                  </div>

                  <div className="mt-6">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Phone *</label>
                    <input type="tel" name="phone" value={paymentData.phone} onChange={handlePaymentInputChange} className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent" />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Country *</label>
                      <select name="country" value={paymentData.country} onChange={handlePaymentInputChange} className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent">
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
                      <label className="block text-sm font-medium text-gray-700 mb-2">City *</label>
                      <input type="text" name="city" value={paymentData.city} onChange={handlePaymentInputChange} placeholder="Enter your city" className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent" />
                    </div>
                  </div>

                  <div className="mt-6">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Address *</label>
                    <input type="text" name="address" value={paymentData.address} onChange={handlePaymentInputChange} placeholder="Enter your full address" className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent" />
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <Card className="shadow-2xl border-0 bg-gradient-to-br from-white to-pink-50">
                <CardContent className="p-8">
                  <div className="flex items-center gap-3 mb-8">
                    <div className="w-10 h-10 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold text-sm">📋</span>
                    </div>
                    <h2 className="text-2xl font-bold text-slate-800">Order Summary</h2>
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
                            <img src={bookingData.event.image} alt={bookingData.event.name} className="w-20 h-14 object-cover rounded-lg" />
                            <div className="flex-1">
                              <div className="font-semibold text-slate-800">{bookingData.event.name}</div>
                              <div className="text-sm text-pink-600">{bookingData.event.type}</div>
                            </div>
                          </div>
                          <div className="space-y-2 pt-3 border-t border-gray-100">
                            <div className="flex justify-between text-sm">
                              <span className="text-slate-600">Package Price</span>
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
                            <div className="flex justify-between text-sm text-green-600">
                              <span className="font-medium">Insurance</span>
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
                          {new Date(bookingData.date).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
                        </div>
                        <div className="text-indigo-600 text-sm">at {bookingData.time}</div>
                      </div>
                    )}

                    {bookingData.venue && (
                      <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
                        <div className="space-y-2">
                          <div className="text-slate-600 font-medium text-sm">📍 Venue</div>
                          <div className="text-blue-700 font-medium text-sm">{bookingData.venue}</div>
                        </div>
                      </div>
                    )}

                    {bookingData.customer && (
                      <div className="bg-green-50 p-4 rounded-xl border border-green-100">
                        <div className="text-slate-600 font-medium text-sm mb-2">👤 Customer</div>
                        <div className="text-green-700 font-medium">{bookingData.customer.firstName} {bookingData.customer.lastName}</div>
                        <div className="text-green-600 text-sm">{bookingData.customer.email}</div>
                        <div className="text-green-600 text-sm">{bookingData.customer.phone}</div>
                      </div>
                    )}
                  </div>

                  {bookingData.totalPrice && (
                    <div className="border-t-2 border-dashed border-gray-300 pt-6 mb-8">
                      <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-xl border border-green-200">
                        <div className="flex justify-between items-center">
                          <span className="text-lg font-bold text-slate-800">Total Amount</span>
                          <div className="text-right">
                            <div className="text-2xl font-bold text-green-600">${bookingData.totalPrice}</div>
                            <div className="text-xs text-green-500">All inclusive</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="space-y-4">
                    {showPayment && (
                      <Button onClick={handleContinue} className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-bold py-4 text-lg rounded-xl shadow-lg hover:shadow-xl transition-all duration-300">
                        <span className="flex items-center justify-center gap-2">🎉 Complete Event Hire Booking</span>
                      </Button>
                    )}
                    <Button onClick={() => setLocation("/event-hire-booking-form")} variant="outline" className="w-full border-2 border-gray-300 text-gray-700 hover:bg-gray-50 py-3 rounded-xl transition-all duration-300">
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

