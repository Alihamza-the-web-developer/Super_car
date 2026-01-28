export interface Customer {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
}

export interface Car {
  id: string;
  name: string;
  type: string;
  passengers: number;
  price: number;
  image: string;
}

export interface Tour {
  id: string;
  name: string;
  type: string;
  duration: string;
  price: number;
  image: string;
}

export interface Event {
  id: string;
  name: string;
  type: string;
  price: number;
  image: string;
  description?: string;
  duration?: string;
  vehicles?: string[];
  features?: string[];
}

export interface BaseBookingData {
  service?: string;
  date?: string;
  time?: string;
  customer?: Customer;
  totalPrice?: number;
  basePrice?: number;
}

export interface AirportTransferBookingData extends BaseBookingData {
  car?: Car;
  pickup?: string;
  destination?: string;
  airportFee?: number;
  serviceCharge?: number;
}

export interface CityTourBookingData extends BaseBookingData {
  tour?: Tour;
  guests?: number;
  guideFee?: number;
  serviceFee?: number;
  specialRequests?: string;
}

export interface EventHireBookingData extends BaseBookingData {
  event?: Event;
  venue?: string;
  duration?: number;
  guests?: number;
  serviceFee?: number;
  luxuryTax?: number;
  specialRequests?: string;
}

export type BookingData = AirportTransferBookingData | CityTourBookingData | EventHireBookingData;

export interface Vehicle {
  id: string;
  name: string;
  subtitle: string;
  tagline: string;
  type: string;
  year: number;
  passengers: number;
  price: number;
  description: string;
  features: {
    icon: string;
    title: string;
    description: string;
  }[];
  specifications: {
    [key: string]: string | number;
  };
  gallery: {
    exterior: string[];
    interior: string[];
  };
}

export interface MessageDetails {
  id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  timestamp: string;
}
