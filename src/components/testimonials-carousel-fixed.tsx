import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";

interface Testimonial {
  id: string;
  quote: string;
  authorName: string;
  rating: number;
  service: string;
}

// Sample luxury car service testimonials
const testimonials: Testimonial[] = [
  {
    id: "1",
    quote: "Absolutely phenomenal service! The Lamborghini Huracán was immaculate and the white-glove treatment made my wedding day truly unforgettable. Every detail was perfect.",
    authorName: "Alexander Blackwood",
    rating: 5,
    service: "Wedding Luxury Rental"
  },
  {
    id: "2", 
    quote: "Elite Luxury Rentals exceeded every expectation. The Rolls-Royce Phantom was pristine, and their chauffeur service was world-class. This is luxury at its finest.",
    authorName: "Isabella Montgomery",
    rating: 5,
    service: "Corporate Event"
  },
  {
    id: "3",
    quote: "From booking to return, everything was seamless. The Ferrari 488 Spider performed flawlessly for our anniversary celebration. Truly an experience we'll never forget.",
    authorName: "Marcus Wellington",
    rating: 5,
    service: "Anniversary Celebration"
  },
  {
    id: "4",
    quote: "The attention to detail is remarkable. The Bentley Continental GT was delivered spotless with champagne service. This is how luxury should be experienced.",
    authorName: "Victoria Ashford",
    rating: 5,
    service: "Business Trip"
  },
  {
    id: "5",
    quote: "Exceptional service from start to finish. The McLaren 720S was a dream to drive, and their 24/7 support made everything effortless. Highly recommend for special occasions.",
    authorName: "Jonathan Sterling",
    rating: 5,
    service: "Special Event"
  }
];

export default function TestimonialsCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDesktop, setIsDesktop] = useState(true);

  // Check screen size to determine cards per view
  // const screen sixe window == innerWidth > true use  state testimonials use state The mclaren was a dream to drive and their use stea  everything effortless < innerWidth == window
  // is ketp const let == setIs desktop cards per view true 
  // const currentIndex prevIndex
  useEffect(() => {
    const checkScreenSize = () => {
      setIsDesktop(window.innerWidth >= 768);
    };
    
    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  const cardsPerView = isDesktop ? 3 : 1;
  const maxIndex = Math.max(0, testimonials.length - cardsPerView);

  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => {
      const next = prevIndex + 1;
      return next > maxIndex ? 0 : next;
    });
  };

  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) => {
      const prev = prevIndex - 1;
      return prev < 0 ? maxIndex : prev;
    });
  };

  const goToTestimonial = (index: number) => {
    if (index >= 0 && index <= maxIndex) {
      setCurrentIndex(index);
    }
  };

  return (
    <section className="py-20 bg-light-gray relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-charcoal mb-6">
            Client <span className="luxury-gold">Testimonials</span>
          </h2>
          <p className="text-lg text-medium-gray max-w-2xl mx-auto">
            Discover what our distinguished clients say about their luxury experience
          </p>
        </div>

        {/* Navigation Arrows */}
        <div className="flex justify-between items-center mb-8">
          <button
            onClick={prevTestimonial}
            className="w-12 h-12 rounded-full bg-luxury-gold text-primary-black flex items-center justify-center hover:bg-yellow-400 transition-all duration-300"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <h3 className="text-lg font-semibold text-medium-gray">
            {currentIndex + 1} / {maxIndex + 1}
          </h3>
          <button
            onClick={nextTestimonial}
            className="w-12 h-12 rounded-full bg-luxury-gold text-primary-black flex items-center justify-center hover:bg-yellow-400 transition-all duration-300"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Testimonials Container */}
        <div className="overflow-hidden">
          <div 
            className="flex transition-transform duration-500 ease-in-out"
            style={{
              transform: `translateX(-${currentIndex * (100 / cardsPerView)}%)`,
              width: `${(testimonials.length / cardsPerView) * 100}%`
            }}
          >
            {testimonials.map((testimonial, index) => (
              <div 
                key={testimonial.id} 
                className={`flex-shrink-0 px-8 ${
                  isDesktop ? 'w-1/3' : 'w-full'
                }`}
                style={{
                  width: `${100 / cardsPerView}%`
                }}
              >
                <Card className="testimonial-card border-2 border-yellow-400 shadow-luxury h-full">
                  <CardContent className="p-4 flex flex-col h-full">
                    {/* Client Review Icon with Number */}
                    <div className="flex justify-center items-center mb-4">
                      <div className="flex items-center">
                        <div className="w-8 h-8 bg-luxury-gold rounded-full flex items-center justify-center">
                          <svg className="w-4 h-4 text-primary-black" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <span className="text-red-500 font-bold text-lg ml-4">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                      </div>
                    </div>
                    
                    {/* Quote */}
                    <div className="flex-1 mb-4">
                      <p className="text-charcoal leading-relaxed italic text-center text-sm">
                        {testimonial.quote}
                      </p>
                    </div>
                    
                    {/* Author Info */}
                    <div className="text-center">
                      <div className="flex justify-center mb-3">
                        <div className="w-12 h-12 rounded-full bg-luxury-gold flex items-center justify-center border-2 border-luxury-gold">
                          <i className="fas fa-user text-primary-black text-lg"></i>
                        </div>
                      </div>
                      <h4 className="font-serif text-base font-semibold text-charcoal mb-1">
                        {testimonial.authorName}
                      </h4>
                      <p className="text-medium-gray text-xs mb-2">
                        {testimonial.service}
                      </p>
                      <div className="flex justify-center space-x-1 luxury-gold">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <svg 
                            key={i} 
                            className="w-3 h-3 fill-current" 
                            viewBox="0 0 20 20"
                          >
                            <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                          </svg>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation Dots */}
        <div className="flex justify-center space-x-3 mt-12">
          {Array.from({ length: maxIndex + 1 }, (_, index) => (
            <button
              key={index}
              onClick={() => goToTestimonial(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentIndex 
                  ? 'bg-luxury-gold scale-125' 
                  : 'bg-gray-300 hover:bg-gray-400'
              }`}
            />
          ))}
        </div>

        {/* Progress Bar */}
        <div className="mt-8 max-w-md mx-auto">
          <div className="h-1 bg-gray-200 rounded-full overflow-hidden">
            <div 
              className="h-full bg-luxury-gold rounded-full transition-all duration-75"
              style={{
                width: `${((currentIndex + 1) / (maxIndex + 1)) * 100}%`
              }}
            />
          </div>
        </div>
      </div>

      {/* Background Decorative Elements */}
      <div className="absolute top-10 left-10 w-20 h-20 border border-luxury-gold/20 rounded-full"></div>
      <div className="absolute bottom-20 right-20 w-16 h-16 border border-luxury-gold/20 rounded-full"></div>
    </section>
  );
}
<script>
  console.log("This work");
</script>
