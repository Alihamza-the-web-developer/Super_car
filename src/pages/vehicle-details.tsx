import { useRoute } from "wouter";
import { Link } from "wouter";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { fleetData } from "./fleet";
import { useState, useEffect } from "react";

// Helper functions for detailed content
type VehicleCategory = "sedan" | "suv" | "limousine" | "van" | "bus";

interface VehicleType {
  category: VehicleCategory;
}

const getVehicleDescription = (vehicle: VehicleType) => {
  const descriptions: Record<VehicleCategory, string> = {
    sedan: `This premium sedan represents the pinnacle of luxury transportation, combining elegant design with 
            superior performance. Meticulously crafted with attention to every detail, this vehicle offers an 
            unparalleled travel experience. From executive meetings to special occasions, this sedan provides 
            the perfect blend of comfort, style, and sophistication. The spacious interior features premium 
            materials, advanced technology, and whisper-quiet operation for the ultimate in refined travel.`,
    suv: `Experience the perfect fusion of luxury and versatility with this premium SUV. Designed for those 
          who demand both comfort and capability, this vehicle offers commanding road presence while maintaining 
          the highest standards of luxury. With ample space for passengers and luggage, advanced safety features, 
          and superior performance, this SUV is ideal for group travel, family occasions, or executive transport 
          where space and luxury are equally important.`,
    limousine: `Step into a world of ultimate luxury with this magnificent limousine. Crafted for those who 
               appreciate the finer things in life, this vehicle transforms every journey into a memorable 
               experience. From weddings and proms to corporate events and special celebrations, this limousine 
               provides an atmosphere of elegance and grandeur. With its extended wheelbase, premium amenities, 
               and attention to every luxurious detail, this is transportation redefined.`,
    van: `This luxury passenger van combines practicality with premium comfort, perfect for group transportation 
          without compromising on luxury. Whether for corporate events, family gatherings, or group tours, 
          this van provides spacious seating, modern amenities, and smooth performance. Every passenger enjoys 
          first-class comfort with ample legroom, climate control, and entertainment features.`,
    bus: `Experience group luxury travel at its finest with this premium bus. Designed for larger groups who 
          refuse to compromise on comfort and style, this vehicle features party-ready amenities, premium sound 
          systems, and luxurious seating arrangements. Perfect for celebrations, corporate events, weddings, 
          or group tours, this bus ensures every passenger travels in ultimate comfort and style.`
  };
  return descriptions[vehicle.category] || descriptions.sedan;
};

const getPerfectForList = (vehicle: VehicleType) => {
  const lists: Record<VehicleCategory, string[]> = {
    sedan: [
      'Executive business meetings and corporate travel',
      'Airport transfers and city-to-city transportation',
      'Date nights and romantic occasions',
      'Professional appointments and conferences',
      'Special dinners and theater events',
      'Client entertainment and VIP transport'
    ],
    suv: [
      'Family occasions and group outings',
      'Airport transfers with extra luggage',
      'Corporate group transportation',
      'Wedding parties and special events',
      'Ski trips and weekend getaways',
      'Executive teams and business delegations'
    ],
    limousine: [
      'Weddings and anniversary celebrations',
      'Proms and graduation ceremonies',
      'Corporate galas and award ceremonies',
      'Birthday parties and milestone events',
      'Wine tours and luxury experiences',
      'Red carpet events and VIP occasions'
    ],
    van: [
      'Group tours and sightseeing trips',
      'Corporate team building events',
      'Family reunions and gatherings',
      'Airport group transfers',
      'Sports events and concerts',
      'Religious and community events'
    ],
    bus: [
      'Wedding parties and large celebrations',
      'Corporate events and conferences',
      'Bachelor/bachelorette parties',
      'Sporting events and tailgating',
      'Prom and graduation groups',
      'Concert and entertainment venues'
    ]
  };
  return lists[vehicle.category] || lists.sedan;
};

const getKeyHighlights = (vehicle: VehicleType) => {
  const highlights: Record<VehicleCategory, string[]> = {
    sedan: [
      'Premium leather seating with heating/cooling',
      'Advanced climate control system',
      'State-of-the-art sound system',
      'Privacy partition available',
      'Complimentary WiFi and charging ports',
      'Professional chauffeur service'
    ],
    suv: [
      'Spacious interior with captain\'s chairs',
      'All-wheel drive capability',
      'Premium entertainment system',
      'Extra luggage capacity',
      'Advanced safety features',
      'Professional navigation system'
    ],
    limousine: [
      'Extended luxury cabin with bar area',
      'Premium sound and lighting system',
      'Champagne service and glassware',
      'Privacy controls and partitions',
      'Red carpet service available',
      'Celebration packages available'
    ],
    van: [
      'Comfortable seating for all passengers',
      'Individual climate controls',
      'Entertainment screens available',
      'Ample storage compartments',
      'Easy boarding access',
      'Group communication system'
    ],
    bus: [
      'Party lighting and sound system',
      'Dance floor and entertainment area',
      'Full bar setup with refrigeration',
      'Multiple entertainment zones',
      'Professional DJ equipment compatible',
      'Celebration atmosphere guaranteed'
    ]
  };
  return highlights[vehicle.category] || highlights.sedan;
};

interface FeatureItem {
  icon: string;
  name: string;
}

const getStandardFeatures = (vehicle: VehicleType) => {
  const baseFeatures: FeatureItem[] = [
    { icon: '🛡️', name: 'Comprehensive Insurance' },
    { icon: '📱', name: 'Real-time GPS Tracking' },
    { icon: '🧽', name: 'Professional Detailing' },
    { icon: '🔒', name: 'Secure Storage Areas' },
    { icon: '🌡️', name: 'Climate Control' },
    { icon: '🔌', name: 'Device Charging Stations' },
    { icon: '📶', name: 'Complimentary WiFi' },
    { icon: '🎵', name: 'Premium Audio System' },
    { icon: '💺', name: 'Luxury Seating' }
  ];
  
  const categorySpecific: Record<VehicleCategory, FeatureItem[]> = {
    sedan: [
      { icon: '📰', name: 'Daily Newspapers' },
      { icon: '☕', name: 'Refreshment Service' },
      { icon: '🖥️', name: 'Privacy Partition' }
    ],
    suv: [
      { icon: '🧳', name: 'Extra Luggage Space' },
      { icon: '🚗', name: 'All-Weather Capability' },
      { icon: '👥', name: 'Group Communication' }
    ],
    limousine: [
      { icon: '🥂', name: 'Champagne Service' },
      { icon: '💡', name: 'Mood Lighting' },
      { icon: '🎬', name: 'Entertainment System' }
    ],
    van: [
      { icon: '🚪', name: 'Easy Access Doors' },
      { icon: '📺', name: 'Individual Screens' },
      { icon: '🔊', name: 'PA System' }
    ],
    bus: [
      { icon: '🎉', name: 'Party Atmosphere' },
      { icon: '🍸', name: 'Full Bar Setup' },
      { icon: '💃', name: 'Dance Floor' }
    ]
  };
  
  return [...baseFeatures, ...(categorySpecific[vehicle.category] || [])];
};

const getSafetyFeatures = () => [
  {
    title: 'Advanced Driver Safety Systems',
    description: 'Anti-lock braking, stability control, and collision avoidance technology'
  },
  {
    title: 'Professional Chauffeur Certification',
    description: 'All drivers are commercially licensed with clean driving records'
  },
  {
    title: 'Regular Safety Inspections',
    description: 'Vehicles undergo comprehensive safety checks and maintenance'
  },
  {
    title: 'Emergency Communication',
    description: '24/7 dispatch monitoring and emergency response protocols'
  },
  {
    title: 'Comprehensive Insurance',
    description: 'Full commercial liability and passenger coverage'
  },
  {
    title: 'GPS Tracking & Monitoring',
    description: 'Real-time vehicle tracking for safety and efficiency'
  }
];

interface ComfortFeature {
  title: string;
  description: string;
}

const getComfortFeatures = (vehicle: VehicleType) => {
  const baseComfort: ComfortFeature[] = [
    {
      title: 'Premium Leather Seating',
      description: 'Hand-selected leather with heating and cooling options'
    },
    {
      title: 'Individual Climate Zones',
      description: 'Personalized temperature control for optimal comfort'
    },
    {
      title: 'Noise Reduction Technology',
      description: 'Advanced soundproofing for a peaceful journey'
    },
    {
      title: 'Ambient Lighting',
      description: 'Customizable lighting to create the perfect atmosphere'
    }
  ];
  
  const categoryComfort: Partial<Record<VehicleCategory, ComfortFeature[]>> = {
    limousine: [
      {
        title: 'Extended Cabin Space',
        description: 'Spacious interior with room to move and socialize'
      },
      {
        title: 'Entertainment Systems',
        description: 'High-definition screens and premium audio experience'
      }
    ],
    bus: [
      {
        title: 'Party Lighting System',
        description: 'Dynamic lighting effects for celebrations'
      },
      {
        title: 'Premium Bar Setup',
        description: 'Fully stocked bar with glassware and ice'
      }
    ]
  };
  
  return [...baseComfort, ...(categoryComfort[vehicle.category] || [])];
};

export default function VehicleDetails() {
  const [, params] = useRoute("/vehicle-details/:id");
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading for smooth transition
    const timer = setTimeout(() => setIsLoading(false), 300);
    return () => clearTimeout(timer);
  }, []);

  if (!params?.id) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 to-black text-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Vehicle Not Found</h1>
          <Link href="/">
            <Button className="bg-yellow-500 hover:bg-yellow-400 text-black">
              Return to Home
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const vehicle = fleetData.find(v => v.id === params.id);

  if (!vehicle) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 to-black text-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Vehicle Not Found</h1>
          <p className="text-gray-400 mb-6">The vehicle you're looking for doesn't exist.</p>
          <Link href="/">
            <Button className="bg-yellow-500 hover:bg-yellow-400 text-black">
              Return to Home
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  // Get price based on vehicle index in fleetData
  const getVehiclePrice = (vehicleId: string) => {
    const index = fleetData.findIndex(v => v.id === vehicleId);
    return index === 0 ? '130.00' :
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
           index === 17 ? '735.00' : '150.00';
  };

  const price = getVehiclePrice(vehicle.id);

  // Create image gallery including main image and interior image
  const images = [vehicle.image, ...(vehicle.interiorImage ? [vehicle.interiorImage] : [])];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 to-black">
        <Navbar />
        <div className="pt-24 flex items-center justify-center min-h-screen">
          <div className="animate-pulse text-center">
            <div className="w-16 h-16 bg-yellow-500 rounded-full mx-auto mb-4 animate-bounce"></div>
            <p className="text-white text-xl">Loading vehicle details...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-black text-white">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-24 pb-12 px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20"></div>
        <div className="relative max-w-7xl mx-auto">
          <div className="flex items-center gap-2 text-sm text-gray-400 mb-6">
            <Link href="/" className="hover:text-yellow-400 transition-colors">Home</Link>
            <span>•</span>
            <Link href="/fleet" className="hover:text-yellow-400 transition-colors">Fleet</Link>
            <span>•</span>
            <span className="text-yellow-400">{vehicle.name}</span>
          </div>
          
          <div className="text-center mb-8">
            <h1 className="font-serif text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-white to-yellow-200 bg-clip-text text-transparent">
              {vehicle.name}
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Experience luxury redefined with our premium {vehicle.category} service
            </p>
            <div className="flex items-center justify-center gap-6 mt-6 text-sm">
              <span className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full">
                <span className="w-2 h-2 bg-green-400 rounded-full"></span>
                Available 24/7
              </span>
              <span className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full">
                <span className="w-2 h-2 bg-blue-400 rounded-full"></span>
                {vehicle.passengers}
              </span>
              <span className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full">
                <span className="w-2 h-2 bg-yellow-400 rounded-full"></span>
                ${price} per trip
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Left Column - Images */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Main Image Gallery */}
            <Card className="bg-white/5 border-white/10 overflow-hidden">
              <CardContent className="p-0">
                <div className="relative">
                  <img
                    src={images[selectedImageIndex]}
                    alt={`${vehicle.name} ${selectedImageIndex === 0 ? 'exterior' : 'interior'}`}
                    className="w-full h-96 md:h-[500px] object-cover"
                    onError={(e) => {
                      e.currentTarget.src = "/icons/car.jpg";
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 bg-black/50 backdrop-blur-sm px-3 py-1 rounded-lg">
                    <span className="text-sm font-medium">
                      {selectedImageIndex === 0 ? 'Exterior View' : 'Interior View'}
                    </span>
                  </div>
                </div>
                
                {/* Image Thumbnails */}
                {images.length > 1 && (
                  <div className="p-6">
                    <div className="flex gap-4">
                      {images.map((image, index) => (
                        <button
                          key={index}
                          onClick={() => setSelectedImageIndex(index)}
                          className={`relative overflow-hidden rounded-lg transition-all duration-300 ${
                            selectedImageIndex === index 
                              ? 'ring-2 ring-yellow-400 scale-105' 
                              : 'hover:scale-105 opacity-70 hover:opacity-100'
                          }`}
                        >
                          <img
                            src={image}
                            alt={`${vehicle.name} view ${index + 1}`}
                            className="w-20 h-16 object-cover"
                            onError={(e) => {
                              e.currentTarget.src = "/icons/car.jpg";
                            }}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Vehicle Specifications */}
            <Card className="bg-gradient-to-br from-white/5 to-white/10 border-white/10">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                  <div className="w-8 h-8 bg-yellow-500 rounded-lg flex items-center justify-center">
                    <span className="text-black text-sm font-bold">⚡</span>
                  </div>
                  Vehicle Specifications
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex justify-between items-center p-4 bg-white/5 rounded-xl">
                      <span className="text-gray-300">Category</span>
                      <span className="font-semibold text-yellow-400 capitalize">{vehicle.category}</span>
                    </div>
                    <div className="flex justify-between items-center p-4 bg-white/5 rounded-xl">
                      <span className="text-gray-300">Capacity</span>
                      <span className="font-semibold">{vehicle.passengers}</span>
                    </div>
                    <div className="flex justify-between items-center p-4 bg-white/5 rounded-xl">
                      <span className="text-gray-300">Base Price</span>
                      <span className="font-semibold text-green-400">${price}</span>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex justify-between items-center p-4 bg-white/5 rounded-xl">
                      <span className="text-gray-300">Service Type</span>
                      <span className="font-semibold">Premium Chauffeur</span>
                    </div>
                    <div className="flex justify-between items-center p-4 bg-white/5 rounded-xl">
                      <span className="text-gray-300">Availability</span>
                      <span className="font-semibold text-green-400">24/7</span>
                    </div>
                    <div className="flex justify-between items-center p-4 bg-white/5 rounded-xl">
                      <span className="text-gray-300">Booking</span>
                      <span className="font-semibold">Instant Confirmation</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Vehicle Description */}
            <Card className="bg-gradient-to-br from-indigo-900/20 to-blue-900/20 border-indigo-500/20">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                  <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center">
                    <span className="text-white text-sm">📋</span>
                  </div>
                  About This Vehicle
                </h2>
                
                <div className="prose prose-invert max-w-none">
                  <p className="text-gray-200 text-lg leading-relaxed mb-6">
                    {getVehicleDescription(vehicle)}
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                    <div className="bg-white/5 p-6 rounded-xl">
                      <h3 className="text-xl font-semibold text-yellow-400 mb-4">Perfect For</h3>
                      <ul className="space-y-2">
                        {getPerfectForList(vehicle).map((item: string, index: number) => (
                          <li key={index} className="flex items-start gap-2 text-gray-200">
                            <span className="text-green-400 text-sm mt-1">✓</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div className="bg-white/5 p-6 rounded-xl">
                      <h3 className="text-xl font-semibold text-yellow-400 mb-4">Key Highlights</h3>
                      <ul className="space-y-2">
                        {getKeyHighlights(vehicle).map((highlight: string, index: number) => (
                          <li key={index} className="flex items-start gap-2 text-gray-200">
                            <span className="text-blue-400 text-sm mt-1">★</span>
                            {highlight}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Features & Amenities */}
            <Card className="bg-gradient-to-br from-blue-900/20 to-purple-900/20 border-blue-500/20">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                  <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                    <span className="text-white text-sm">✨</span>
                  </div>
                  Premium Features & Amenities
                </h2>
                
                {/* Original Features */}
                {vehicle.features.length > 0 && (
                  <div className="mb-8">
                    <h3 className="text-xl font-semibold text-yellow-400 mb-4">Included Amenities</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {vehicle.features.map((feature: string, index: number) => (
                        <div key={index} className="flex items-center gap-3 p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-colors">
                          <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                          <span className="text-gray-200">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                
                {/* Additional Standard Features */}
                <div>
                  <h3 className="text-xl font-semibold text-yellow-400 mb-4">Standard Features</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {getStandardFeatures(vehicle).map((feature: FeatureItem, index: number) => (
                      <div key={index} className="flex items-center gap-3 p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-colors">
                        <span className="text-blue-400 text-sm">{feature.icon}</span>
                        <span className="text-gray-200 text-sm">{feature.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Safety & Comfort */}
            <Card className="bg-gradient-to-br from-green-900/20 to-emerald-900/20 border-green-500/20">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                  <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
                    <span className="text-white text-sm">🛡️</span>
                  </div>
                  Safety & Comfort Standards
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-xl font-semibold text-green-400 mb-4">Safety Features</h3>
                    <div className="space-y-3">
                      {getSafetyFeatures().map((feature: ComfortFeature, index: number) => (
                        <div key={index} className="flex items-start gap-3 p-3 bg-white/5 rounded-lg">
                          <span className="text-red-400 text-sm mt-1">🔒</span>
                          <div>
                            <div className="font-semibold text-gray-200">{feature.title}</div>
                            <div className="text-sm text-gray-400">{feature.description}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-xl font-semibold text-green-400 mb-4">Comfort Features</h3>
                    <div className="space-y-3">
                      {getComfortFeatures(vehicle).map((feature: ComfortFeature, index: number) => (
                        <div key={index} className="flex items-start gap-3 p-3 bg-white/5 rounded-lg">
                          <span className="text-blue-400 text-sm mt-1">💎</span>
                          <div>
                            <div className="font-semibold text-gray-200">{feature.title}</div>
                            <div className="text-sm text-gray-400">{feature.description}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Chauffeur Services */}
            <Card className="bg-gradient-to-br from-purple-900/20 to-pink-900/20 border-purple-500/20">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                  <div className="w-8 h-8 bg-purple-500 rounded-lg flex items-center justify-center">
                    <span className="text-white text-sm">👨‍💼</span>
                  </div>
                  Professional Chauffeur Service
                </h2>
                
                <div className="prose prose-invert max-w-none">
                  <p className="text-gray-200 text-lg leading-relaxed mb-6">
                    Experience the epitome of luxury transportation with our professional chauffeur service. 
                    Every journey is handled by our carefully selected, extensively trained, and impeccably 
                    dressed chauffeurs who embody the highest standards of service excellence.
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
                    <div className="text-center p-6 bg-white/5 rounded-xl">
                      <div className="w-16 h-16 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                        <span className="text-2xl">🎓</span>
                      </div>
                      <h3 className="text-lg font-semibold text-purple-400 mb-2">Expert Training</h3>
                      <p className="text-gray-300 text-sm">Extensive training in luxury service, defensive driving, and customer relations</p>
                    </div>
                    
                    <div className="text-center p-6 bg-white/5 rounded-xl">
                      <div className="w-16 h-16 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                        <span className="text-2xl">📋</span>
                      </div>
                      <h3 className="text-lg font-semibold text-purple-400 mb-2">Licensed & Insured</h3>
                      <p className="text-gray-300 text-sm">Fully licensed commercial drivers with comprehensive insurance coverage</p>
                    </div>
                    
                    <div className="text-center p-6 bg-white/5 rounded-xl">
                      <div className="w-16 h-16 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                        <span className="text-2xl">⭐</span>
                      </div>
                      <h3 className="text-lg font-semibold text-purple-400 mb-2">5-Star Service</h3>
                      <p className="text-gray-300 text-sm">Consistently rated 5 stars for professionalism, punctuality, and courtesy</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Booking Process */}
            <Card className="bg-gradient-to-br from-yellow-900/20 to-orange-900/20 border-yellow-500/20">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                  <div className="w-8 h-8 bg-yellow-500 rounded-lg flex items-center justify-center">
                    <span className="text-black text-sm font-bold">📝</span>
                  </div>
                  Simple Booking Process
                </h2>
                
                <div className="prose prose-invert max-w-none mb-8">
                  <p className="text-gray-200 text-lg leading-relaxed">
                    Booking your luxury transportation has never been easier. Our streamlined process ensures 
                    a seamless experience from reservation to arrival at your destination.
                  </p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-yellow-500 rounded-full flex items-center justify-center mx-auto mb-4 text-black font-bold text-xl">
                      1
                    </div>
                    <h3 className="text-lg font-semibold text-yellow-400 mb-2">Select Vehicle</h3>
                    <p className="text-gray-300 text-sm">Choose from our premium fleet based on your needs and preferences</p>
                  </div>
                  
                  <div className="text-center">
                    <div className="w-16 h-16 bg-yellow-500 rounded-full flex items-center justify-center mx-auto mb-4 text-black font-bold text-xl">
                      2
                    </div>
                    <h3 className="text-lg font-semibold text-yellow-400 mb-2">Book Online</h3>
                    <p className="text-gray-300 text-sm">Complete your reservation with our secure online booking system</p>
                  </div>
                  
                  <div className="text-center">
                    <div className="w-16 h-16 bg-yellow-500 rounded-full flex items-center justify-center mx-auto mb-4 text-black font-bold text-xl">
                      3
                    </div>
                    <h3 className="text-lg font-semibold text-yellow-400 mb-2">Confirmation</h3>
                    <p className="text-gray-300 text-sm">Receive instant confirmation and chauffeur details via email/SMS</p>
                  </div>
                  
                  <div className="text-center">
                    <div className="w-16 h-16 bg-yellow-500 rounded-full flex items-center justify-center mx-auto mb-4 text-black font-bold text-xl">
                      4
                    </div>
                    <h3 className="text-lg font-semibold text-yellow-400 mb-2">Enjoy Ride</h3>
                    <p className="text-gray-300 text-sm">Relax and enjoy your luxury transportation experience</p>
                  </div>
                </div>
                
                <div className="mt-8 p-6 bg-white/5 rounded-xl">
                  <h3 className="text-xl font-semibold text-yellow-400 mb-4">What's Included in Every Booking</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center gap-3">
                      <span className="text-green-400">✓</span>
                      <span className="text-gray-200">Professional chauffeur service</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-green-400">✓</span>
                      <span className="text-gray-200">Vehicle preparation and cleaning</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-green-400">✓</span>
                      <span className="text-gray-200">Real-time tracking and updates</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-green-400">✓</span>
                      <span className="text-gray-200">24/7 customer support</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-green-400">✓</span>
                      <span className="text-gray-200">Complimentary amenities</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-green-400">✓</span>
                      <span className="text-gray-200">Flexible cancellation policy</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Customer Testimonials */}
            <Card className="bg-gradient-to-br from-teal-900/20 to-cyan-900/20 border-teal-500/20">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                  <div className="w-8 h-8 bg-teal-500 rounded-lg flex items-center justify-center">
                    <span className="text-white text-sm">💬</span>
                  </div>
                  What Our Clients Say
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-white/5 p-6 rounded-xl">
                    <div className="flex items-center mb-4">
                      <div className="flex text-yellow-400">
                        {'★'.repeat(5)}
                      </div>
                    </div>
                    <p className="text-gray-200 italic mb-4">
                      "Absolutely exceptional service! The {vehicle.name.toLowerCase()} was immaculate 
                      and the chauffeur was professional and courteous. Made our special evening 
                      truly memorable."
                    </p>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-teal-500 rounded-full flex items-center justify-center text-white font-bold">
                        M
                      </div>
                      <div>
                        <div className="font-semibold text-gray-200">Michael R.</div>
                        <div className="text-xs text-gray-400">Corporate Executive</div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-white/5 p-6 rounded-xl">
                    <div className="flex items-center mb-4">
                      <div className="flex text-yellow-400">
                        {'★'.repeat(5)}
                      </div>
                    </div>
                    <p className="text-gray-200 italic mb-4">
                      "The luxury and comfort exceeded our expectations. Perfect for our 
                      {vehicle.category === 'limousine' ? ' wedding celebration' : ' business meeting'}. 
                      Will definitely book again!"
                    </p>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-teal-500 rounded-full flex items-center justify-center text-white font-bold">
                        S
                      </div>
                      <div>
                        <div className="font-semibold text-gray-200">Sarah L.</div>
                        <div className="text-xs text-gray-400">Event Planner</div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="mt-8 text-center p-6 bg-white/5 rounded-xl">
                  <div className="text-3xl font-bold text-teal-400 mb-2">4.9/5</div>
                  <p className="text-gray-300 mb-2">Average Customer Rating</p>
                  <p className="text-sm text-gray-400">Based on 1,247+ verified reviews</p>
                </div>
              </CardContent>
            </Card>

            {/* FAQ Section */}
            <Card className="bg-gradient-to-br from-rose-900/20 to-pink-900/20 border-rose-500/20">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                  <div className="w-8 h-8 bg-rose-500 rounded-lg flex items-center justify-center">
                    <span className="text-white text-sm">❓</span>
                  </div>
                  Frequently Asked Questions
                </h2>
                
                <div className="space-y-4">
                  <div className="bg-white/5 p-6 rounded-xl">
                    <h3 className="text-lg font-semibold text-rose-400 mb-3">What's included in the base price?</h3>
                    <p className="text-gray-200">
                      The base price includes professional chauffeur service, vehicle preparation, 
                      standard amenities, fuel, and basic wait time. Airport fees and extended 
                      wait times may incur additional charges.
                    </p>
                  </div>
                  
                  <div className="bg-white/5 p-6 rounded-xl">
                    <h3 className="text-lg font-semibold text-rose-400 mb-3">How far in advance should I book?</h3>
                    <p className="text-gray-200">
                      We recommend booking at least 24-48 hours in advance for guaranteed availability. 
                      However, we often accommodate same-day bookings based on fleet availability.
                    </p>
                  </div>
                  
                  <div className="bg-white/5 p-6 rounded-xl">
                    <h3 className="text-lg font-semibold text-rose-400 mb-3">Can I make changes to my reservation?</h3>
                    <p className="text-gray-200">
                      Yes, you can modify your reservation up to 4 hours before your scheduled pickup 
                      time. Changes are subject to availability and may affect pricing.
                    </p>
                  </div>
                  
                  <div className="bg-white/5 p-6 rounded-xl">
                    <h3 className="text-lg font-semibold text-rose-400 mb-3">Are your chauffeurs background checked?</h3>
                    <p className="text-gray-200">
                      Absolutely. All our chauffeurs undergo comprehensive background checks, 
                      drug screening, and extensive training. They are fully licensed and insured 
                      commercial drivers.
                    </p>
                  </div>
                  
                  <div className="bg-white/5 p-6 rounded-xl">
                    <h3 className="text-lg font-semibold text-rose-400 mb-3">What if I need to cancel my booking?</h3>
                    <p className="text-gray-200">
                      We offer a flexible cancellation policy. Cancellations made 24+ hours in advance 
                      receive a full refund. Cancellations within 24 hours may be subject to a cancellation fee.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Booking & Info */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              
              {/* Pricing Card */}
              <Card className="bg-gradient-to-br from-green-900/20 to-emerald-900/20 border-green-500/20">
                <CardContent className="p-8">
                  <div className="text-center mb-6">
                    <div className="text-4xl font-bold text-green-400 mb-2">${price}</div>
                    <p className="text-gray-300">Base price per trip</p>
                    <p className="text-sm text-gray-400 mt-2">Additional fees may apply</p>
                  </div>
                  
                  <div className="space-y-3 mb-6 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-300">Airport Fee</span>
                      <span>$25.00</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-300">Service Charge</span>
                      <span>$15.00</span>
                    </div>
                    <div className="flex justify-between border-t border-gray-600 pt-3 font-semibold">
                      <span>Total Estimate</span>
                      <span className="text-green-400">${(parseFloat(price) + 40).toFixed(2)}</span>
                    </div>
                  </div>
                  
                  <Link href="/booking-form">
                    <Button className="w-full bg-gradient-to-r from-yellow-500 to-yellow-400 hover:from-yellow-600 hover:to-yellow-500 text-black font-bold py-4 text-lg rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
                      Book Now
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              {/* Contact Card */}
              <Card className="bg-gradient-to-br from-purple-900/20 to-pink-900/20 border-purple-500/20">
                <CardContent className="p-8">
                  <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <span className="text-purple-400">📞</span>
                    Need Help?
                  </h3>
                  <p className="text-gray-300 mb-6 text-sm">
                    Our luxury transportation specialists are available 24/7 to assist with your booking and answer any questions.
                  </p>
                  
                  <div className="space-y-3">
                    <a
                      href="tel:800-942-6281"
                      className="flex items-center gap-3 p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-colors"
                    >
                      <span className="text-green-400">📱</span>
                      <div>
                        <div className="font-semibold">(800) 942-6281</div>
                        <div className="text-xs text-gray-400">Toll-free</div>
                      </div>
                    </a>
                    
                    <a
                      href="mailto:server@nationwidecar.com"
                      className="flex items-center gap-3 p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-colors"
                    >
                      <span className="text-blue-400">📧</span>
                      <div>
                        <div className="font-semibold text-sm">server@nationwidecar.com</div>
                        <div className="text-xs text-gray-400">Email support</div>
                      </div>
                    </a>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Info */}
              <Card className="bg-gradient-to-br from-gray-800/40 to-gray-900/40 border-gray-600/20">
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold mb-4">Why Choose This Vehicle?</h3>
                  <ul className="space-y-2 text-sm text-gray-300">
                    <li className="flex items-start gap-2">
                      <span className="text-yellow-400 text-xs mt-1">▪</span>
                      Professional chauffeur included
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-yellow-400 text-xs mt-1">▪</span>
                      Fully insured and licensed
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-yellow-400 text-xs mt-1">▪</span>
                      Real-time GPS tracking
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-yellow-400 text-xs mt-1">▪</span>
                      Complimentary wait time
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-yellow-400 text-xs mt-1">▪</span>
                      24/7 customer support
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        {/* Related Vehicles */}
        <div className="mt-16 pt-12 border-t border-gray-700">
          <h2 className="text-3xl font-bold text-center mb-12">
            Other Vehicles in Our Fleet
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {fleetData
              .filter(v => v.id !== vehicle.id && v.category === vehicle.category)
              .slice(0, 3)
              .map((relatedVehicle) => (
                <Card key={relatedVehicle.id} className="bg-white/5 border-white/10 hover:bg-white/10 transition-colors group">
                  <CardContent className="p-0">
                    <div className="relative overflow-hidden">
                      <img
                        src={relatedVehicle.image}
                        alt={relatedVehicle.name}
                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                        onError={(e) => {
                          e.currentTarget.src = "/icons/car.jpg";
                        }}
                      />
                    </div>
                    <div className="p-6">
                      <h3 className="font-semibold text-lg mb-2">{relatedVehicle.name}</h3>
                      <p className="text-gray-400 text-sm mb-4">{relatedVehicle.passengers}</p>
                      <Link href={`/vehicle-details/${relatedVehicle.id}`}>
                        <Button className="w-full bg-yellow-500 hover:bg-yellow-400 text-black font-semibold">
                          View Details
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}