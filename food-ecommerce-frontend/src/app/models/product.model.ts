export interface Category {
  id: number;
  name: string;
  description?: string;
  products?: any[];
}

export interface Product {
  id?: number; // Optional for new products
  name: string;
  description: string;
  price: number;
  stockQuantity: number; // Replace available with stockQuantity
  imageUrl?: string; // Optional, matches backend
  categoryName?: string; // Add this to match the API response
  category?: Category | null; // Keep this optional if you might use it later, or remove it
}