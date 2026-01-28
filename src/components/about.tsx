import { useState, useEffect, useRef } from 'react';

interface CounterProps {
  end: number;
  duration: number;
  suffix?: string;
  prefix?: string;
}

function AnimatedCounter({ end, duration, suffix = '', prefix = '' }: CounterProps) {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const counterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          animateCounter();
        }
      },
      { threshold: 0.5 }
    );

    if (counterRef.current) {
      observer.observe(counterRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated]);

  const animateCounter = () => {
    const startTime = Date.now();
    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing function for smooth animation
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      const currentCount = Math.floor(easeOutQuart * end);
      
      setCount(currentCount);
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    
    animate();
  };

  return (
    <div ref={counterRef} className="text-center">
      <div className="text-4xl md:text-5xl font-bold text-luxury-gold mb-2">
        {prefix}{count.toLocaleString()}{suffix}
      </div>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="py-20 bg-charcoal text-white relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-20 left-10 w-32 h-32 border border-luxury-gold/20 rounded-full"></div>
      <div className="absolute bottom-20 right-10 w-24 h-24 border border-luxury-gold/20 rounded-full"></div>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">
            About <span className="luxury-gold">Elite Luxury Rentals</span>
          </h2>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Experience the pinnacle of luxury transportation with our premium fleet of exotic and luxury vehicles. 
            We've been setting the standard for excellence in luxury car rentals since our inception.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Content Column */}
          <div>
            <div className="mb-8">
              <div className="w-16 h-1 bg-luxury-gold mb-6"></div>
              <h3 className="font-serif text-2xl md:text-3xl font-semibold mb-6">
                Luxury Redefined
              </h3>
              <p className="text-gray-300 leading-relaxed mb-6">
                At Elite Luxury Rentals, we believe that every journey should be extraordinary. Our carefully curated 
                fleet features the world's most prestigious automotive brands, from Rolls-Royce and Bentley to 
                McLaren and Aston Martin.
              </p>
              <p className="text-gray-300 leading-relaxed mb-6">
                Each vehicle in our collection is meticulously maintained and detailed to perfection, ensuring that 
                your experience exceeds expectations from the moment you take the keys.
              </p>
            </div>

            {/* Features List */}
            <div className="space-y-4">
              {[
                { icon: 'fas fa-shield-alt', text: 'Fully Insured & Licensed' },
                { icon: 'fas fa-clock', text: '24/7 Concierge Service' },
                { icon: 'fas fa-gem', text: 'Premium Vehicle Selection' },
                { icon: 'fas fa-user-tie', text: 'Professional Chauffeurs Available' }
              ].map((feature, index) => (
                <div key={index} className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-luxury-gold rounded-full flex items-center justify-center flex-shrink-0">
                    <i className={`${feature.icon} text-primary-black text-lg`}></i>
                  </div>
                  <span className="text-gray-200 text-lg">{feature.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Image Column */}
          <div className="relative">
            <div className="relative z-10">
              <img
                src="/icons/about-pic.jpg"
                alt="Luxury car interior"
                className="rounded-2xl shadow-luxury-medium w-full h-auto"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent rounded-2xl"></div>
            </div>
            {/* Background accent */}
            <div className="absolute -top-6 -right-6 w-full h-full bg-luxury-gold/10 rounded-2xl -z-10"></div>
          </div>
        </div>

        {/* Statistics Counter Section */}
        <div className="bg-primary-black rounded-3xl p-8 md:p-12 relative">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <AnimatedCounter end={500} duration={2000} suffix="+" />
              <p className="text-gray-400 text-sm md:text-base font-medium">Happy Clients</p>
            </div>
            
            <div>
              <AnimatedCounter end={50} duration={2000} suffix="+" />
              <p className="text-gray-400 text-sm md:text-base font-medium">Luxury Vehicles</p>
            </div>
            
            <div>
              <AnimatedCounter end={5} duration={1500} />
              <p className="text-gray-400 text-sm md:text-base font-medium">Years Experience</p>
            </div>
            
            <div>
              <AnimatedCounter end={24} duration={1500} suffix="/7" />
              <p className="text-gray-400 text-sm md:text-base font-medium">Support Available</p>
            </div>
          </div>
        </div>

        {/* Mission Statement */}
        <div className="text-center mt-20">
          <div className="max-w-4xl mx-auto">
            <blockquote className="text-xl md:text-2xl font-light italic text-gray-300 leading-relaxed">
              "Our mission is to provide an unparalleled luxury transportation experience that transforms 
              every journey into a memorable adventure, where elegance meets performance."
            </blockquote>
            <div className="mt-8">
              <div className="w-24 h-1 bg-luxury-gold mx-auto mb-4"></div>
              <p className="text-gray-400 font-medium">Elite Luxury Rentals Team</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
