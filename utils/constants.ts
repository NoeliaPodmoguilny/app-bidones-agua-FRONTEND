
// Color Palette - Sirena Agua Envasada
export const Colors = {
  primary: "#0078C8",
  secondary: "#28B8F0",
  accent: "#E84D8A",
  light: "#EAF8FF",
  dark: "#064B86",
  neutral: {
    50: "#F8FCFF",
    100: "#EAF4FA",
    200: "#D7E8F3",
    300: "#B9D7E8",
    400: "#7FAEC9",
    500: "#5B8EAA",
    600: "#416F8A",
    700: "#2F5870",
    800: "#1E3D53",
    900: "#102A3A",
  },
  status: {
    pending: "#F4A51C",
    accepted: "#1FA97A",
    rejected: "#E84D8A",
    warning: "#F06B3A",
  },
};

// Order limits
export const ORDER_LIMITS = {
  minQuantity: 1,
  maxQuantity: 50,
  minAddress: 5,
  maxAddress: 200,
};

// Notification renewal time (23:00 UTC)
export const RENEWAL_TIME = {
  hours: 23,
  minutes: 0,
  seconds: 0,
};

// Storage keys
export const STORAGE_KEYS = {
  userSession: "auth_user_session",
  userToken: "auth_user_token",
  pushToken: "device_push_token",
};

// API endpoints 
export const API_BASE_URL = process.env.EXPO_PUBLIC_API_BASE_URL;
export const EXPO_PROJECT_ID = process.env.EXPO_PUBLIC_EAS_PROJECT_ID;
export const API_ENDPOINTS = {
  login: "/auth/login",
  registerAdmin: "/admin/newAdmin1",
  myOrders: "/orders/me",
  orders: "/orders",
  adminOrdersToday: "/admin/orders/today",
  adminReportOrders: "/admin/report/orders",
  adminReportClientes: "/admin/report/clientes",
  adminReportRepartidores: "/admin/report/repartidores",
  adminRepartidores: "/admin/repartidores",
  repartidorClientes: "/repartidor/clientes",
  repartidorOrders: "/repartidor/orders",
  myNotifications: "/notifications/me",
  notifications: "/notifications",
  readAllNotifications: "/notifications/read-all",
  pushToken: "/users/me/push-token",
  changePassword: "/users/me/password",
};
