export interface OrderItemRequest {
  product: number;
  quantity: number;
}

export interface OrderCreateRequest {
  customer?: number | null;
  status?: 'PENDING' | 'COMPLETED' | 'CANCELLED';
  item: OrderItemRequest[];
}

export interface OrderItemResponse {
  id: number;
  product_id: number;
  quantity: number;
  subtotal: string;
}

export interface OrderResponse {
  order_id: string;
  user_id: string;
  customer_id: number | null;
  status: 'PENDING' | 'COMPLETED' | 'CANCELLED';
  total_price: string;
  items: OrderItemResponse[];
}

export interface OrderListResponse {
  total: number;
  orders: OrderResponse[];
}
