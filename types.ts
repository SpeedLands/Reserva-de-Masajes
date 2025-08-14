
export interface Service {
  id: string;
  name: string;
  description: string;
  duration: number; // in minutes
  price: number; // in USD
}

export interface BookingDetails {
  name: string;
  email: string;
  phone: string;
  service: Service;
  date: string;
  time: string;
}
