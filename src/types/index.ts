export type UserRole = 'admin' | 'team' | 'customer';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  company?: string;
  createdAt: string;
  isActive: boolean;
}

export type OrderStatus = 'processing' | 'printing' | 'delivered' | 'hold' | 'cancelled';

export interface Order {
  id: string;
  customerId: string;
  customerName: string;
  customerEmail: string;
  product: string;
  quantity: number;
  remarks?: string;
  fileUrl?: string;
  status: OrderStatus;
  createdAt: string;
  updatedAt: string;
  deliveredAt?: string;
}

export interface MonthlyStats {
  totalOrders: number;
  deliveredOrders: number;
  pendingOrders: number;
  cancelledOrders: number;
  month: string;
  year: number;
}