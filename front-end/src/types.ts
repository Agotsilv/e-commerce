export type Product = {
  id: string;
  name: string;
  code?: string;
  price: number;
  imageUrl?: string;
  stock?: number;
};

export type CartItem = {
  id: string;
  productId: string;
  product: Product;
  quantity: number;
};
