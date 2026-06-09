export interface Article {
  id: string;
  category: string;
  title: string;
  description: string;
  longDescription: string;
  content: string[];
  imageUrl: string;
  photographer: string;
  cameraSettings: {
    camera: string;
    lens: string;
    shutterSpeed: string;
    aperture: string;
    iso: string;
    location: string;
  };
  publishDate: string;
}

export interface StoreItem {
  id: string;
  category: string;
  title: string;
  price: string;
  numericPrice: number;
  description: string;
  imageUrl?: string;
  hasCustomIcon?: boolean;
  iconName?: string;
  specs: string[];
}

export interface CartItem {
  item: StoreItem;
  quantity: number;
  selectedOption?: string;
}

export type TabType = 'explore' | 'stories' | 'shop' | 'profile';
