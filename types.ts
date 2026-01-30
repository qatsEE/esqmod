export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: 'diver' | 'chronograph' | 'dress' | 'field';
  description: string;
  specs: {
    movement: string;
    caseSize: string;
    crystal: string;
    waterResistance: string;
  };
}

export interface CartItem extends Product {
  quantity: number;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}

export enum ViewState {
  HOME = 'HOME',
  SHOP = 'SHOP',
  BUILDER = 'BUILDER',
  ABOUT = 'ABOUT',
  CART = 'CART'
}