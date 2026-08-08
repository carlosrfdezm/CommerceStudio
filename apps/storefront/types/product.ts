export interface ProductImage {
  id: string;
  url: string;
  alt: string;
}

export interface ProductCategory {
  id: string;
  name: string;
  slug: string;
}

export interface ProductBrand {
  id: string;
  name: string;
  slug: string;
  logo?: string;
}

export interface ProductVariant {
  id: string;
  name: string;
  value: string;
}

export interface ProductReview {
  id: string;
  author: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  sku: string;

  description: string;
  shortDescription: string;

  price: number;
  compareAtPrice?: number;

  stock: number;

  active: boolean;
  featured: boolean;

  category: ProductCategory;
  brand: ProductBrand;

  images: ProductImage[];

  variants?: ProductVariant[];

  reviews?: ProductReview[];

  createdAt: string;
  updatedAt: string;
}