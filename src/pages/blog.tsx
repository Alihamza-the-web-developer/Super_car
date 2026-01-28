import Navbar from "../components/navbar";
import Footer from "../components/footer";
import { Card, CardContent } from "@/components/ui/card";
import { useEffect, useState } from "react";

interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  image: string;
  date: string;
  readTime: string;
  category: string;
  animationClass: string;
}

const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: "Lincoln Continental Sedan: Executive Travel",
    excerpt: "Experience premium executive travel with our Lincoln Continental Sedan, offering comfort and sophistication for up to 3 passengers.",
    image: "/icons/continental-sedan.jpg",
    date: "December 15, 2024",
    readTime: "5 min read",
    category: "Fleet",
    animationClass: "animate-fade-in"
  },
  {
    id: 2,
    title: "Lincoln MKT Sedan: Business Class Excellence",
    excerpt: "Discover our Lincoln MKT Sedan, the perfect blend of luxury and comfort for your business travel needs with seating for up to 3 passengers.",
    image: "/icons/mkt-sedan.jpg",
    date: "December 12, 2024",
    readTime: "4 min read",
    category: "Fleet",
    animationClass: "animate-fade-in"
  },
  {
    id: 3,
    title: "Mercedes Benz S-550: Ultimate Luxury",
    excerpt: "Experience the pinnacle of luxury transportation with our Mercedes Benz S-550, featuring premium amenities and comfort for up to 3 passengers.",
    image: "/icons/mercedz-sedan.jpg",
    date: "December 10, 2024",
    readTime: "5 min read",
    category: "Fleet",
    animationClass: "animate-fade-in"
  },
  {
    id: 4,
    title: "Escalade SUV: Premium Group Travel",
    excerpt: "Travel in style with our Escalade SUV, offering spacious luxury and premium features for groups of up to 7 passengers.",
    image: "/icons/suv.jpg",
    date: "December 8, 2024",
    readTime: "4 min read",
    category: "Fleet",
    animationClass: "animate-fade-in"
  },
  {
    id: 5,
    title: "White MKT Limo: Elegant Group Transportation",
    excerpt: "Make your special occasion unforgettable with our White MKT Limo, featuring premium amenities and comfortable seating for 6-8 passengers.",
    image: "/icons/mkt-white-limo.jpg",
    date: "December 5, 2024",
    readTime: "4 min read",
    category: "Fleet",
    animationClass: "animate-fade-in"
  },
  {
    id: 6,
    title: "MKT Limo: Luxury Group Travel",
    excerpt: "Experience premium group transportation with our MKT Limo, featuring entertainment systems and luxury amenities for 6-8 passengers.",
    image: "/icons/mkt-black-limo.jpg",
    date: "December 3, 2024",
    readTime: "4 min read",
    category: "Fleet",
    animationClass: "animate-fade-in"
  }
];

export default function Blog() {
  const [visibleCards, setVisibleCards] = useState<Set<number>>(new Set());

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cardId = parseInt(entry.target.getAttribute('data-card-id') || '0');
            setVisibleCards(prev => new Set(prev).add(cardId));
          }
        });
      },
      { threshold: 0.1 }
    );

    // Observe all cards
    const cards = document.querySelectorAll('.blog-card');
    cards.forEach(card => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen">
      {/* Add animations through Tailwind CSS instead */}
      <style>
        {`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fadeIn 0.6s ease-out forwards;
        }

        .blog-card {
          opacity: 0;
        }

        .blog-card.visible {
          opacity: 1;
        }
        `}
      </style>
      <div>
        <Navbar />
        
        {/* Hero Section */}
        <section className="pt-20 pb-16 bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 text-black">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
            <h1 className="font-serif text-4xl md:text-6xl font-bold mb-6">
              Luxury Fleet Showcase
            </h1>
            <p className="text-lg md:text-xl text-black/80 max-w-3xl mx-auto">
              Discover our exclusive collection of premium vehicles - from elegant sedans to powerful SUVs
            </p>
          </div>
        </section>

        {/* Blog Posts Section */}
        <section className="py-20 bg-gradient-to-br from-yellow-300 via-yellow-400 to-yellow-500">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogPosts.map((post, index) => (
                <Card 
                  key={post.id}
                  data-card-id={post.id}
                  className={`blog-card group cursor-pointer border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-white/95 backdrop-blur-sm ${
                    visibleCards.has(post.id) ? `visible ${post.animationClass}` : ''
                  }`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardContent className="p-0">
                    {/* Blog Image */}
                    <div className="relative overflow-hidden rounded-t-lg">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-48 object-cover transition-all duration-300 group-hover:scale-105"
                      />
                      <div className="absolute top-4 left-4">
                        <span className="bg-black text-yellow-400 px-3 py-1 rounded-full text-sm font-bold">
                          {post.category}
                        </span>
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                    
                    {/* Blog Content */}
                    <div className="p-6">
                      <h3 className="font-serif text-xl font-bold text-black mb-3 group-hover:text-yellow-600 transition-colors duration-300">
                        {post.title}
                      </h3>
                      
                      <p className="text-gray-700 mb-4 leading-relaxed">
                        {post.excerpt}
                      </p>
                      
                      {/* Meta Information */}
                      <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                        <span className="flex items-center">
                          <i className="far fa-calendar mr-2 text-yellow-600"></i>
                          {post.date}
                        </span>
                        <span className="flex items-center">
                          <i className="far fa-clock mr-1 text-yellow-600"></i>
                          {post.readTime}
                        </span>
                      </div>
                      
                      {/* Read More Button */}
                      <div className="mt-4">
                        <a 
                          href={`/blog/${post.id === 1 ? 'lincoln-continental-sedan' : post.id === 2 ? 'lincoln-mkt-sedan' : post.id === 3 ? 'mercedes-benz-s550' : post.id === 4 ? 'cadillac-escalade-suv' : '#'}`}
                          className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-black font-bold py-2 px-4 rounded-full hover:from-yellow-500 hover:to-yellow-700 transition-all duration-300 flex items-center inline-flex"
                        >
                          Explore Vehicle
                          <i className="fas fa-arrow-right ml-2"></i>
                        </a>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter Section */}
        <section className="py-20 bg-gradient-to-r from-black via-gray-900 to-black text-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">
              Stay Updated on Our Fleet
            </h2>
            <p className="text-lg text-gray-300 mb-8">
              Subscribe to get the latest updates on new vehicles, special offers, and exclusive fleet features.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg bg-white text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition-all duration-300"
              />
              <button className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-black font-bold py-3 px-6 rounded-lg hover:from-yellow-500 hover:to-yellow-700 transition-all duration-300 whitespace-nowrap">
                <i className="fas fa-envelope mr-2"></i>
                Subscribe
              </button>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </div>
  );
}
