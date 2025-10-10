

export interface TeamMember {
  id: string;
  name: string;
  titleId: string;
  bioId: string;
  image: string;
}

export interface Product {
  id: string;
  nameId: string;
  descriptionId: string;
  price: number;
  image: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Visit {
  id: string;
  date: string;
  stylistId: string;
  serviceIds: string[];
}

export interface Purchase {
  orderId: string;
  date: string;
  items: {
    productId: string;
    quantity: number;
    price: number;
  }[];
  total: number;
}

export interface ChatAction {
  label: string;
  type: 'try-style' | 'book-appointment';
  payload?: any;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text?: string;
  imageUrl?: string;
  actions?: ChatAction[];
  isLoading?: boolean;
}

export interface AdminSettings {
  geminiApiKey: string | null;
  openaiApiKey: string | null;
  virtualTryOnProvider: 'gemini' | 'openai';
  chatProvider: 'gemini' | 'openai';
}