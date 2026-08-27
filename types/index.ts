// User types
export type UserType = "CLIENTE" | "REPARTIDOR" | "ADMIN";

export interface User {
  id?: number;
  userType: UserType;
  name?: string;
  identifier: string;
  
  repartidor?: {
    id?: number;
    name?: string;
    identifier: string;
  } | null;
  
  adminId?: number; 
}

export interface AuthResponse {
  user: User;
  message: string;
  jwt: string;
  status: boolean;
}

// Order types
export type OrderStatus =
  | "PENDIENTE"
  | "ENTREGADO"
  | "RECHAZADO"
  | "pending"
  | "delivered"
  | "rejected";

export interface Order {
  id: number;
  user?: User;
  status: OrderStatus;
  quantity: number;
  address: string;
  rejectionReason?: string;
  createdAt: string;
}

export interface RepartidorOrder {
  id: number;
  status: OrderStatus;
  quantity: number;
  address: string;
  rejectionReason?: string;
  createdAt: string;

  clienteName?: string;
  clientIdentifier?: string;
  
  user?: User; 
}

export interface AdminOrder {
  id: number;
  status: OrderStatus;
  quantity: number;
  address: string;
  rejectionReason?: string;
  createdAt: string;

  clienteName?: string;
  repartidorName?: string;
}
export interface AdminReportFilters {
  status?: OrderStatus | "TODOS";
  clienteName?: string;
  repartidorName?: string;
  dateFrom?: string;
  dateTo?: string;
}

// Notification types
export type NotificationType = "ORDEN_PENDIENTE" | "ORDEN_ENTREGADA" | "ORDEN_RECHAZADA";

export interface Notification {
  id: number;
  userId: string;
  type: NotificationType;
  orderId?: number;
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
}

// Auth context
export interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isSignedIn: boolean;
  login: (identifier: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}
