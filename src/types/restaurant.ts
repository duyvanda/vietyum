export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image?: string;
}

export interface Restaurant {
  id: string;
  name: string;
  description: string;
  image: string;
  rating: number;
  priceLevel: string;
  tags: string[];
  location: string;
  address: string;
  hours: string;
  menu: MenuItem[];
}
