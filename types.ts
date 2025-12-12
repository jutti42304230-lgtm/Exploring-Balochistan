export interface Destination {
  id: string;
  name: string;
  description: string;
  category: 'Mountain' | 'Beach' | 'Landmark' | 'City';
  imageUrl: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}