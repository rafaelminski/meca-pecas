// ─── User Types ─────────────────────────────────────────────────────────────

export type UserRole = "ADMIN" | "CLIENTE_B2C" | "PARCEIRO_B2B";

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  phone?: string;
  company?: string;
  cnpj?: string;
}

// ─── Product Types ──────────────────────────────────────────────────────────

export interface Product {
  id: string;
  partNumber: string;
  name: string;
  popularNames: string[];
  description?: string;
  category: string;
  brand: string;
  vehicleModel?: string;
  priceB2C: number;
  priceB2B: number;
  stock: number;
  reservedStock: number;
  isPreOrder: boolean;
  isActive: boolean;
  imageUrl?: string;
  weight?: number;
}

// ─── Order Types ────────────────────────────────────────────────────────────

export type OrderStatus =
  | "PENDENTE"
  | "CONFIRMADO"
  | "SEPARANDO"
  | "PRONTO_RETIRADA"
  | "ENVIADO"
  | "ENTREGUE"
  | "CANCELADO";

export type DeliveryMethod = "RETIRADA_LOCAL" | "ENTREGA";

export interface Order {
  id: string;
  userId: string;
  status: OrderStatus;
  deliveryMethod: DeliveryMethod;
  totalAmount: number;
  notes?: string;
  items: OrderItem[];
  createdAt: Date;
}

export interface OrderItem {
  id: string;
  orderId: string;
  productId: string;
  product: Product;
  quantity: number;
  unitPrice: number;
}

// ─── Cart Types ─────────────────────────────────────────────────────────────

export interface CartItem {
  product: Product;
  quantity: number;
}
