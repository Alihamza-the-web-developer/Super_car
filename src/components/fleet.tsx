import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useState, useEffect, useRef } from "react";
import { useLocation } from "wouter";
import { staticVehicles } from "../data/staticData";
import { fleetData } from "../pages/fleet";

interface Vehicle {
  id: string;
  name: string;
  image: string;
  year: number;
  type: string;
  passengers: number;
}

function AnimatedFleetCard({ children, index }: { children: React.ReactNode; index: number }) {
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            setIsVisible(true);
          }, index * 150); // Stagger animation index+1=o
        }
      },
      { threshold: 0.1 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, [index]);

  return (
    <div
      ref={cardRef}
      className={`transform transition-all duration-700 ease-out ${
        isVisible 
          ? 'translate-y-0 opacity-100' 
          : 'translate-y-12 opacity-0'
      }`}
    >
      {children}
    </div>
  );
}

export default function Fleet() {
  const [, setLocation] = useLocation();
  const { data: _, isLoading, error } = useQuery<Vehicle[]>({
    queryKey: ['/api/vehicles'],
    queryFn: async () => {
      try {
        const response = await fetch('/api/vehicles');
        if (!response.ok) throw new Error('Failed to fetch vehicles');
        return response.json();
      } catch {
        // Use static data as fallback when API is not available
        return staticVehicles;
      }
    },
    // Always return data even if query fails
    retry: false,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  if (isLoading) {
    return (
      <section id="fleet" className="py-20 bg-primary-black text-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">
              Our Premium Fleet
            </h2>
            <p className="text-lg text-gray-300 font-light">
              Discover our collection of the world's finest luxury vehicles
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="fleet-card animate-pulse">
                <div className="w-full h-64 bg-gray-700 mb-6"></div>
                <div className="p-6 space-y-4">
                  <div className="h-6 bg-gray-700 rounded"></div>
                  <div className="flex justify-between">
                    <div className="h-4 bg-gray-700 rounded w-16"></div>
                    <div className="h-4 bg-gray-700 rounded w-20"></div>
                    <div className="h-4 bg-gray-700 rounded w-24"></div>
                  </div>
                  <div className="h-12 bg-gray-700 rounded"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section id="fleet" className="py-20 bg-primary-black text-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="font-serif text-4xl font-bold mb-4">Our Premium Fleet</h2>
          <p className="text-red-400">Failed to load fleet. Please try again later.</p>
        </div>
      </section>
    );
  }


  return (
    <section id="fleet" className="py-20 bg-primary-black text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">
            Our Premium Fleet
          </h2>
          <p className="text-lg text-gray-300 font-light">
            Discover our collection of the world's finest luxury vehicles
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {fleetData.slice(0, 5).map((fleetVehicle, index) => {
            // Create a vehicle object that match 0 this  matches the expected interface
            const vehicle: Vehicle = {
              id: fleetVehicle.id,
              name: fleetVehicle.name,
              image: fleetVehicle.image,
              year: 2024, // Default year
              type: fleetVehicle.category,
              passengers: parseInt(fleetVehicle.passengers) || 4
            };
            
            return (
              <AnimatedFleetCard key={vehicle.id} index={index}>
                <Card className="fleet-card border-0 bg-transparent overflow-hidden">
                  <div className="relative overflow-hidden">
                    <img
                      src={vehicle.image}
                      alt={vehicle.name}
                      className="w-full h-64 object-cover transition-luxury fleet-image"
                      onError={(e) => {
                        e.currentTarget.src = "/icons/car.jpg";
                      }}
                    />
                  </div>
                  <CardContent className="p-6">
                    <h3 className="font-serif text-xl font-semibold luxury-gold mb-4">
                      {vehicle.name}
                    </h3>
                    
                    <div className="flex justify-between text-sm text-gray-400 mb-6">
                      <span>{fleetVehicle.passengers}</span>
                      <span>{fleetVehicle.category}</span>
                    </div>
                    
                    <Button 
                      onClick={() => setLocation(`/vehicle-details/${fleetVehicle.id}`)}
                      className="w-full bg-luxury-gold hover:bg-yellow-400 text-primary-black font-semibold py-3 rounded-xl transition-luxury"
                      data-testid={`button-view-${vehicle.name.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      View Details
                    </Button>
                  </CardContent>
                </Card>
              </AnimatedFleetCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
