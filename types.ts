export interface Product {
  id: number;
  name: string;
  category: 'Bikes' | 'Parts' | 'Accessories';
  price: number;
  image: string;
  rating: number;
  description: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  isThinking?: boolean;
}

export enum AspectRatio {
  Square = "1:1",
  Portrait34 = "3:4",
  Portrait43 = "4:3",
  Portrait916 = "9:16",
  Landscape169 = "16:9",
  Landscape219 = "21:9"
}

export enum ImageSize {
  Size1K = "1K",
  Size2K = "2K",
  Size4K = "4K"
}

export interface AiResponse {
    text?: string;
    image?: string;
}

export interface BikeConfig {
  type: 'Road' | 'MTB' | 'Urban';
  color: string;
  wheels: string;
  drivetrain: string;
  accessories: string[];
}

export interface RecommendedProduct extends Product {
  matchReason: string;
}