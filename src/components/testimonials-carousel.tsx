import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";

interface Testimonial {
  id: string;
  quote: string;
  authorName: string;
  authorImage: string;
  rating: number;
  service: string;
}

// Sample luxury car service testimonials
const testimonials: Testimonial[] = [
  {
    id: "1",
    quote: "Absolutely phenomenal service! The Lamborghini Huracán was immaculate and the white-glove treatment made my wedding day truly unforgettable. Every detail was perfect.",
    authorName: "Alexander Blackwood",
    authorImage: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=500&q=80",
    rating: 5,
    service: "Wedding Luxury Rental"
  },
  {
    id: "2", 
    quote: "Elite Luxury Rentals exceeded every expectation. The Rolls-Royce Phantom was pristine, and their chauffeur service was world-class. This is luxury at its finest.",
    authorName: "Isabella Montgomery",
    authorImage: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=500&q=80",
    rating: 5,
    service: "Corporate Event"
  },
  {
    id: "3",
    quote: "From booking to return, everything was seamless. The Ferrari 488 Spider performed flawlessly for our anniversary celebration. Truly an experience we'll never forget.",
    authorName: "Marcus Wellington",
    authorImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=500&q=80",
    rating: 5,
    service: "Anniversary Celebration"
  },
  {
    id: "4",
    quote: "The attention to detail is remarkable. The Bentley Continental GT was delivered spotless with champagne service. This is how luxury should be experienced.",
    authorName: "Victoria Ashford",
    authorImage: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=500&q=80",
    rating: 5,
    service: "Business Trip"
  },
  {
    id: "5",
    quote: "Exceptional service from start to finish. The McLaren 720S was a dream to drive, and their 24/7 support made everything effortless. Highly recommend for special occasions.",
    authorName: "Jonathan Sterling",
    authorImage: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=500&q=80",
    rating: 5,
    service: "Special Event"
  }
];

export default function TestimonialsCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  // Show 3 testimonials at once on desktop, 1 on mobile
  const cardsPerView = 3;
  const maxIndex = Math.max(0, testimonials.length - cardsPerView);
  // Auto-slide every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      if (!isAnimating) {
        setIsAnimating(true);
        setTimeout(() => {
          setCurrentIndex((prevIndex) => 
            prevIndex >= maxIndex ? 0 : prevIndex + 1
          );
          setIsAnimating(false);
        }, 500);
      }
    }, 4000);

    return () => clearInterval(interval);
  }, [isAnimating, maxIndex]);

  const nextTestimonial = () => {
    if (!isAnimating) {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentIndex((prevIndex) => 
          prevIndex >= maxIndex ? 0 : prevIndex + 1
        );
        setIsAnimating(false);
      }, 500);
    }
  };

  const prevTestimonial = () => {
    if (!isAnimating) {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentIndex((prevIndex) => 
          prevIndex <= 0 ? maxIndex : prevIndex - 1
        );
        setIsAnimating(false);
      }, 500);
    }
  };

  const goToTestimonial = (index: number) => {
    if (index !== currentIndex && !isAnimating) {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentIndex(index);
        setIsAnimating(false);
      }, 500);
    }
  };

  // const currentTestimonial = testimonials[currentIndex];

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
            disabled={isAnimating}
            className="w-12 h-12 rounded-full bg-luxury-gold text-primary-black flex items-center justify-center hover:bg-yellow-400 transition-all duration-300 disabled:opacity-50"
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
            disabled={isAnimating}
            className="w-12 h-12 rounded-full bg-luxury-gold text-primary-black flex items-center justify-center hover:bg-yellow-400 transition-all duration-300 disabled:opacity-50"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Testimonials Container 
        div == class --> testimonials button */}
        <div className="overflow-hidden">
          <div 
            className="flex transition-transform duration-500 ease-in-out"
            style={{
              transform: `translateX(-${currentIndex * (100 / cardsPerView)}%)`
            }}
          >
            {testimonials.map((testimonial, index) => (
              <div key={testimonial.id} className="w-full md:w-1/3 flex-shrink-0 px-4">
                <Card className="testimonial-card border-0 shadow-luxury h-full">
                  <CardContent className="p-8 flex flex-col h-full">
                    {/* Client Review Icon with Number */}
                    <div className="flex justify-center items-center mb-6">
                      <div className="flex items-center">
                        <div className="w-12 h-12 bg-luxury-gold rounded-full flex items-center justify-center">
                          <svg className="w-6 h-6 text-primary-black" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <span className="text-red-500 font-bold text-xl ml-3">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                      </div>
                    </div>
                    
                    {/* Quote */}
                    <div className="flex-1 mb-6">
                      <p className="text-charcoal leading-relaxed italic text-center">
                        {testimonial.quote}
                      </p>
                    </div>
                    
                    {/* Author Info */}
                    <div className="text-center">
                      <div className="flex justify-center mb-4">
                        <div className="w-16 h-16 rounded-full bg-luxury-gold flex items-center justify-center border-3 border-luxury-gold">
                          <i className="fas fa-user text-primary-black text-2xl"></i>
                        </div>
                      </div>
                      <h4 className="font-serif text-lg font-semibold text-charcoal mb-1">
                        {testimonial.authorName}
                      </h4>
                      <p className="text-medium-gray text-sm mb-3">
                        {testimonial.service}
                      </p>
                      <div className="flex justify-center space-x-1 luxury-gold">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <svg 
                            key={i} 
                            className="w-4 h-4 fill-current" 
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
              disabled={isAnimating}
              className={`w-3 h-3 rounded-full transition-all duration-300 disabled:opacity-50 ${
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
                width: `${((currentIndex + 1) / testimonials.length) * 100}%`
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
