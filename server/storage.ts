import { 
  type User, 
  type InsertUser,
  type Vehicle,
  type InsertVehicle,
  type Service,
  type InsertService,
  type Testimonial,
  type InsertTestimonial,
  type Booking,
  type InsertBooking
} from "../shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Vehicles
  getAllVehicles(): Promise<Vehicle[]>;
  getVehicle(id: string): Promise<Vehicle | undefined>;
  createVehicle(vehicle: InsertVehicle): Promise<Vehicle>;
  
  // Services
  getAllServices(): Promise<Service[]>;
  getService(id: string): Promise<Service | undefined>;
  createService(service: InsertService): Promise<Service>;
  
  // Testimonials
  getAllTestimonials(): Promise<Testimonial[]>;
  createTestimonial(testimonial: InsertTestimonial): Promise<Testimonial>;
  
  // Bookings
  getAllBookings(): Promise<Booking[]>;
  createBooking(booking: InsertBooking): Promise<Booking>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private vehicles: Map<string, Vehicle>;
  private services: Map<string, Service>;
  private testimonials: Map<string, Testimonial>;
  private bookings: Map<string, Booking>;

  constructor() {
    this.users = new Map();
    this.vehicles = new Map();
    this.services = new Map();
    this.testimonials = new Map();
    this.bookings = new Map();
    
    // Initialize with sample data
    this.initializeData();
  }

  private async initializeData() {
    // Initialize services
    const services = [
      {
        name: "Airport Transfer",
        description: "Seamless luxury transportation to and from the airport with professional chauffeur service and premium vehicles.",
        price: "150.00",
        icon: "fas fa-car-side"
      },
      {
        name: "City Tour", 
        description: "Explore the city in style with our curated luxury tours featuring the finest vehicles and knowledgeable guides.",
        price: "200.00",
        icon: "fas fa-route"
      },
      {
        name: "Event Hire",
        description: "Make your special events unforgettable with our exclusive fleet of luxury vehicles and professional service.",
        price: "300.00", 
        icon: "fas fa-crown"
      }
    ];

    for (const service of services) {
      await this.createService(service);
    }

    // Initialize vehicles - Black Luxury Sedans Only (Mercedes & Audi)
    // out put ve h const serive  hicles in random order 
    // out for this 
    // serice out of this const vehic =  this ) 
    // icles in random order share fas fa this wserver 
    const vehicles = [
      {
        name: "Mercedes-Benz S-Class",
        brand: "Mercedes-Benz", 
        model: "S-Class",
        year: 2024,
        type: "Black Sedan",
        passengers: 4,
        image: "/icons/mer-c.webp",
        dailyRate: "800.00",
        available: true,
        description: "Sophisticated black Mercedes sedan with cutting-edge technology, premium black leather interior, and supreme comfort for executive transportation."
      },
      {
        name: "Mercedes-Benz E-Class",
        brand: "Mercedes-Benz",
        model: "E-Class", 
        year: 2024,
        type: "Black Sedan",
        passengers: 4,
        image: "/icons/mer-c.webp",
        dailyRate: "650.00",
        available: true,
        description: "Elegant black Mercedes E-Class sedan featuring advanced safety systems, luxurious black interior, and refined performance for premium transportation."
      },
      {
        name: "Audi A8",
        brand: "Audi",
        model: "A8",
        year: 2024,
        type: "Black Sedan",
        passengers: 4,
        image: "https://images.unsplash.com/photo-1609521263047-f8f205293f24?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
        dailyRate: "750.00",
        available: true,
        description: "Premium black Audi A8 sedan with Quattro all-wheel drive, sophisticated black leather interior, and cutting-edge technology for luxury transportation."
      },
      {
        name: "Audi A6",
        brand: "Audi",
        model: "A6",
        year: 2024,
        type: "Black Sedan",
        passengers: 4,
        image: "https://images.unsplash.com/photo-1621135802920-133df287f89c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
        dailyRate: "600.00",
        available: true,
        description: "Sleek black Audi A6 sedan combining performance and luxury with premium black interior, advanced driver assistance, and exceptional comfort."
      },
      {
        name: "BMW 7 Series",
        brand: "BMW",
        model: "7 Series",
        year: 2024,
        type: "Black Sedan",
        passengers: 4,
        image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
        dailyRate: "850.00",
        available: true,
        description: "Luxurious black BMW 7 Series sedan with executive-level comfort, advanced technology, premium black leather interior, and superior performance for prestigious transportation."
      },
      {
        name: "Mercedes-Benz C-Class",
        brand: "Mercedes-Benz",
        model: "C-Class",
        year: 2024,
        type: "Black Sedan",
        passengers: 4,
        image: "/icons/mer-c.webp",
        dailyRate: "550.00",
        available: true,
        description: "Compact luxury black Mercedes C-Class sedan featuring sporty design, premium black interior, advanced safety features, and refined performance for sophisticated city driving."
      }
    ];

    for (const vehicle of vehicles) {
      await this.createVehicle(vehicle);
    }

    // Initialize testimonials
    // this for const vehic 
    // this descript compat i ros my 
    //  this await this/ vehicle osi ros  this vehic of const  this ii will 
    const testimonials = [
      {
        authorName: "Jennifer M.",
        authorImage: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=387&q=80",
        quote: "Absolutely loved the experience with Elite Luxury Rentals. The service was top-notch and the vehicle was stunning. Every detail was perfect, from the immaculate condition of the Rolls-Royce to the professional demeanor of the chauffeur.",
        rating: 5
      },
      {
        authorName: "Michael R.",
        authorImage: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=387&q=80",
        quote: "Smoothest ride I've ever had! The chauffeur was professional, and the Mercedes was pristine. Elite Luxury Rentals exceeded all my expectations. Highly recommend for anyone seeking premium transportation.",
        rating: 5
      },
      {
        authorName: "Sophia L.",
        authorImage: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=387&q=80",
        quote: "Elite Luxury Rentals truly sets the bar high for luxury transportation services. I felt like a VIP throughout the entire experience. The Bentley was immaculate and the service was exceptional.",
        rating: 5
      }
    ];

    for (const testimonial of testimonials) {
      await this.createTestimonial(testimonial);
    }
  }

  // User methods this working for const user testim 
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  // Vehicle methods
  async getAllVehicles(): Promise<Vehicle[]> {
    return Array.from(this.vehicles.values());
  }

  async getVehicle(id: string): Promise<Vehicle | undefined> {
    return this.vehicles.get(id);
  }

  async createVehicle(insertVehicle: InsertVehicle): Promise<Vehicle> {
    const id = randomUUID();
    const vehicle: Vehicle = { ...insertVehicle, id };
    this.vehicles.set(id, vehicle);
    return vehicle;
  }

  // Service methods
  async getAllServices(): Promise<Service[]> {
    return Array.from(this.services.values());
  }

  async getService(id: string): Promise<Service | undefined> {
    return this.services.get(id);
  }

  async createService(insertService: InsertService): Promise<Service> {
    const id = randomUUID();
    const service: Service = { ...insertService, id };
    this.services.set(id, service);
    return service;
  }

  // Testimonial methods
  async getAllTestimonials(): Promise<Testimonial[]> {
    return Array.from(this.testimonials.values());
  }

  async createTestimonial(insertTestimonial: InsertTestimonial): Promise<Testimonial> {
    const id = randomUUID();
    const testimonial: Testimonial = { ...insertTestimonial, id };
    this.testimonials.set(id, testimonial);
    return testimonial;
  }

  // Booking methods
  async getAllBookings(): Promise<Booking[]> {
    return Array.from(this.bookings.values());
  }

  async createBooking(insertBooking: InsertBooking): Promise<Booking> {
    const id = randomUUID();
    const booking: Booking = { ...insertBooking, id };
    this.bookings.set(id, booking);
    return booking;
  }
}

export const storage = new MemStorage();
