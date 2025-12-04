export interface CoffeeItem {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
}

export enum ViewState {
  POSTER = 'POSTER',
  MENU = 'MENU',
  NFC_TOOL = 'NFC_TOOL'
}

export interface AiRecommendation {
  name: string;
  description: string;
  tagline: string;
}