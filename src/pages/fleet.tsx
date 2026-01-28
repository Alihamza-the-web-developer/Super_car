import { Link } from "wouter";
import Navbar from "@/components/navbar";
import FleetFooter from "@/components/fleet-footer";

interface FleetVehicle {
  id: string;
  name: string;
  passengers: string;
  image: string;
  interiorImage?: string;
  features: string[];
  description: string;
  category: "sedan" | "suv" | "limousine" | "van" | "bus";
}

// Fleet vehicles in the exact order as Nationwide Car website
export const fleetData: FleetVehicle[] = [
  {
    id: "lincoln-continental-sedan",
    name: "Lincoln Continental Sedan",
    passengers: "Up to 3 Passengers",
    image: "/icons/continental-sedan.jpg",
    interiorImage: "/icons/IMG_0368_300.jpg",
    features: [
      "Fresh water will be provided",
      "Candies will be provided",
      "Fresh News Paper will be provided",
      "A fully comfortable environment"
    ],
    description: "",
    category: "sedan"
  },
  {
    id: "lincoln-mkt-sedan",
    name: "Lincoln MKT SEDAN",
    passengers: "Up to 3 Passengers",
    image: "/icons/mkt-sedan.jpg",
    interiorImage: "/icons/mkt-sedan-int.jpg",
    features: [
      "Fresh water will be provided",
      "Candies will be provided",
      "Fresh News Paper will be provided",
      "A fully comfortable environment"
    ],
    description: "",
    category: "sedan"
  },
  {
    id: "mercedes-benz-s550",
    name: "Mercedes Benz S-550",
    passengers: "Up to 3 Passengers",
    image: "/icons/mercedz-sedan.jpg",
    interiorImage: "/icons/mercedz-sedan-int.jpg",
    features: [
      "Fresh water will be provided",
      "Candies will be provided",
      "Fresh News Paper will be provided",
      "A fully comfortable environment"
    ],
    description: "",
    category: "sedan"
  },
  {
    id: "escalade-suv",
    name: "Escalade SUV",
    passengers: "SUV can hold up to 7 passengers",
    image: "/icons/suv.jpg",
    interiorImage: "/icons/Escalade-2.jpg",
    features: [
      "Fresh water will be provided",
      "Candies will be provided",
      "Fresh News Paper will be provided",
      "A fully comfortable environment"
    ],
    description: "",
    category: "suv"
  },
  {
    id: "gmc-suv",
    name: "GMC SUV",
    passengers: "SUV can hold up to 7 passengers",
    image: "/icons/gmc-suv.jpg",
    interiorImage: "/icons/gmc-suv-int.jpg",
    features: [
      "Fresh water will be provided",
      "Candies will be provided",
      "Fresh News Paper will be provided",
      "A fully comfortable environment"
    ],
    description: "",
    category: "suv"
  },
  {
    id: "8-passenger-lincoln-stretch-limo",
    name: "8 Passenger Lincoln Stretch Limo",
    passengers: "Up to 8 Passengers",
    image: "/icons/3z6LGKP-300x169.jpg",
    interiorImage: "/icons/Div6iY6-300x169.jpg",
    features: [
      "Reserve Your 8 Passenger Lincoln Stretch Limo"
    ],
    description: "",
    category: "limousine"
  },
  {
    id: "white-mkt-limo",
    name: "White MKT Limo",
    passengers: "6 to 8 Passengers",
    image: "/icons/mkt-white-limo.jpg",
    interiorImage: "/icons/mkt-white-limo-int.jpg",
    features: [
      "Fresh water will be provided",
      "Cups with ice will be provided",
      "Flat Screen TVs, DVD Player",
      "Mp3 player and iPod hook up",
      "A fully comfortable environment"
    ],
    description: "",
    category: "limousine"
  },
  {
    id: "mkt-limo",
    name: "MKT Limo",
    passengers: "6 to 8 Passengers",
    image: "/icons/mkt-black-limo.jpg",
    interiorImage: "/icons/mkt-black-limo-int.jpg",
    features: [
      "Fresh water will be provided",
      "Cups with ice will be provided",
      "Flat Screen TVs, DVD Player",
      "Mp3 player and iPod hook up",
      "A fully comfortable environment"
    ],
    description: "",
    category: "limousine"
  },
  {
    id: "excursion-limo",
    name: "Excursion Limo",
    passengers: "Up to 10-14 Passengers",
    image: "/icons/excursion-limo.jpg",
    interiorImage: "/icons/14-Pax-Excursion-Ent-300x200.jpg",
    features: [
      "Fresh water will be provided",
      "Cups with ice will be provided",
      "Flat Screen TVs, DVD Player",
      "Mp3 player and iPod hook up",
      "A fully comfortable environment"
    ],
    description: "",
    category: "limousine"
  },
  {
    id: "hummer-limo",
    name: "Hummer Limo",
    passengers: "Up to 22 Passengers",
    image: "/icons/hummer.jpg",
    interiorImage: "/icons/Jet-Door-Hummer-Int-300x200.jpg",
    features: [
      "Flat Screen TVs, DVD Player",
      "Mp3 player and iPod hook",
      "Microphone System will be provided",
      "A fully comfortable environment"
    ],
    description: "",
    category: "limousine"
  },
  {
    id: "13-passenger-van",
    name: "13 Passenger Van",
    passengers: "Up to 13 Passengers",
    image: "/icons/passenger-van.jpg",
    interiorImage: "/icons/mNTLy20-300x225.jpg",
    features: [],
    description: "",
    category: "van"
  },
  {
    id: "mercedes-sprinter",
    name: "Mercedes Sprinter",
    passengers: "11 to 14 Passengers",
    image: "/icons/sprinter-van.jpg",
    interiorImage: "/icons/sprinter-van-int.jpg",
    features: [
      "Fresh water will be provided",
      "Candies will be provided",
      "Fresh News Paper will be provided",
      "Sound System will be provided",
      "Fully comfortable environment"
    ],
    description: "",
    category: "van"
  },
  {
    id: "32-passenger-party-bus",
    name: "32 Passenger Party Bus",
    passengers: "Up to 32 Passengers",
    image: "/icons/party-bus-1.jpg",
    interiorImage: "/icons/32-34-Pax-Part-Bus-int.jpg",
    features: [
      "Flat Screen TVs, DVD Player",
      "Mp3 player and iPod hook",
      "Laser lights, Champagne caddy",
      "Strobe lights are inside",
      "Amazing sound system"
    ],
    description: "",
    category: "bus"
  },
  {
    id: "mega-40-party-bus",
    name: "Mega 40 Party Bus",
    passengers: "35-40 Passengers",
    image: "/icons/Mega-40-Party-Bus-1.jpg",
    interiorImage: "/icons/Mega-40-Party-Bus-int.jpg",
    features: [
      "Flat Screen TVs, DVD Player",
      "Mp3 player and iPod hook",
      "Laser lights, Champagne caddy",
      "Strobe lights are inside",
      "Amazing Sound System"
    ],
    description: "",
    category: "bus"
  },
  {
    id: "20-24-passenger-minibus",
    name: "20-24 Passenger Minibus",
    passengers: "20-24 Passengers",
    image: "/icons/party-bus-1.jpg",
    interiorImage: "/icons/ngxRerR-300x200.jpg",
    features: [],
    description: "",
    category: "bus"
  },
  {
    id: "28-passenger-minibus",
    name: "28 Passenger Minibus",
    passengers: "28 Passengers",
    image: "/icons/28-Pax-Minibus.jpg",
    interiorImage: "/icons/28-Pax-Minibus-int.jpg",
    features: [],
    description: "",
    category: "bus"
  },
  {
    id: "executive-minibus",
    name: "Executive Minibus",
    passengers: "Up to 30-38 Passengers",
    image: "/icons/executive-minibus.jpg",
    interiorImage: "/icons/Executive-Minibus-Int.jpg",
    features: [
      "Flat Screen TVs, DVD Player",
      "Mp3 player and iPod hook",
      "Microphone System will be provided",
      "A fully comfortable environment"
    ],
    description: "",
    category: "bus"
  },
  {
    id: "motor-coach",
    name: "Motor Coach",
    passengers: "Up to 55 Passengers",
    image: "/icons/Motor-coach.jpg",
    interiorImage: "/icons/Motor-coach-int.jpg",
    features: [
      "Flat Screen TVs, DVD Player",
      "Mp3 player and iPod hook",
      "Amazing Sound System",
      "Fully comfortable environment"
    ],
    description: "",
    category: "bus"
  }
];

export default function Fleet() {
  return (
    <div className="min-h-screen bg-white text-black">
      <Navbar />
      
      {/* Hero Section - Matching Nationwide Car */}
      <section className="pt-32 pb-12 px-6 lg:px-8 bg-blue-900 text-white">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Our Fleet
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto">
            We provide all ranges of vehicles from sedans to limo buses.
          </p>
        </div>
      </section>

      {/* Fleet Content - Exact Nationwide Car Layout */}
      <div className="flex max-w-7xl mx-auto px-6 lg:px-8 py-8">
        {/* Left Column - Fleet Vehicles (75% width) */}
        <div className="flex-1 pr-8">
          {fleetData.map((vehicle, index) => (
            <div key={vehicle.id} id={vehicle.id} className="mb-16 bg-white border border-gray-200 rounded-lg overflow-hidden shadow-lg scroll-mt-32">
              {/* Vehicle Title */}
              <div className="p-6 bg-gray-50 border-b">
                <h2 className="text-3xl font-bold text-black">{vehicle.name}</h2>
              </div>
              
              {/* Main Vehicle Image */}
              <div className="p-6">
                <img 
                  src={vehicle.image} 
                  alt={vehicle.name}
                  className="w-full h-80 object-cover mb-6 rounded-lg"
                  onError={(e) => {
                    e.currentTarget.src = "/icons/car.jpg";
                  }}
                />
                
                {/* Two Column Layout */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* Interior Image */}
                  {vehicle.interiorImage && (
                    <div className="border-r border-gray-200 pr-6">
                      <img 
                        src={vehicle.interiorImage} 
                        alt={`${vehicle.name} Interior`}
                        className="w-full h-64 object-cover rounded-lg"
                        onError={(e) => {
                          e.currentTarget.src = "/icons/car.jpg";
                        }}
                      />
                    </div>
                  )}
                  
                  {/* Vehicle Details */}
                  <div className={vehicle.interiorImage ? "pl-2" : "col-span-2"}>
                    {/* Price */}
                    <div className="mb-3">
                      <p className="text-xl font-bold text-yellow-500">• Price :$ {
                        index === 0 ? '130.00' :
                        index === 1 ? '130.00' :
                        index === 2 ? '360.00' :
                        index === 3 ? '305.00' :
                        index === 4 ? '305.00' :
                        index === 5 ? '435.00' :
                        index === 6 ? '480.00' :
                        index === 7 ? '480.00' :
                        index === 8 ? '525.00' :
                        index === 9 ? '650.00' :
                        index === 10 ? '315.00' :
                        index === 11 ? '365.00' :
                        index === 12 ? '1099.00' :
                        index === 13 ? '1299.00' :
                        index === 14 ? '404.00' :
                        index === 15 ? '470.00' :
                        index === 16 ? '999.00' :
                        index === 17 ? '735.00' : '150.00'
                      }</p>
                    </div>
                    
                    {/* Passenger Capacity */}
                    <div className="mb-6">
                      <p className="text-xl font-semibold text-black">{vehicle.passengers}</p>
                    </div>
                    
                    {/* Features */}
                    {vehicle.features.length > 0 && (
                      <ul className="space-y-3 mb-8">
                        {vehicle.features.map((feature, index) => (
                          <li key={index} className="text-base text-gray-700">
                            • {feature}
                          </li>
                        ))}
                      </ul>
                    )}
                    
                    {/* Book Now Button */}
                    <div className="mt-6">
                      <Link href="/booking-form">
                        <button className="bg-red-700 hover:bg-red-800 text-white px-8 py-3 rounded font-semibold text-lg transition-colors">
                          Book Now
                        </button>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Right Sidebar - Contact Info (25% width) class name contan  */}
        <div className="w-80 pl-8 space-y-6">
          {/* Contact Us Widget */}
          <div className="bg-gray-50 p-6 rounded-lg">
            <h4 className="text-xl font-bold text-blue-600 mb-4">Contact Us</h4>
            <div className="space-y-2 text-sm">
              <p>Nationwide Chauffeured Services</p>
              <p>
                <a href="mailto:server@nationwidecar.com" className="text-blue-600 hover:underline">
                  server@nationwidecar.com
                </a>
              </p>
              <p>
                Phone: <a href="tel:800-942-6281" className="text-blue-600 hover:underline">800-942-6281</a>
              </p>
            </div>
          </div>
          
          {/* CTA Widget */}
          <div className="bg-gray-50 p-6 rounded-lg">
            <p className="font-bold mb-4">We are available 24/7 and have the vehicle to suit your needs!</p>
            <a 
              href="tel:800-942-6281" 
              className="inline-block bg-red-700 hover:bg-red-800 text-white px-4 py-2 rounded mb-3 transition-colors"
            >
              (800) 942-6281
            </a>
          </div>
          
          {/* Reserve Button Widget */}
          <div className="bg-gray-50 p-6 rounded-lg">
            <Link href="/booking-form">
              <button className="bg-red-700 hover:bg-red-800 text-white px-4 py-2 rounded font-semibold text-sm transition-colors">
                Reserve Your Chauffeur
              </button>
            </Link>
          </div>
          
          {/* Services Widget */}
          <div className="bg-gray-50 p-6 rounded-lg">
            <h4 className="text-xl font-bold text-blue-600 mb-4">BOOK US FOR YOUR NEXT IMPORTANT OCCASION</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#white-mkt-limo" className="text-blue-600 hover:underline cursor-pointer">Limousine Service</a></li>
              <li><Link href="/airport-transfer-booking" className="text-blue-600 hover:underline">Airport Transfers</Link></li>
              <li><a href="#lincoln-continental-sedan" className="text-blue-600 hover:underline cursor-pointer">Corporate Transportation</a></li>
              <li><a href="#8-passenger-lincoln-stretch-limo" className="text-blue-600 hover:underline cursor-pointer">Special Occasions</a></li>
              <li><a href="#lincoln-continental-sedan" className="text-blue-600 hover:underline cursor-pointer">Private Aviation</a></li>
              <li><a href="#white-mkt-limo" className="text-blue-600 hover:underline cursor-pointer">Wedding Transportation</a></li>
              <li><a href="#mega-40-party-bus" className="text-blue-600 hover:underline cursor-pointer">Limo Bus Service</a></li>
              <li><Link href="/city-tour-booking" className="text-blue-600 hover:underline">Limousine Wine Tours</Link></li>
              <li><a href="#escalade-suv" className="text-blue-600 hover:underline cursor-pointer">SUV Limousine</a></li>
              <li><a href="#8-passenger-lincoln-stretch-limo" className="text-blue-600 hover:underline cursor-pointer">Stretch Limos</a></li>
              <li><a href="#hummer-limo" className="text-blue-600 hover:underline cursor-pointer">Hummer Limousines</a></li>
              <li><a href="#lincoln-continental-sedan" className="text-blue-600 hover:underline cursor-pointer">Cheap Limo Service</a></li>
              <li><a href="#32-passenger-party-bus" className="text-blue-600 hover:underline cursor-pointer">Cheap Party Busses</a></li>
              <li><a href="#lincoln-continental-sedan" className="text-blue-600 hover:underline cursor-pointer">Black Car Service</a></li>
              <li><a href="#8-passenger-lincoln-stretch-limo" className="text-blue-600 hover:underline cursor-pointer">Prom Limo Rental</a></li>
              <li><a href="#motor-coach" className="text-blue-600 hover:underline cursor-pointer">Bus Transportation</a></li>
              <li>And More!</li>
            </ul>
          </div>
        </div>
      </div>

      <FleetFooter />
    </div>
  );
}
