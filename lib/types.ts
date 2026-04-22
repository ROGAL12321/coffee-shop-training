export type Currency = "PLN";

export type Product = {
  id: number;
  name: string;
  description_html: string;
  price_cents: number;
  currency: Currency;
  image_url: string | null;
  created_at: string;
};

export type CartItem = {
  productId: number;
  qty: number;
};

export type CheckoutInput = {
  cartId: string;
  email: string;
};

export type CheckoutResult = {
  orderId: string;
  total_cents: number;
  currency: Currency;
};
