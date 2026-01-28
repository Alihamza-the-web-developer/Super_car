import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { useState, useEffect, useRef } from "react";
import { useLocation } from "wouter";
import { staticServices } from "../data/staticData";
interface Service {
  id: string;
  name: string;
  price: number;
  description: string;
  icon: string;
}

function AnimatedCard({ children, index }: { children: React.ReactNode; index: number }) {
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            setIsVisible(true);
          }, index * 200); // Stagger animation
        }
      },
      { threshold: 0.1 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, [index]);

  // Determine animation class based on position
  const getFloatingAnimation = () => {
    if (index === 0 || index === 2) {
      // Outer boxes (first and third) - float up and down
      return 'animate-float-up-down';
    } else if (index === 1) {
      // Middle box (second) - float down and up (opposite)
      return 'animate-float-down-up';
    }
    return '';
  };

  return (
    <div
      ref={cardRef}
      className={`transform transition-all duration-700 ease-out ${
        isVisible 
          ? `translate-y-0 opacity-100 ${getFloatingAnimation()}` 
          : 'translate-y-12 opacity-0'
      }`}
      style={{
        animation: isVisible ? (
          index === 0 || index === 2 ? 
          'floatUpDown 3s ease-in-out infinite' : 
          index === 1 ? 
          'floatDownUp 3s ease-in-out infinite' : 
          'none'
        ) : 'none'
      }}
    >
      {children}
    </div>
  );
}

export default function Services() {
  const [, setLocation] = useLocation();
  const { data: services, isLoading, error } = useQuery<Service[]>({
    queryKey: ['/api/services'],
    queryFn: async () => {
      try {
        const response = await fetch('/api/services');
        if (!response.ok) throw new Error('Failed to fetch services');
        return response.json();
      } catch {
        // Use static data as fallback when API is not available
        return staticServices;
      }
    },
    // Always return data even if query fails
    retry: false,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  const handleBookService = (serviceName: string) => {
    if (serviceName === 'Airport Transfer') {
      setLocation('/airport-transfer-booking');
    } else if (serviceName === 'City Tours' || serviceName.toLowerCase().includes('city tour')) {
      setLocation('/city-tour-booking');
    } else if (serviceName === 'Event Hire' || serviceName.toLowerCase().includes('event')) {
      setLocation('/event-hire-booking');
    } else {
      // For other services, you can add different booking flows
      alert(`Booking for ${serviceName} - Coming soon!`);
    }
  };

  if (isLoading) {
    return (
      <section id="services" className="py-20 bg-yellow-400">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-charcoal mb-4">
              Services
            </h2>
            <p className="text-lg text-gray-700 font-light">
              Premium transportation solutions tailored for your luxury lifestyle
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-yellow-400 p-8 rounded-3xl animate-pulse">
                <div className="w-16 h-16 bg-black rounded-xl mb-6"></div>
                <div className="h-6 bg-slate-700 rounded mb-4"></div>
                <div className="h-8 bg-slate-700 rounded mb-4"></div>
                <div className="h-16 bg-slate-700 rounded mb-6"></div>
                <div className="h-10 bg-black rounded"></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section id="services" className="py-20 bg-yellow-400">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="font-serif text-4xl font-bold text-charcoal mb-4">Services</h2>
          <p className="text-red-700 font-semibold">Failed to load services. Please try again later.</p>
        </div>
      </section>
    );
  }

    return (
      <section id="services" className="py-20 bg-yellow-400">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-charcoal mb-4">
              Services
            </h2>
            <p className="text-lg text-gray-700 font-light">
              Premium transportation solutions tailored for your luxury lifestyle
            </p>
          </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services?.map((service: Service, index: number) => (
            <AnimatedCard key={service.id} index={index}>
              <Card className="bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-yellow-400 shadow-luxury rounded-3xl">
                <CardContent className="p-8">
                  <div className="bg-black w-16 h-16 rounded-xl flex items-center justify-center mb-6">
                    <i className={`${service.icon} text-white text-3xl`}></i>
                  </div>
                  
                  <h3 className="font-serif text-2xl font-semibold text-white mb-4">
                    {service.name}
                  </h3>
                  
                  <div className="text-3xl font-bold text-yellow-400 mb-4">
                    ${service.price}
                  </div>
                  
                  <p className="text-gray-300 mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  
                  <Button 
                    onClick={() => handleBookService(service.name)}
                    className="w-full bg-black text-white hover:bg-yellow-400 hover:text-black border-0 transition-luxury rounded-full py-3"
                    data-testid={`button-book-${service.name.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    Book Now
                  </Button>
                </CardContent>
              </Card>
            </AnimatedCard>
          ))}
        </div>
      </div>
    </section>
  );
}
