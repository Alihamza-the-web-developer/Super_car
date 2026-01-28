import { useState, useEffect, useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";

interface RateItem {
  vehicle: string;
  minHour: string;
  monThu3Hrs: string;
  fri3Hrs: string;
  fri4Hrs: string;
  sat4Hrs: string;
}

function AnimatedRateCard({ children, index }: { children: React.ReactNode; index: number }) {
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            setIsVisible(true);
          }, index * 100); // Stagger animation thiosad clid lsdfl jssalkfjsd kjs asdflkjs sdisdfjsd fisjdf ;jfris hr string  
        }
      },
      // entry entry if useEffect(nwe intersection) img/curront  null ,
      // entry see and done index 00 done and se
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

export default function CarRates() {
  const rates: RateItem[] = [
    {
      vehicle: "10 pax limo",
      minHour: "",
      monThu3Hrs: "",
      fri3Hrs: "",
      fri4Hrs: "",
      sat4Hrs: "$435.00"
    },
    {
      vehicle: "12 pax limo",
      minHour: "",
      monThu3Hrs: "",
      fri3Hrs: "",
      fri4Hrs: "",
      sat4Hrs: "$480.00"
    },
    {
      vehicle: "14 pax limo",
      minHour: "",
      monThu3Hrs: "",
      fri3Hrs: "",
      fri4Hrs: "",
      sat4Hrs: "$525.00"
    },
    {
      vehicle: "14 pax Hummer limo",
      minHour: "",
      monThu3Hrs: "",
      fri3Hrs: "",
      fri4Hrs: "",
      sat4Hrs: "$605.00"
    },
    {
      vehicle: "18 pax Hummer limo",
      minHour: "",
      monThu3Hrs: "",
      fri3Hrs: "",
      fri4Hrs: "",
      sat4Hrs: "$620.00"
    },
    {
      vehicle: "20 pax Hummer Limo",
      minHour: "",
      monThu3Hrs: "",

      
      fri3Hrs: "",
      fri4Hrs: "",
      sat4Hrs: "$650.00"
    },
    {
      vehicle: "SUV",
      minHour: "",
      monThu3Hrs: "",

      
      fri3Hrs: "$230.00",
      fri4Hrs: "$305.00",
      sat4Hrs: "$300.00"
    },
    {
      vehicle: "13 pax Van",
      minHour: "",
      monThu3Hrs: "",      

      
      fri3Hrs: "$255.00",
      fri4Hrs: "$315.00",
      sat4Hrs: "$305.00"
    },
    {
      vehicle: "Sprinter Van",
      minHour: "",
      monThu3Hrs: "",      

      fri3Hrs: "$230.00",
      fri4Hrs: "$325.00",
      sat4Hrs: "$365.00"
    }
  ];

  const busDeals: RateItem[] = [
    
    {
      vehicle: "24 pax min Bus",
      minHour: "4",
      monThu3Hrs: "$404.00",
      fri3Hrs: "$400.00",
      fri4Hrs: "",
      sat4Hrs: "$399.00"
    },
    {
      vehicle: "30 pax min Bus",
      minHour: "4",
      monThu3Hrs: "$470.00",
      fri3Hrs: "$432.00",
      fri4Hrs: "",
      sat4Hrs: "$435.00"
    },
    {
      vehicle: "36 pax mini Bus",
      minHour: "4",
      monThu3Hrs: "$470.00",
      fri3Hrs: "$465.00",
      fri4Hrs: "",
      sat4Hrs: "$470.00"
    },
    {
      vehicle: "Coach moter",
      minHour: "5",
      monThu3Hrs: "$730.00",
      fri3Hrs: "$735.00",
      fri4Hrs: "",
      sat4Hrs: "$725.00"
    }
  ];

  const townCarDeals: RateItem[] = [
    {
      vehicle: "Mercedes S 550",
      minHour: "4",
      monThu3Hrs: "$355.00",
      fri3Hrs: "$360.00",
      fri4Hrs: "",
      sat4Hrs: "$359.00"
    },
    {
      vehicle: "Sedan",
      minHour: "2",
      monThu3Hrs: "$130.00",
      fri3Hrs: "$125.00",
      fri4Hrs: "",
      sat4Hrs: "$126.00"
    }
  ];

  interface PartyBusRateItem {
    vehicle: string;
    sunThu4Hrs: string;
    fri4Hrs: string;
    fri5Hrs: string;
    fri5HrsSpecial: string;
  }

  const partyBusDeals: PartyBusRateItem[] = [
    
    {
      vehicle: "22 pax party Bus",
      sunThu4Hrs: "$655.00",
      fri4Hrs: "$650.00",
      fri5Hrs: "$802.00",
      fri5HrsSpecial: "$899.00"
    },
    {
      vehicle: "25 pax party Bus",
      sunThu4Hrs: "$690.00",
      fri4Hrs: "$680.00",
      fri5Hrs: "$855.00",
      fri5HrsSpecial: "$955.00"
    },
    {
      vehicle: "30 pax party Bus",
      sunThu4Hrs: "$805.00",
      fri4Hrs: "$805.00",
      fri5Hrs: "$999.00",
      fri5HrsSpecial: "$1099.00"
    },
    {
      vehicle: "40 pax party Bus",
      sunThu4Hrs: "$885.00",
      fri4Hrs: "$885.00",
      fri5Hrs: "$1099.00",
      fri5HrsSpecial: "$1299.00"
    }
  ];

  return (
    <section id="car-rates" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <AnimatedRateCard index={0}>
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary-black mb-4">
              BLACK CAR LUXURY TRANSPORTATION <span className="text-luxury-gold">LIMOS DEAL</span>
            </h2>
            <p className="text-lg text-gray-600 font-light max-w-3xl mx-auto">
              Premium limousine and luxury vehicle rates for all occasions. Professional service with competitive pricing.
            </p>
          </div>
        </AnimatedRateCard>

        {/* Desktop Table View */}
        <div className="hidden lg:block">
          <AnimatedRateCard index={1}>
            <Card className="border-0 shadow-2xl overflow-hidden">
              <div className="bg-luxury-gold text-primary-black p-6">
                <div className="grid grid-cols-6 gap-4 font-bold text-sm uppercase tracking-wider">
                  <div className="text-red-600">Vehicle</div>
                  <div className="text-red-600 text-center">Min hour</div>
                  <div className="text-red-600 text-center">Mon-Thu 3 HRS</div>
                  <div className="text-red-600 text-center">Fri 3 HRS</div>
                  <div className="text-red-600 text-center">Fri 4 HRS</div>
                  <div className="text-red-600 text-center">Sat 4 HRS</div>
                </div>
              </div>
              <CardContent className="p-0">
                {rates.map((rate, index) => (
                  <AnimatedRateCard key={index} index={index + 2}>
                    <div className="grid grid-cols-6 gap-4 p-4 border-b border-gray-200 hover:bg-gradient-to-r hover:from-blue-400 hover:to-indigo-300 hover:shadow-xl hover:scale-[1.02] transition-all duration-500 ease-in-out group cursor-pointer">
                      <div className="font-medium text-primary-black group-hover:text-white group-hover:font-bold transition-all duration-300">{rate.vehicle}</div>
                      <div className="text-center font-medium text-primary-black group-hover:text-white group-hover:font-bold transition-all duration-300">
                        {rate.minHour || "—"}
                      </div>
                      <div className="text-center font-bold text-primary-black group-hover:text-white group-hover:scale-110 transition-all duration-300">
                        {rate.monThu3Hrs || "—"}
                      </div>
                      <div className="text-center font-bold text-primary-black group-hover:text-white group-hover:scale-110 transition-all duration-300">
                        {rate.fri3Hrs || "—"}
                      </div>
                      <div className="text-center font-bold text-primary-black group-hover:text-white group-hover:scale-110 transition-all duration-300">
                        {rate.fri4Hrs || "—"}
                      </div>
                      <div className="text-center font-bold text-primary-black group-hover:text-white group-hover:scale-110 transition-all duration-300">
                        {rate.sat4Hrs || "—"}
                      </div>
                    </div>
                  </AnimatedRateCard>
                ))}
              </CardContent>
            </Card>
          </AnimatedRateCard>
        </div>

        {/* Bus Deals Table */}
        <div className="hidden lg:block mt-12">
          <AnimatedRateCard index={rates.length + 3}>
            <Card className="border-0 shadow-2xl overflow-hidden">
              <div className="bg-yellow-500 text-primary-black p-6">
                <div className="text-center">
                  <h3 className="font-bold text-lg uppercase tracking-wider">BUS DEALS</h3>
                </div>
                <div className="grid grid-cols-5 gap-4 font-bold text-sm uppercase tracking-wider mt-4">
                  <div className="text-red-600">Vehicle</div>
                  <div className="text-red-600 text-center">Min hour</div>
                  <div className="text-red-600 text-center">Mon-Thu</div>
                  <div className="text-red-600 text-center">Fri</div>
                  <div className="text-red-600 text-center">Sat</div>
                </div>
              </div>
              <CardContent className="p-0">
                {busDeals.map((rate, index) => (
                  <AnimatedRateCard key={index} index={rates.length + index + 4}>
                    <div className="grid grid-cols-5 gap-4 p-4 border-b border-gray-200 hover:bg-gradient-to-r hover:from-blue-400 hover:to-indigo-300 hover:shadow-xl hover:scale-[1.02] transition-all duration-500 ease-in-out group cursor-pointer">
                      <div className="font-medium text-primary-black group-hover:text-white group-hover:font-bold transition-all duration-300">{rate.vehicle}</div>
                      <div className="text-center font-medium text-primary-black group-hover:text-white group-hover:font-bold transition-all duration-300">
                        {rate.minHour || "—"}
                      </div>
                      <div className="text-center font-bold text-primary-black group-hover:text-white group-hover:scale-110 transition-all duration-300">
                        {rate.monThu3Hrs || "—"}
                      </div>
                      <div className="text-center font-bold text-primary-black group-hover:text-white group-hover:scale-110 transition-all duration-300">
                        {rate.fri3Hrs || "—"}
                      </div>
                      <div className="text-center font-bold text-primary-black group-hover:text-white group-hover:scale-110 transition-all duration-300">
                        {rate.sat4Hrs || "—"}
                      </div>
                    </div>
                  </AnimatedRateCard>
                ))}
              </CardContent>
            </Card>
          </AnimatedRateCard>
        </div>

        {/* Town Car Deals Table */}
        <div className="hidden lg:block mt-8">
          <AnimatedRateCard index={rates.length + busDeals.length + 5}>
            <Card className="border-0 shadow-2xl overflow-hidden">
              <div className="bg-yellow-500 text-primary-black p-6">
                <div className="text-center">
                  <h3 className="font-bold text-lg uppercase tracking-wider">TOWN CAR DEALS</h3>
                </div>
                <div className="grid grid-cols-5 gap-4 font-bold text-sm uppercase tracking-wider mt-4">
                  <div className="text-red-600">Vehicle</div>
                  <div className="text-red-600 text-center">Min hour</div>
                  <div className="text-red-600 text-center">Mon-Thu</div>
                  <div className="text-red-600 text-center">Fri</div>
                  <div className="text-red-600 text-center">Sat</div>
                </div>
              </div>
              <CardContent className="p-0">
                {townCarDeals.map((rate, index) => (
                  <AnimatedRateCard key={index} index={rates.length + busDeals.length + index + 6}>
                    <div className="grid grid-cols-5 gap-4 p-4 border-b border-gray-200 hover:bg-gradient-to-r hover:from-blue-400 hover:to-indigo-300 hover:shadow-xl hover:scale-[1.02] transition-all duration-500 ease-in-out group cursor-pointer">
                      <div className="font-medium text-primary-black group-hover:text-white group-hover:font-bold transition-all duration-300">{rate.vehicle}</div>
                      <div className="text-center font-medium text-primary-black group-hover:text-white group-hover:font-bold transition-all duration-300">
                        {rate.minHour || "—"}
                      </div>
                      <div className="text-center font-bold text-primary-black group-hover:text-white group-hover:scale-110 transition-all duration-300">
                        {rate.monThu3Hrs || "—"}
                      </div>
                      <div className="text-center font-bold text-primary-black group-hover:text-white group-hover:scale-110 transition-all duration-300">
                        {rate.fri3Hrs || "—"}
                      </div>
                      <div className="text-center font-bold text-primary-black group-hover:text-white group-hover:scale-110 transition-all duration-300">
                        {rate.sat4Hrs || "—"}
                      </div>
                    </div>
                  </AnimatedRateCard>
                ))}
              </CardContent>
            </Card>
          </AnimatedRateCard>
        </div>

        {/* Party Bus Deals Table */}
        <div className="hidden lg:block mt-8">
          <AnimatedRateCard index={rates.length + busDeals.length + townCarDeals.length + 7}>
            <Card className="border-0 shadow-2xl overflow-hidden">
              <div className="bg-yellow-500 text-primary-black p-6">
                <div className="text-center">
                  <h3 className="font-bold text-lg uppercase tracking-wider">PARTY BUS DEALS</h3>
                </div>
                <div className="grid grid-cols-5 gap-4 font-bold text-sm uppercase tracking-wider mt-4">
                  <div className="text-red-600">DC PARTY BUSES SPECIAL</div>
                  <div className="text-red-600 text-center">Sun-Thu 4 HRS</div>
                  <div className="text-red-600 text-center">Fri 4 HRS</div>
                  <div className="text-red-600 text-center">Fri 5 HRS</div>
                  <div className="text-red-600 text-center">Fri 5 HRS</div>
                </div>
              </div>
              <CardContent className="p-0">
                {partyBusDeals.map((rate, index) => (
                  <AnimatedRateCard key={index} index={rates.length + busDeals.length + townCarDeals.length + index + 8}>
                    <div className="grid grid-cols-5 gap-4 p-4 border-b border-gray-200 hover:bg-gradient-to-r hover:from-blue-400 hover:to-indigo-300 hover:shadow-xl hover:scale-[1.02] transition-all duration-500 ease-in-out group cursor-pointer">
                      <div className="font-medium text-primary-black group-hover:text-white group-hover:font-bold transition-all duration-300">{rate.vehicle}</div>
                      <div className="text-center font-bold text-primary-black group-hover:text-white group-hover:scale-110 transition-all duration-300">
                        {rate.sunThu4Hrs || "—"}
                      </div>
                      <div className="text-center font-bold text-primary-black group-hover:text-white group-hover:scale-110 transition-all duration-300">
                        {rate.fri4Hrs || "—"}
                      </div>
                      <div className="text-center font-bold text-primary-black group-hover:text-white group-hover:scale-110 transition-all duration-300">
                        {rate.fri5Hrs || "—"}
                      </div>
                      <div className="text-center font-bold text-primary-black group-hover:text-white group-hover:scale-110 transition-all duration-300">
                        {rate.fri5HrsSpecial || "—"}
                      </div>
                    </div>
                  </AnimatedRateCard>
                ))}
              </CardContent>
            </Card>
          </AnimatedRateCard>
        </div>

        {/* Mobile Card View */}
        <div className="lg:hidden space-y-4">
          {rates.map((rate, index) => (
            <AnimatedRateCard key={index} index={index + 1}>
              <Card className="border-0 shadow-lg overflow-hidden hover:shadow-2xl hover:scale-105 transition-all duration-500 ease-in-out group cursor-pointer">
                <div className="bg-luxury-gold text-primary-black p-4 group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-indigo-300 transition-all duration-300">
                  <h3 className="font-bold text-lg text-red-600 group-hover:text-white group-hover:scale-110 transition-all duration-300">{rate.vehicle}</h3>
                </div>
                <CardContent className="p-4">
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    {rate.minHour && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Min Hour:</span>
                        <span className="font-bold text-primary-black group-hover:text-luxury-gold group-hover:scale-110 transition-all duration-300">{rate.minHour}</span>
                      </div>
                    )}
                    {rate.monThu3Hrs && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Mon-Thu 3hrs:</span>
                        <span className="font-bold text-primary-black group-hover:text-luxury-gold group-hover:scale-110 transition-all duration-300">{rate.monThu3Hrs}</span>
                      </div>
                    )}
                    {rate.fri3Hrs && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Fri 3hrs:</span>
                        <span className="font-bold text-primary-black group-hover:text-luxury-gold group-hover:scale-110 transition-all duration-300">{rate.fri3Hrs}</span>
                      </div>
                    )}
                    {rate.fri4Hrs && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Fri 4hrs:</span>
                        <span className="font-bold text-primary-black group-hover:text-luxury-gold group-hover:scale-110 transition-all duration-300">{rate.fri4Hrs}</span>
                      </div>
                    )}
                    {rate.sat4Hrs && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Sat 4hrs:</span>
                        <span className="font-bold text-primary-black group-hover:text-luxury-gold group-hover:scale-110 transition-all duration-300">{rate.sat4Hrs}</span>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </AnimatedRateCard>
          ))}
        </div>

        {/* Mobile Bus Deals */}
        <div className="lg:hidden mt-8">
          <AnimatedRateCard index={rates.length + 10}>
            <div className="bg-yellow-500 text-primary-black p-4 rounded-t-lg">
              <h3 className="font-bold text-lg text-center uppercase tracking-wider">BUS DEALS</h3>
            </div>
            <div className="space-y-4 mt-4">
              {busDeals.map((rate, index) => (
                <AnimatedRateCard key={index} index={rates.length + index + 11}>
                  <Card className="border-0 shadow-lg overflow-hidden hover:shadow-2xl hover:scale-105 transition-all duration-500 ease-in-out group cursor-pointer">
                    <div className="bg-gray-100 text-primary-black p-4 group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-indigo-300 transition-all duration-300">
                      <h3 className="font-bold text-lg text-red-600 group-hover:text-white group-hover:scale-110 transition-all duration-300">{rate.vehicle}</h3>
                    </div>
                    <CardContent className="p-4">
                      <div className="grid grid-cols-2 gap-3 text-sm">
                        {rate.minHour && (
                          <div className="flex justify-between">
                            <span className="text-gray-600">Min Hour:</span>
                            <span className="font-bold text-primary-black">{rate.minHour}</span>
                          </div>
                        )}
                        {rate.monThu3Hrs && (
                          <div className="flex justify-between">
                            <span className="text-gray-600">Mon-Thu:</span>
                            <span className="font-bold text-primary-black">{rate.monThu3Hrs}</span>
                          </div>
                        )}
                        {rate.fri3Hrs && (
                          <div className="flex justify-between">
                            <span className="text-gray-600">Fri:</span>
                            <span className="font-bold text-primary-black">{rate.fri3Hrs}</span>
                          </div>
                        )}
                        {rate.sat4Hrs && (
                          <div className="flex justify-between">
                            <span className="text-gray-600">Sat:</span>
                            <span className="font-bold text-primary-black">{rate.sat4Hrs}</span>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </AnimatedRateCard>
              ))}
            </div>
          </AnimatedRateCard>
        </div>

        {/* Mobile Town Car Deals */}
        <div className="lg:hidden mt-8">
          <AnimatedRateCard index={rates.length + busDeals.length + 15}>
            <div className="bg-yellow-500 text-primary-black p-4 rounded-t-lg">
              <h3 className="font-bold text-lg text-center uppercase tracking-wider">TOWN CAR DEALS</h3>
            </div>
            <div className="space-y-4 mt-4">
              {townCarDeals.map((rate, index) => (
                <AnimatedRateCard key={index} index={rates.length + busDeals.length + index + 16}>
                  <Card className="border-0 shadow-lg overflow-hidden hover:shadow-2xl hover:scale-105 transition-all duration-500 ease-in-out group cursor-pointer">
                    <div className="bg-gray-100 text-primary-black p-4 group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-indigo-300 transition-all duration-300">
                      <h3 className="font-bold text-lg text-red-600 group-hover:text-white group-hover:scale-110 transition-all duration-300">{rate.vehicle}</h3>
                    </div>
                    <CardContent className="p-4">
                      <div className="grid grid-cols-2 gap-3 text-sm">
                        {rate.minHour && (
                          <div className="flex justify-between">
                            <span className="text-gray-600">Min Hour:</span>
                            <span className="font-bold text-primary-black">{rate.minHour}</span>
                          </div>
                        )}
                        {rate.monThu3Hrs && (
                          <div className="flex justify-between">
                            <span className="text-gray-600">Mon-Thu:</span>
                            <span className="font-bold text-primary-black">{rate.monThu3Hrs}</span>
                          </div>
                        )}
                        {rate.fri3Hrs && (
                          <div className="flex justify-between">
                            <span className="text-gray-600">Fri:</span>
                            <span className="font-bold text-primary-black">{rate.fri3Hrs}</span>
                          </div>
                        )}
                        {rate.sat4Hrs && (
                          <div className="flex justify-between">
                            <span className="text-gray-600">Sat:</span>
                            <span className="font-bold text-primary-black">{rate.sat4Hrs}</span>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </AnimatedRateCard>
              ))}
            </div>
          </AnimatedRateCard>
        </div>

        {/* Mobile Party Bus Deals */}
        <div className="lg:hidden mt-8">
          <AnimatedRateCard index={rates.length + busDeals.length + townCarDeals.length + 18}>
            <div className="bg-yellow-500 text-primary-black p-4 rounded-t-lg">
              <h3 className="font-bold text-lg text-center uppercase tracking-wider">PARTY BUS DEALS</h3>
            </div>
            <div className="space-y-4 mt-4">
              {partyBusDeals.map((rate, index) => (
                <AnimatedRateCard key={index} index={rates.length + busDeals.length + townCarDeals.length + index + 19}>
                  <Card className="border-0 shadow-lg overflow-hidden hover:shadow-2xl hover:scale-105 transition-all duration-500 ease-in-out group cursor-pointer">
                    <div className="bg-gray-100 text-primary-black p-4 group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-indigo-300 transition-all duration-300">
                      <h3 className="font-bold text-lg text-red-600 group-hover:text-white group-hover:scale-110 transition-all duration-300">{rate.vehicle}</h3>
                    </div>
                    <CardContent className="p-4">
                      <div className="grid grid-cols-2 gap-3 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Sun-Thu 4hrs:</span>
                          <span className="font-bold text-primary-black">{rate.sunThu4Hrs}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Fri 4hrs:</span>
                          <span className="font-bold text-primary-black">{rate.fri4Hrs}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Fri 5hrs:</span>
                          <span className="font-bold text-primary-black">{rate.fri5Hrs}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Fri 5hrs Special:</span>
                          <span className="font-bold text-primary-black">{rate.fri5HrsSpecial}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </AnimatedRateCard>
              ))}
            </div>
          </AnimatedRateCard>
        </div>

        {/* Additional Information */}
        <AnimatedRateCard index={rates.length + 2}>
          <div className="mt-12 text-center">
            <div className="bg-luxury-gold bg-opacity-10 rounded-2xl p-8 max-w-4xl mx-auto">
              <h3 className="font-serif text-2xl font-bold text-primary-black mb-4">
                Premium Inclusions
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700">
                <div className="flex items-center justify-center">
                  <span className="w-2 h-2 bg-luxury-gold rounded-full mr-3"></span>
                  Professional Chauffeur
                </div>
                <div className="flex items-center justify-center">
                  <span className="w-2 h-2 bg-luxury-gold rounded-full mr-3"></span>
                  Premium Fuel Included
                </div>
                <div className="flex items-center justify-center">
                  <span className="w-2 h-2 bg-luxury-gold rounded-full mr-3"></span>
                  Complimentary Water & WiFi
                </div>
                <div className="flex items-center justify-center">
                  <span className="w-2 h-2 bg-luxury-gold rounded-full mr-3"></span>
                  24/7 Customer Support
                </div>
              </div>
              <p className="text-sm text-gray-600 mt-6">
                * Prices may vary based on distance, duration, and special requirements. 
                Contact us for custom quotes and group discounts.
              </p>
            </div>
          </div>
        </AnimatedRateCard>
      </div>
    </section>
  );
}
