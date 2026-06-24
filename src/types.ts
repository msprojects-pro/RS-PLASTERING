export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  location: string;
  rating: number;
  text: string;
  date: string;
}

export interface QuoteRequest {
  name: string;
  phone: string;
  email: string;
  service: string;
  message: string;
  location: string;
}
