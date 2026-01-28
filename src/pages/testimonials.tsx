import { useQuery } from "@tanstack/react-query";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import { Card, CardContent } from "@/components/ui/card";
interface Testimonial {
  id: string;
  quote: string;
  authorName: string;
  authorImage: string;
  rating: number;
}

export default function Testimonials() {
  const { data: testimonials, isLoading, error } = useQuery<Testimonial[]>({
    queryKey: ['/api/testimonials'],
  });

  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-primary-black text-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <h1 className="font-serif text-4xl md:text-6xl font-bold mb-6">
            Client Reviews
          </h1>
          <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto">
            What our distinguished clients say about their luxury experience
          </p>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-light-gray">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {isLoading && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="testimonial-card animate-pulse">
                  <div className="h-20 bg-gray-300 rounded mb-6"></div>
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gray-300 rounded-full"></div>
                    <div className="space-y-2">
                      <div className="h-4 bg-gray-300 rounded w-24"></div>
                      <div className="h-3 bg-gray-300 rounded w-16"></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {error && (
            <div className="text-center">
              <p className="text-red-500 text-lg">
                Failed to load testimonials. Please try again later.
              </p>
            </div>
          )}

          {testimonials && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {testimonials.map((testimonial: Testimonial) => (
                <Card key={testimonial.id} className="testimonial-card border-0 shadow-luxury">
                  <CardContent className="p-0">
                    <div className="mb-6">
                      <p className="text-lg text-charcoal leading-relaxed italic">
                        "{testimonial.quote}"
                      </p>
                    </div>
                    
                    <div className="flex items-center space-x-4">
                      <img
                        src={testimonial.authorImage}
                        alt={testimonial.authorName}
                        className="w-12 h-12 rounded-full object-cover"
                        data-testid={`testimonial-image-${testimonial.authorName.toLowerCase().replace(/\s+/g, '-')}`}
                      />
                      <div>
                        <h4 className="font-semibold text-charcoal">
                          {testimonial.authorName}
                        </h4>
                        <div className="flex space-x-1 luxury-gold">
                          {[...Array(testimonial.rating)].map((_, i) => (
                            <i key={i} className="fas fa-star text-sm"></i>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {testimonials && testimonials.length === 0 && (
            <div className="text-center">
              <p className="text-medium-gray text-lg">
                No testimonials available at the moment.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-primary-black text-white">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">
            Ready to Experience Luxury?
          </h2>
          <p className="text-lg text-gray-300 mb-8">
            Join our satisfied clients and discover what makes Elite Luxury Rentals exceptional.
          </p>
          <button className="cta-button" data-testid="button-book-now">
            <i className="fas fa-calendar-alt"></i>
            Book Your Experience
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
}
