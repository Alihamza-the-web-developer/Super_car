import { useState } from "react";
import { useLocation } from "wouter";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import StripeProvider from "../components/stripe-provider";
import StripePaymentForm from "../components/stripe-payment-form";

interface Car {
  id: string;
  name: string;
  image: string;
  type: string;
  passengers: string;
  price: number;
  features: string[];
}

// Updated complete fleet data from Fleet page (with correct images)
const fleetData = [
  {
    id: "lincoln-continental-sedan",
    name: "Lincoln Continental Sedan",
    passengers: "Up to 3 Passengers",
    image: "/icons/continental-sedan.jpg",
    features: [
      "Fresh water will be provided",
      "Candies will be provided",
      "Fresh News Paper will be provided",
      "A fully comfortable environment"
    ],
    category: "sedan",
    price: 130
  },
  {
    id: "lincoln-mkt-sedan",
    name: "Lincoln MKT SEDAN",
    passengers: "Up to 3 Passengers",
    image: "/icons/mkt-sedan.jpg",
    features: [
      "Fresh water will be provided",
      "Candies will be provided",
      "Fresh News Paper will be provided",
      "A fully comfortable environment"
    ],
    category: "sedan",
    price: 130
  },
  {
    id: "mercedes-benz-s550",
    name: "Mercedes Benz S-550",
    passengers: "Up to 3 Passengers",
    image: "/icons/mercedz-sedan.jpg",
    features: [
      "Fresh water will be provided",
      "Candies will be provided",
      "Fresh News Paper will be provided",
      "A fully comfortable environment"
    ],
    category: "sedan",
    price: 360
  },
  {
    id: "escalade-suv",
    name: "Escalade SUV",
    passengers: "SUV can hold up to 7 passengers",
    image: "/icons/suv.jpg",
    features: [
      "Fresh water will be provided",
      "Candies will be provided",
      "Fresh News Paper will be provided",
      "A fully comfortable environment"
    ],
    category: "suv",
    price: 305
  },
  {
    id: "gmc-suv",
    name: "GMC SUV",
    passengers: "SUV can hold up to 7 passengers",
    image: "/icons/gmc-suv.jpg",
    features: [
      "Fresh water will be provided",
      "Candies will be provided",
      "Fresh News Paper will be provided",
      "A fully comfortable environment"
    ],
    category: "suv",
    price: 305
  },
  {
    id: "8-passenger-lincoln-stretch-limo",
    name: "8 Passenger Lincoln Stretch Limo",
    passengers: "Up to 8 Passengers",
    image: "/icons/3z6LGKP-300x169.jpg",
    features: [
      "Reserve Your 8 Passenger Lincoln Stretch Limo"
    ],
    category: "limousine",
    price: 435
  },
  {
    id: "white-mkt-limo",
    name: "White MKT Limo",
    passengers: "6 to 8 Passengers",
    image: "/icons/mkt-white-limo.jpg",
    features: [
      "Fresh water will be provided",
      "Cups with ice will be provided",
      "Flat Screen TVs, DVD Player",
      "Mp3 player and iPod hook up",
      "A fully comfortable environment"
    ],
    category: "limousine",
    price: 480
  },
  {
    id: "mkt-limo",
    name: "MKT Limo",
    passengers: "6 to 8 Passengers",
    image: "/icons/mkt-black-limo.jpg",
    features: [
      "Fresh water will be provided",
      "Cups with ice will be provided",
      "Flat Screen TVs, DVD Player",
      "Mp3 player and iPod hook up",
      "A fully comfortable environment"
    ],
    category: "limousine",
    price: 480
  },
  {
    id: "excursion-limo",
    name: "Excursion Limo",
    passengers: "Up to 10-14 Passengers",
    image: "/icons/excursion-limo.jpg",
    features: [
      "Fresh water will be provided",
      "Cups with ice will be provided",
      "Flat Screen TVs, DVD Player",
      "Mp3 player and iPod hook up",
      "A fully comfortable environment"
    ],
    category: "limousine",
    price: 525
  },
  {
    id: "hummer-limo",
    name: "Hummer Limo",
    passengers: "Up to 22 Passengers",
    image: "/icons/hummer.jpg",
    features: [
      "Flat Screen TVs, DVD Player",
      "Mp3 player and iPod hook",
      "Microphone System will be provided",
      "A fully comfortable environment"
    ],
    category: "limousine",
    price: 650
  },
  {
    id: "13-passenger-van",
    name: "13 Passenger Van",
    passengers: "Up to 13 Passengers",
    image: "/icons/passenger-van.jpg",
    features: [],
    category: "van",
    price: 315
  },
  {
    id: "mercedes-sprinter",
    name: "Mercedes Sprinter",
    passengers: "11 to 14 Passengers",
    image: "/icons/sprinter-van.jpg",
    features: [
      "Fresh water will be provided",
      "Candies will be provided",
      "Fresh News Paper will be provided",
      "Sound System will be provided",
      "Fully comfortable environment"
    ],
    category: "van",
    price: 365
  },
  {
    id: "32-passenger-party-bus",
    name: "32 Passenger Party Bus",
    passengers: "Up to 32 Passengers",
    image: "/icons/party-bus-1.jpg",
    features: [
      "Flat Screen TVs, DVD Player",
      "Mp3 player and iPod hook",
      "Laser lights, Champagne caddy",
      "Strobe lights are inside",
      "Amazing sound system"
    ],
    category: "bus",
    price: 1099
  },
  {
    id: "mega-40-party-bus",
    name: "Mega 40 Party Bus",
    passengers: "35-40 Passengers",
    image: "/icons/Mega-40-Party-Bus-1.jpg",
    features: [
      "Flat Screen TVs, DVD Player",
      "Mp3 player and iPod hook",
      "Laser lights, Champagne caddy",
      "Strobe lights are inside",
      "Amazing Sound System"
    ],
    category: "bus",
    price: 1299
  },
  {
    id: "20-24-passenger-minibus",
    name: "20-24 Passenger Minibus",
    passengers: "20-24 Passengers",
    image: "/icons/party-bus-1.jpg",
    features: [],
    category: "bus",
    price: 404
  },
  {
    id: "28-passenger-minibus",
    name: "28 Passenger Minibus",
    passengers: "28 Passengers",
    image: "/icons/28-Pax-Minibus.jpg",
    features: [],
    category: "bus",
    price: 470
  },
  {
    id: "executive-minibus",
    name: "Executive Minibus",
    passengers: "Up to 30-38 Passengers",
    image: "/icons/executive-minibus.jpg",
    features: [
      "Flat Screen TVs, DVD Player",
      "Mp3 player and iPod hook",
      "Microphone System will be provided",
      "A fully comfortable environment"
    ],
    category: "bus",
    price: 999
  },
  {
    id: "motor-coach",
    name: "Motor Coach",
    passengers: "Up to 55 Passengers",
    image: "/icons/Motor-coach.jpg",
    features: [
      "Flat Screen TVs, DVD Player",
      "Mp3 player and iPod hook",
      "Amazing Sound System",
      "Fully comfortable environment"
    ],
    category: "bus",
    price: 735
  }
];

// Convert to the format expected by this component
const availableCars: Car[] = fleetData.map(vehicle => ({
  id: vehicle.id,
  name: vehicle.name,
  image: vehicle.image,
  type: vehicle.category.charAt(0).toUpperCase() + vehicle.category.slice(1),
  passengers: vehicle.passengers,
  price: vehicle.price,
  features: vehicle.features.length > 0 ? vehicle.features : ["Professional chauffeur service", "Premium comfort", "Clean and sanitized vehicle"]
}));

export default function AirportTransferBooking() {
  const [selectedCar, setSelectedCar] = useState<Car | null>(null);
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [pickupLocation, setPickupLocation] = useState("");
  const [destination, setDestination] = useState("");
  const [passengers, setPassengers] = useState(1);
  
  // USA major cities for dropdowns
  const usaCities = [
    "New York, NY",
    "Los Angeles, CA",
    "Chicago, IL",
    "Houston, TX",
    "Phoenix, AZ",
    "Philadelphia, PA",
    "San Antonio, TX",
    "San Diego, CA",
    "Dallas, TX",
    "San Jose, CA",
    "Austin, TX",
    "Jacksonville, FL",
    "Fort Worth, TX",
    "Columbus, OH",
    "Charlotte, NC",
    "San Francisco, CA",
    "Indianapolis, IN",
    "Seattle, WA",
    "Denver, CO",
    "Washington, DC",
    "Boston, MA",
    "El Paso, TX",
    "Nashville, TN",
    "Detroit, MI",
    "Oklahoma City, OK",
    "Portland, OR",
    "Las Vegas, NV",
    "Memphis, TN",
    "Louisville, KY",
    "Baltimore, MD",
    "Milwaukee, WI",
    "Albuquerque, NM",
    "Tucson, AZ",
    "Fresno, CA",
    "Sacramento, CA",
    "Kansas City, MO",
    "Miami, FL",
    "Atlanta, GA",
    "Orlando, FL",
    "New Orleans, LA"
  ];
  const [, setLocation] = useLocation();
  const [showPayment, setShowPayment] = useState(false);
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  // Calculate total with fees
  const calculateTotal = () => {
    if (!selectedCar) return 0;
    const basePrice = selectedCar.price;
    const airportFee = 25;
    const serviceCharge = 15;
    return basePrice + airportFee + serviceCharge;
  };

  const handleNext = () => {
    if (selectedCar && selectedDate && selectedTime && pickupLocation && destination) {
      // Show payment form instead of redirecting
      setShowPayment(true);
    }
  };

  const handlePaymentSuccess = (paymentId: string) => {
    if (selectedCar) {
      // Calculate total with fees
      const basePrice = selectedCar.price;
      const airportFee = 25;
      const serviceCharge = 15;
      const totalPrice = basePrice + airportFee + serviceCharge;
      
      // Store complete booking data in localStorage
      const bookingData = {
        service: "Airport Transfer",
        car: selectedCar,
        date: selectedDate,
        time: selectedTime,
        pickup: pickupLocation,
        destination: destination,
        passengers: passengers,
        basePrice: basePrice,
        airportFee: airportFee,
        serviceCharge: serviceCharge,
        totalPrice: totalPrice,
        customerName,
        customerEmail,
        customerPhone,
        paymentId
      };
      localStorage.setItem('bookingData', JSON.stringify(bookingData));
      setPaymentSuccess(true);
      
      // Redirect to confirmation page after a short delay
      setTimeout(() => {
        setLocation("/booking-form");
      }, 2000);
    }
  };

  const handlePaymentCancel = () => {
    setShowPayment(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-to-r from-slate-900 via-blue-900 to-slate-800 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1556075798-4825dfaaf498?ixlib=rb-4.0.3')] bg-cover bg-center opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-yellow-400 text-black text-sm font-medium mb-6">
              ✈️ Premium Airport Transfer Service
            </div>
            <h1 className="font-serif text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white to-yellow-200 bg-clip-text text-transparent">
              Elite Airport Transfer
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
              Experience unparalleled luxury with our premium fleet of vehicles. Professional chauffeurs, real-time tracking, and white-glove service.
            </p>
            <div className="flex justify-center items-center gap-8 mt-8 text-sm text-gray-300">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                24/7 Available
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></span>
                Real-time Tracking
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></span>
                Professional Chauffeurs
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Booking Details Form */}
          <div className="lg:col-span-2 space-y-10">
            
            {/* Trip Details */}
            <Card className="shadow-2xl border-0 bg-white/80 backdrop-blur-sm">
              <CardContent className="p-10">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">1</span>
                  </div>
                  <h2 className="text-3xl font-bold text-slate-800">Trip Details</h2>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-white mb-3 flex items-center gap-2">
                      <span className="text-blue-500">📍</span> Pickup City
                    </label>
                    <select
                      value={pickupLocation}
                      onChange={(e) => setPickupLocation(e.target.value)}
                      className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 bg-gray-50 hover:bg-white text-slate-800"
                    >
                      <option value="">Select pickup city</option>
                      {usaCities.map((city) => (
                        <option key={`pickup-${city}`} value={city}>
                          {city}
                        </option>
                      ))}
                    </select>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-white mb-3 flex items-center gap-2">
                      <span className="text-green-500">✈️</span> Destination City
                    </label>
                    <select
                      value={destination}
                      onChange={(e) => setDestination(e.target.value)}
                      className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 bg-gray-50 hover:bg-white text-slate-800"
                    >
                      <option value="">Select destination city</option>
                      {usaCities.map((city) => (
                        <option key={`dest-${city}`} value={city}>
                          {city}
                        </option>
                      ))}
                    </select>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-white mb-3 flex items-center gap-2">
                      <span className="text-purple-500">📅</span> Date
                    </label>
                    <input
                      type="date"
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 bg-gray-50 hover:bg-white text-slate-800"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-white mb-3 flex items-center gap-2">
                      <span className="text-orange-500">⏰</span> Time
                    </label>
                    <input
                      type="time"
                      value={selectedTime}
                      onChange={(e) => setSelectedTime(e.target.value)}
                      className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 bg-gray-50 hover:bg-white text-slate-800"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-white mb-3 flex items-center gap-2">
                      <span className="text-red-500">👥</span> Passengers
                    </label>
                    <select
                      value={passengers}
                      onChange={(e) => setPassengers(Number(e.target.value))}
                      className="w-full px-5 py-4 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 bg-gray-50 hover:bg-white text-slate-800"
                    >
                      {Array.from({length: 55}, (_, i) => i + 1).map(num => (
                        <option key={num} value={num}>{num} Passenger{num > 1 ? 's' : ''}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Car Selection */}
            <Card className="shadow-2xl border-0 bg-white/80 backdrop-blur-sm">
              <CardContent className="p-10">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">2</span>
                  </div>
                  <h2 className="text-3xl font-bold text-slate-800">Select Your Premium Vehicle</h2>
                </div>
                
                <div className="grid grid-cols-1 gap-8">
                  {availableCars.map((car) => (
                    <div
                      key={car.id}
                      onClick={() => setSelectedCar(car)}
                      className={`group border-2 rounded-2xl p-8 cursor-pointer transition-all duration-500 hover:shadow-2xl transform hover:scale-[1.02] ${
                        selectedCar?.id === car.id
                          ? 'border-gradient-to-r from-blue-500 to-purple-600 bg-gradient-to-r from-blue-50 to-purple-50 shadow-xl'
                          : 'border-gray-200 hover:border-blue-300 bg-white hover:bg-gradient-to-r hover:from-gray-50 hover:to-blue-50'
                      }`}
                    >
                      <div className="flex flex-col md:flex-row items-start md:items-center gap-8">
                        <div className="relative overflow-hidden rounded-xl">
                          <img
                            src={car.image}
                            alt={car.name}
                            className="w-full md:w-56 h-40 object-cover transition-transform duration-500 group-hover:scale-110"
                          />
                          {selectedCar?.id === car.id && (
                            <div className="absolute top-2 right-2 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                              <span className="text-white text-sm">✓</span>
                            </div>
                          )}
                        </div>
                        
                        <div className="flex-1">
                          <div className="flex items-start justify-between mb-4">
                            <div>
                              <h3 className="text-2xl font-bold text-slate-800 mb-1">{car.name}</h3>
                              <p className="text-sm text-blue-600 font-semibold">{car.type}</p>
                            </div>
                            <div className="text-right">
                              <div className="text-3xl font-bold text-green-600">${car.price}</div>
                              <div className="text-sm text-gray-500">per trip</div>
                            </div>
                          </div>
                          
                          <div className="flex items-center gap-6 text-sm text-slate-600 mb-6">
                            <span className="flex items-center gap-2 bg-blue-50 px-3 py-1 rounded-full">
                              <span className="text-blue-500">🚗</span>
                              {car.type}
                            </span>
                            <span className="flex items-center gap-2 bg-green-50 px-3 py-1 rounded-full">
                              <span className="text-green-500">👥</span>
                              {car.passengers}
                            </span>
                          </div>
                          
                          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                            {car.features.map((feature, index) => (
                              <span
                                key={index}
                                className="flex items-center gap-1 px-3 py-2 bg-gradient-to-r from-slate-50 to-gray-100 text-slate-700 text-xs rounded-lg border border-gray-200 hover:border-blue-300 transition-colors"
                              >
                                <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                                {feature}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Booking Summary */}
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
                  
                  <div className="space-y-4 mb-8">
                    <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
                      <div className="flex justify-between items-center">
                        <span className="text-slate-600 font-medium">✈️ Service</span>
                        <span className="font-semibold text-blue-700">Elite Airport Transfer</span>
                      </div>
                    </div>
                    
                    {selectedCar && (
                      <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                        <div className="space-y-3">
                          <div className="flex justify-between items-start">
                            <span className="text-slate-600 font-medium">🚗 Vehicle</span>
                            <div className="text-right">
                              <div className="font-semibold text-slate-800">{selectedCar.name}</div>
                              <div className="text-xs text-blue-600">{selectedCar.type}</div>
                            </div>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-600">Base Fare</span>
                            <span className="font-medium">${selectedCar.price}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-600">Airport Fee</span>
                            <span className="font-medium">$25</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-600">Service Charge</span>
                            <span className="font-medium">$15</span>
                          </div>
                          <div className="flex justify-between text-green-600">
                            <span className="font-medium">Taxes & Tolls</span>
                            <span className="font-medium">Included</span>
                          </div>
                        </div>
                      </div>
                    )}
                    
                    {(selectedDate || selectedTime) && (
                      <div className="bg-purple-50 p-4 rounded-xl border border-purple-100">
                        {selectedDate && (
                          <div className="flex justify-between mb-2">
                            <span className="text-slate-600 font-medium">📅 Date</span>
                            <span className="font-semibold text-purple-700">
                              {new Date(selectedDate).toLocaleDateString('en-US', { 
                                weekday: 'short', 
                                month: 'short', 
                                day: 'numeric' 
                              })}
                            </span>
                          </div>
                        )}
                        {selectedTime && (
                          <div className="flex justify-between">
                            <span className="text-slate-600 font-medium">⏰ Time</span>
                            <span className="font-semibold text-purple-700">{selectedTime}</span>
                          </div>
                        )}
                      </div>
                    )}
                    
                    {passengers > 1 && (
                      <div className="bg-orange-50 p-4 rounded-xl border border-orange-100">
                        <div className="flex justify-between">
                          <span className="text-slate-600 font-medium">👥 Passengers</span>
                          <span className="font-semibold text-orange-700">{passengers} guests</span>
                        </div>
                      </div>
                    )}
                  </div>
                  
                  {selectedCar && (
                    <div className="border-t-2 border-dashed border-gray-300 pt-6 mb-8">
                      <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-xl border border-green-200">
                        <div className="flex justify-between items-center">
                          <span className="text-lg font-bold text-slate-800">Total Amount</span>
                          <div className="text-right">
                            <div className="text-2xl font-bold text-green-600">${selectedCar.price + 25 + 15}</div>
                            <div className="text-xs text-green-500">All inclusive</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  <Button
                    onClick={handleNext}
                    disabled={!selectedCar || !selectedDate || !selectedTime || !pickupLocation || !destination}
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-4 text-lg rounded-xl disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                  >
                    <span className="flex items-center justify-center gap-2">
                      Continue to Payment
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
                  
                  {/* Payment Modal */}
                  {showPayment && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
                        {!paymentSuccess ? (
                          <div className="p-6">
                            <div className="flex justify-between items-center mb-6">
                              <h2 className="text-2xl font-bold">Complete Your Booking</h2>
                              <button 
                                onClick={handlePaymentCancel}
                                className="text-gray-500 hover:text-gray-700"
                              >
                                ✕
                              </button>
                            </div>
                            
                            {/* Customer Information Form */}
                            {selectedCar && (
                              <div className="mb-8">
                                <h3 className="text-xl font-semibold mb-4">Your Information</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                                  <div>
                                    <label className="block text-sm font-medium mb-2">Full Name</label>
                                    <input
                                      type="text"
                                      value={customerName}
                                      onChange={(e) => setCustomerName(e.target.value)}
                                      className="w-full p-3 border rounded-md"
                                      placeholder="Enter your full name"
                                      required
                                    />
                                  </div>
                                  <div>
                                    <label className="block text-sm font-medium mb-2">Email</label>
                                    <input
                                      type="text"
                                      value={customerEmail}
                                      onChange={(e) => setCustomerEmail(e.target.value)}
                                      className="w-full p-3 border rounded-md"
                                      placeholder="Enter your email"
                                      required
                                    />
                                  </div>
                                  <div>
                                    <label className="block text-sm font-medium mb-2">Phone</label>
                                    <input
                                      type="tel"
                                      value={customerPhone}
                                      onChange={(e) => setCustomerPhone(e.target.value)}
                                      className="w-full p-3 border rounded-md"
                                      placeholder="Enter your phone number"
                                      required
                                    />
                                  </div>
                                </div>
                                
                                {/* Payment Form */}
                                {customerName && customerEmail && customerPhone && (
                                  <StripeProvider>
                                    <StripePaymentForm
                                      amount={calculateTotal()}
                                      onSuccess={handlePaymentSuccess}
                                      onCancel={handlePaymentCancel}
                                      carDetails={{
                                        name: selectedCar.name,
                                        price: selectedCar.price
                                      }}
                                      customerDetails={{
                                        name: customerName,
                                        email: customerEmail,
                                        phone: customerPhone,
                                        pickupLocation: pickupLocation,
                                        dropoffLocation: destination
                                      }}
                                    />
                                  </StripeProvider>
                                )}
                              </div>
                            )}
                          </div>
                        ) : (
                          <div className="p-8 text-center">
                            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                              </svg>
                            </div>
                            <h2 className="text-2xl font-bold mb-2">Payment Successful!</h2>
                            <p className="text-gray-600 mb-4">Your booking has been confirmed. Redirecting to booking details...</p>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};
