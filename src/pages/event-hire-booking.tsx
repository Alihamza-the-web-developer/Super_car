import { useState } from "react";
import { useLocation } from "wouter";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { Event } from "../types/booking";

export default function EventHireBooking() {
  const [, setLocation] = useLocation();
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [eventDate, setEventDate] = useState("");
  const [eventTime, setEventTime] = useState("");
  const [duration, setDuration] = useState("4");
  const [guests, setGuests] = useState(1);
  const [venue, setVenue] = useState("");
  const [specialRequests, setSpecialRequests] = useState("");
  const [showSummary, setShowSummary] = useState(false);

  const eventPackages = [
    {
      id: "corporate",
      name: "Corporate Events",
      type: "Business Excellence",
      description: "Professional transportation for corporate meetings, conferences, and business events with premium vehicles and experienced chauffeurs.",
      image: "https://images.unsplash.com/photo-1511578314322-379afb476865?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2069&q=80",
      price: 299,
      duration: "4-12 hours",
      vehicles: ["Executive Sedans", "Luxury SUVs", "Mercedes Sprinter"],
      features: ["Professional chauffeur", "Wi-Fi & charging ports", "Refreshments", "Conference call setup", "Flexible scheduling"]
    },
    {
      id: "wedding",
      name: "Wedding Transportation",
      type: "Luxury Romance",
      description: "Make your special day unforgettable with our elegant wedding transportation service, featuring luxury vehicles decorated to perfection.",
      image: "https://images.unsplash.com/photo-1519741497674-611481863552?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      price: 599,
      duration: "Full day",
      vehicles: ["Rolls-Royce", "Bentley", "Mercedes S-Class", "Luxury Limousine"],
      features: ["Decorated vehicle", "Champagne service", "Red carpet", "Professional photography", "Bridal suite pickup"]
    },
    {
      id: "prom",
      name: "Prom & Graduation",
      type: "Youth Celebration",
      description: "Celebrate your milestone moments in style with our premium prom and graduation transportation packages.",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      price: 199,
      duration: "6-8 hours",
      vehicles: ["Luxury Limousine", "Party Bus", "Hummer Limo"],
      features: ["LED lighting", "Sound system", "Non-alcoholic bar", "Photo opportunities", "Safe transportation"]
    },
    {
      id: "party",
      name: "Private Parties",
      type: "Exclusive Entertainment",
      description: "Transform any occasion into a luxury experience with our private party transportation featuring entertainment systems.",
      image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      price: 349,
      duration: "4-8 hours",
      vehicles: ["Party Bus", "Luxury Van", "Stretch Limousine"],
      features: ["Premium sound system", "LED party lights", "Mini bar setup", "Entertainment center", "Party decorations"]
    },
    {
      id: "anniversary",
      name: "Anniversary Celebration",
      type: "Romantic Luxury",
      description: "Celebrate your love story with romantic transportation including champagne service and elegant decorations.",
      image: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      price: 449,
      duration: "3-6 hours",
      vehicles: ["Rolls-Royce", "Bentley Continental", "Mercedes S-Class"],
      features: ["Champagne & roses", "Romantic decorations", "Scenic route planning", "Dinner reservations", "Anniversary cake"]
    },
    {
      id: "birthday",
      name: "Birthday Celebration",
      type: "Special Occasions",
      description: "Make birthdays memorable with luxury transportation featuring personalized decorations and celebration amenities.",
      image: "https://images.unsplash.com/photo-1464207687429-7505649dae38?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      price: 279,
      duration: "4-6 hours",
      vehicles: ["Luxury SUV", "Limousine", "Party Van"],
      features: ["Birthday decorations", "Celebration music", "Photo session", "Surprise elements", "Custom route planning"]
    }
  ];

  const timeSlots = [
    "8:00 AM", "9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM",
    "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM", 
    "6:00 PM", "7:00 PM", "8:00 PM", "9:00 PM", "10:00 PM"
  ];

  // Calculate pricing
  const calculateTotalPrice = () => {
    if (!selectedEvent) return {
      basePrice: 0,
      serviceFee: 0,
      luxuryTax: 0,
      totalPrice: 0
    };
    
    const basePrice = selectedEvent.price;
    const durationMultiplier = duration === "4" ? 1 : duration === "6" ? 1.3 : duration === "8" ? 1.6 : 2.0;
    const guestMultiplier = guests <= 4 ? 1 : guests <= 8 ? 1.2 : 1.5;
    
    const calculatedPrice = Math.round(basePrice * durationMultiplier * guestMultiplier);
    const serviceFee = Math.round(calculatedPrice * 0.08);
    const luxuryTax = Math.round(calculatedPrice * 0.05);
    
    return {
      basePrice: calculatedPrice,
      serviceFee,
      luxuryTax,
      totalPrice: calculatedPrice + serviceFee + luxuryTax
    };
  };

  const handleEventSelect = (event: Event) => {
    setSelectedEvent(event);
    setShowSummary(true);
    // Auto-scroll to booking form
    setTimeout(() => {
      const bookingForm = document.getElementById('booking-form');
      if (bookingForm) {
        bookingForm.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 100);
  };

  const handleContinue = () => {
    if (!selectedEvent || !eventDate || !eventTime || !venue) {
      alert("Please fill in all required fields");
      return;
    }

    const pricing = calculateTotalPrice();
    
    const bookingData = {
      service: "Event Hire",
      event: selectedEvent,
      date: eventDate,
      time: eventTime,
      duration: duration,
      guests: guests,
      venue: venue,
      specialRequests: specialRequests,
      ...pricing
    };

    localStorage.setItem('bookingData', JSON.stringify(bookingData));
    setLocation('/event-hire-booking-form');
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
              🎉 Premium Event Transportation Services
            </div>
            <h1 className="font-serif text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-white to-pink-200 bg-clip-text text-transparent">
              Luxury Event Hire
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Make every celebration extraordinary with our premium event transportation. From weddings to corporate events, we provide luxury vehicles and professional service for your special occasions.
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        
        {/* Event Packages */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">Choose Your Event Package</h2>
            <p className="text-lg text-gray-600">Select from our premium event transportation packages designed for every occasion</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {eventPackages.map((event) => (
              <Card key={event.id} className={`cursor-pointer transition-all duration-300 border-2 hover:shadow-2xl ${
                selectedEvent?.id === event.id ? 'border-pink-500 ring-4 ring-pink-200 shadow-2xl' : 'border-gray-200 hover:border-pink-300'
              }`}>
                <CardContent className="p-0">
                  <div className="relative">
                    <img 
                      src={event.image} 
                      alt={event.name}
                      className="w-full h-48 object-cover rounded-t-lg"
                    />
                    <div className="absolute top-4 right-4 bg-pink-600 text-white px-3 py-1 rounded-full text-sm font-bold">
                      ${event.price}+
                    </div>
                    <div className="absolute bottom-4 left-4 bg-black/70 text-white px-3 py-1 rounded-full text-xs">
                      {event.duration}
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <div className="mb-3">
                      <h3 className="text-xl font-bold text-slate-800 mb-1">{event.name}</h3>
                      <p className="text-sm text-pink-600 font-semibold">{event.type}</p>
                    </div>
                    
                    <p className="text-gray-600 text-sm mb-4 leading-relaxed">{event.description}</p>
                    
                    <div className="space-y-3 mb-6">
                      <div>
                        <h4 className="text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">Available Vehicles</h4>
                        <div className="flex flex-wrap gap-1">
                          {event.vehicles.map((vehicle, idx) => (
                            <span key={idx} className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded-full">
                              {vehicle}
                            </span>
                          ))}
                        </div>
                      </div>
                      
                      <div>
                        <h4 className="text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">Features Included</h4>
                        <div className="space-y-1">
                          {event.features.slice(0, 3).map((feature, idx) => (
                            <div key={idx} className="flex items-center gap-2 text-xs text-gray-600">
                              <span className="text-green-500 text-xs">✓</span>
                              {feature}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                    
                    <Button
                      onClick={() => handleEventSelect(event)}
                      className={`w-full py-3 rounded-xl font-bold transition-all duration-300 ${
                        selectedEvent?.id === event.id
                          ? 'bg-pink-600 hover:bg-pink-700 text-white'
                          : 'bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white'
                      }`}
                    >
                      {selectedEvent?.id === event.id ? '✓ Selected' : 'Select This Package'}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Booking Form */}
        {showSummary && selectedEvent && (
          <div id="booking-form" className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Booking Details Form */}
            <div className="lg:col-span-2">
              <Card className="shadow-2xl border-0 bg-white/90 backdrop-blur-sm">
                <CardContent className="p-8">
                  <div className="flex items-center gap-3 mb-8">
                    <div className="w-10 h-10 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold text-sm">📅</span>
                    </div>
                    <h2 className="text-2xl font-bold text-slate-800">Event Booking Details</h2>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Event Date *
                      </label>
                      <input
                        type="date"
                        value={eventDate}
                        onChange={(e) => setEventDate(e.target.value)}
                        min={new Date().toISOString().split('T')[0]}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Event Time *
                      </label>
                      <select
                        value={eventTime}
                        onChange={(e) => setEventTime(e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                      >
                        <option value="">Select time</option>
                        {timeSlots.map(time => (
                          <option key={time} value={time}>{time}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Duration (hours)
                      </label>
                      <select
                        value={duration}
                        onChange={(e) => setDuration(e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                      >
                        <option value="4">4 hours</option>
                        <option value="6">6 hours</option>
                        <option value="8">8 hours</option>
                        <option value="12">12 hours (Full day)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Number of Guests
                      </label>
                      <select
                        value={guests}
                        onChange={(e) => setGuests(parseInt(e.target.value))}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                      >
                        {[...Array(20)].map((_, i) => (
                          <option key={i + 1} value={i + 1}>{i + 1} guest{i > 0 ? 's' : ''}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="mb-6">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Event Venue / Location *
                    </label>
                    <input
                      type="text"
                      value={venue}
                      onChange={(e) => setVenue(e.target.value)}
                      placeholder="Enter the event venue or pickup location"
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                    />
                  </div>

                  <div className="mb-8">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Special Requests (Optional)
                    </label>
                    <textarea
                      value={specialRequests}
                      onChange={(e) => setSpecialRequests(e.target.value)}
                      placeholder="Any special arrangements, decorations, or requests for your event..."
                      rows={4}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent resize-none"
                    />
                  </div>

                  <Button
                    onClick={handleContinue}
                    className="w-full bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 text-white font-bold py-4 text-lg rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    Continue to Customer Details →
                  </Button>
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
                          <span className="font-semibold text-pink-700">Event Hire</span>
                        </div>
                      </div>

                      <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                        <div className="space-y-4">
                          <div className="flex items-center gap-3">
                            <img 
                              src={selectedEvent.image} 
                              alt={selectedEvent.name}
                              className="w-20 h-14 object-cover rounded-lg"
                            />
                            <div className="flex-1">
                              <div className="font-semibold text-slate-800">{selectedEvent.name}</div>
                              <div className="text-sm text-pink-600">{selectedEvent.type}</div>
                            </div>
                          </div>

                          {eventDate && eventTime && (
                            <div className="space-y-2 pt-3 border-t border-gray-100">
                              <div className="flex justify-between text-sm">
                                <span className="text-slate-600">📅 Date & Time</span>
                                <div className="text-right">
                                  <div className="font-medium">{new Date(eventDate).toLocaleDateString()}</div>
                                  <div className="text-xs text-gray-500">{eventTime}</div>
                                </div>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-slate-600">⏱️ Duration</span>
                                <span className="font-medium">{duration} hours</span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span className="text-slate-600">👥 Guests</span>
                                <span className="font-medium">{guests} people</span>
                              </div>
                              {venue && (
                                <div className="flex justify-between text-sm">
                                  <span className="text-slate-600">📍 Venue</span>
                                  <span className="font-medium text-right text-xs">{venue.slice(0, 20)}{venue.length > 20 ? '...' : ''}</span>
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    {eventDate && eventTime && (
                      <>
                        <div className="border-t-2 border-dashed border-gray-300 pt-6 mb-8">
                          <div className="space-y-3">
                            <div className="flex justify-between text-sm">
                              <span className="text-slate-600">Base Package Price</span>
                              <span className="font-medium">${calculateTotalPrice().basePrice}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span className="text-slate-600">Service Fee</span>
                              <span className="font-medium">${calculateTotalPrice().serviceFee}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span className="text-slate-600">Luxury Tax</span>
                              <span className="font-medium">${calculateTotalPrice().luxuryTax}</span>
                            </div>
                          </div>
                          
                          <div className="bg-gradient-to-r from-pink-50 to-purple-50 p-4 rounded-xl border border-pink-200 mt-4">
                            <div className="flex justify-between items-center">
                              <span className="text-lg font-bold text-slate-800">Total Amount</span>
                              <div className="text-right">
                                <div className="text-2xl font-bold text-pink-600">
                                  ${calculateTotalPrice().totalPrice}
                                </div>
                                <div className="text-xs text-pink-500">All inclusive</div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </>
                    )}

                    <div className="text-center text-sm text-gray-500">
                      <div className="flex items-center justify-center gap-2 mb-2">
                        <span className="text-green-500">✓</span>
                        <span>Professional chauffeur included</span>
                      </div>
                      <div className="flex items-center justify-center gap-2">
                        <span className="text-blue-500">🛡️</span>
                        <span>Fully insured vehicles</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
