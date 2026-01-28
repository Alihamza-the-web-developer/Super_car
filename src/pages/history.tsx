import { useState, useEffect, useRef } from "react";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import { Card } from "@/components/ui/card";

interface Milestone {
  year: string;
  title: string;
  description: string;
  icon: string;
  highlight?: boolean;
}

const milestones: Milestone[] = [
  {
    year: "2005",
    title: "A Passion for Luxury",
    description: "Our journey began with a simple belief that luxury transportation should be accessible to all who seek it. Starting with just two premium vehicles, we set out to redefine the car rental experience.",
    icon: "fas fa-flag",
    highlight: true
  },
  {
    year: "2008",
    title: "First Fleet Expansion",
    description: "We expanded our fleet to include 10 luxury vehicles, introducing exotic sports cars and high-end SUVs to meet growing demand from our distinguished clientele.",
    icon: "fas fa-car"
  },
  {
    year: "2010",
    title: "Expanding Our Fleet",
    description: "As our reputation grew, we expanded our fleet to include a wider range of high-end vehicles to meet the diverse needs of our clients. From Rolls-Royce to McLaren, we brought dreams to life.",
    icon: "fas fa-expand-arrows-alt"
  },
  {
    year: "2013",
    title: "Premium Chauffeur Services",
    description: "Introduced our signature white-glove chauffeur service, featuring professionally trained drivers and personalized travel experiences for corporate and special events.",
    icon: "fas fa-user-tie"
  },
  {
    year: "2015",
    title: "Digital Innovation",
    description: "Launched our state-of-the-art online booking platform, making luxury car rentals more accessible with real-time availability and seamless reservation management.",
    icon: "fas fa-laptop"
  },
  {
    year: "2018",
    title: "Corporate Partnerships",
    description: "Established exclusive partnerships with luxury hotels, event planners, and corporate clients, becoming the preferred transportation provider for premium experiences.",
    icon: "fas fa-handshake"
  },
  {
    year: "2020",
    title: "Award-Winning Service",
    description: "Recognized as a leader in the luxury transportation industry, we have been honored with numerous awards for our exceptional service and commitment to excellence.",
    icon: "fas fa-trophy",
    highlight: true
  },
  {
    year: "2022",
    title: "Sustainable Luxury",
    description: "Introduced our eco-luxury line featuring Tesla Model S Plaid and other electric luxury vehicles, combining environmental responsibility with uncompromised luxury.",
    icon: "fas fa-leaf"
  },
  {
    year: "2023",
    title: "Global Expansion",
    description: "Extended our services to major cities across Pakistan, bringing our signature luxury experience to Karachi, Lahore, and Islamabad.",
    icon: "fas fa-globe"
  },
  {
    year: "2025",
    title: "The Future of Luxury",
    description: "Today, we continue to innovate and elevate the luxury transportation experience, with a fleet of over 50 premium vehicles and a commitment to exceeding expectations and today we were giving our services and all the thing to globaly . ",
    icon: "fas fa-rocket",
    highlight: true
  }
];

function TimelineItem({ milestone, index, isVisible }: { milestone: Milestone; index: number; isVisible: boolean }) {
  const isLeft = index % 2 === 0;
  
  return (
    <div className={`flex items-center w-full my-8 ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
      {/* Content Card */}
      <div className={`w-full md:w-5/12 ${isLeft ? 'md:text-right' : 'md:text-left'}`}>
        <div
          className={`transform transition-all duration-1000 ${
            isVisible 
              ? 'opacity-100 translate-x-0' 
              : isLeft 
                ? 'opacity-0 -translate-x-20' 
                : 'opacity-0 translate-x-20'
          }`}
        >
          <Card className={`p-6 ${
            milestone.highlight 
              ? 'bg-gradient-to-br from-yellow-50 to-yellow-100 border-yellow-400 shadow-xl' 
              : 'bg-white shadow-lg hover:shadow-xl'
          } transition-all duration-300 transform hover:scale-105`}>
            <div className={`flex items-center gap-3 mb-3 ${isLeft ? 'md:justify-end' : 'md:justify-start'}`}>
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                milestone.highlight 
                  ? 'bg-yellow-400 text-black' 
                  : 'bg-gray-200 text-gray-700'
              }`}>
                <i className={`${milestone.icon} text-sm`}></i>
              </div>
              <h3 className="text-2xl font-bold text-yellow-600">{milestone.year}</h3>
            </div>
            <h4 className={`text-xl font-serif font-semibold mb-2 ${
              milestone.highlight ? 'text-black' : 'text-gray-800'
            }`}>
              {milestone.title}
            </h4>
            <p className="text-gray-600 leading-relaxed">
              {milestone.description}
            </p>
          </Card>
        </div>
      </div>
      
      {/* Timeline Center */}
      <div className="hidden md:flex w-2/12 justify-center">
        <div className="relative">
          {/* Timeline dot */}
          <div
            className={`w-8 h-8 rounded-full border-4 transform transition-all duration-500 ${
              isVisible 
                ? milestone.highlight 
                  ? 'bg-yellow-400 border-yellow-400 scale-125 shadow-lg shadow-yellow-400/50' 
                  : 'bg-white border-gray-400 scale-100'
                : 'bg-gray-200 border-gray-300 scale-75'
            }`}
          >
            {milestone.highlight && (
              <div className="absolute inset-0 rounded-full bg-yellow-400 animate-ping opacity-75"></div>
            )}
          </div>
        </div>
      </div>
      
      {/* Empty space for alternating layout */}
      <div className="hidden md:block w-5/12"></div>
      
      {/* Mobile timeline indicator */}
      <div className="flex md:hidden w-16 justify-center">
        <div className="relative">
          <div className={`w-6 h-6 rounded-full border-3 ${
            milestone.highlight 
              ? 'bg-yellow-400 border-yellow-400' 
              : 'bg-white border-gray-400'
          }`}></div>
        </div>
      </div>
    </div>
  );
}

export default function History() {
  const [visibleItems, setVisibleItems] = useState<boolean[]>(new Array(milestones.length).fill(false));
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observers = itemRefs.current.map((ref, index) => {
      if (!ref) return null;
      
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              setVisibleItems(prev => {
                const newVisible = [...prev];
                newVisible[index] = true;
                return newVisible;
              });
            }, index * 100); // Stagger animation
          }
        },
        { threshold: 0.1 }
      );
      
      observer.observe(ref);
      return observer;
    });

    return () => {
      observers.forEach(observer => observer?.disconnect());
    };
  }, []);
{/*div=span navbar + observer .history.tsx fleet.tsx stagger animation overflow disconnct 
  const == links == libs == observer.observe(ref) className let databases ==
  flex text-white  */}
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black"></div>
        <div className="absolute inset-0 bg-[url('/icons/car.jpg')] bg-cover bg-center opacity-20"></div>
        
        {/* Decorative elements */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-yellow-400 rounded-full filter blur-3xl opacity-10 animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-yellow-400 rounded-full filter blur-3xl opacity-10 animate-pulse"></div>
        
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <div className="inline-block mb-6">
            <span className="text-yellow-400 text-sm font-semibold uppercase tracking-wider">
              Est. 2005
            </span>
          </div>
          
          <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6">
            Our <span className="text-yellow-400">History</span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Founded in 2005 with a commitment to excellence, we have been providing 
            unparalleled luxury transportation services for nearly two decades. 
            Our journey is marked by a dedication to quality and a passion for 
            providing our clients with the ultimate in comfort and style with Luxury .
          </p>
          
          <div className="mt-12 flex justify-center items-center space-x-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-yellow-400">20+</div>
              <div className="text-sm text-gray-400 uppercase tracking-wider">Years of Excellence</div>
            </div>
            <div className="h-12 w-px bg-gray-600"></div>
            <div className="text-center">
              <div className="text-4xl font-bold text-yellow-400">50+</div>
              <div className="text-sm text-gray-400 uppercase tracking-wider">Luxury Vehicles</div>
            </div>
            <div className="h-12 w-px bg-gray-600"></div>
            <div className="text-center">
              <div className="text-4xl font-bold text-yellow-400">10K+</div>
              <div className="text-sm text-gray-400 uppercase tracking-wider">Happy Clients</div>
            </div>
          </div>
        </div>
        
        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <i className="fas fa-chevron-down text-yellow-400 text-2xl"></i>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 relative">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Journey Through <span className="text-yellow-600">Time</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Every milestone represents our commitment to excellence and innovation in luxury transportation.
            </p>
          </div>
          
          {/* Timeline Container */}
          <div className="relative">
            {/* Vertical Timeline Line - Desktop */}
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-yellow-200 via-yellow-400 to-yellow-200"></div>
            
            {/* Vertical Timeline Line - Mobile */}
            <div className="md:hidden absolute left-8 w-0.5 h-full bg-gradient-to-b from-yellow-200 via-yellow-400 to-yellow-200"></div>
            
            {/* Timeline Items */}
            {milestones.map((milestone, index) => (
              <div
                key={index}
                ref={el => itemRefs.current[index] = el}
              >
                <TimelineItem 
                  milestone={milestone} 
                  index={index} 
                  isVisible={visibleItems[index]}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-20 bg-gradient-to-r from-black to-gray-900">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-white mb-6">
                Looking Towards the <span className="text-yellow-400">Future</span>
              </h2>
              <p className="text-gray-300 leading-relaxed mb-6">
                As we continue to grow and evolve, our commitment remains unchanged: 
                to provide the finest luxury transportation experience possible. 
                We're constantly expanding our fleet, enhancing our services, and 
                exploring new ways to exceed your expectations.
              </p>
              <p className="text-gray-300 leading-relaxed mb-8">
                Our vision extends beyond just transportation – we're creating 
                unforgettable experiences, one journey at a time. With cutting-edge 
                technology, sustainable practices, and an unwavering focus on customer 
                satisfaction, we're driving towards a future where luxury knows no bounds.
              </p>
              <button className="cta-button">
                <i className="fas fa-car"></i>
                Experience Our Legacy
              </button>
            </div>
            
            <div className="relative">
              <div className="aspect-video rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1563720360172-67b8f3dce741?ixlib=rb-4.0.3"
                  alt="Luxury Fleet"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-6 left-6">
                  <p className="text-white font-serif text-2xl font-bold">20 Years</p>
                  <p className="text-yellow-400">Of Excellence</p>
                </div>
              </div>
              
              {/* Decorative element */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-yellow-400 rounded-full opacity-20 blur-2xl"></div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-yellow-400 rounded-full opacity-20 blur-2xl"></div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}