import { ApiError, apiRequest } from "@/lib/api";
import { API_ENDPOINTS } from "@/utils/constants";
import type { AdminOrder, AdminReportFilters, Order } from "@/types";

export async function getMyOrders() {
  try {
    const orders = await apiRequest<Order[] | null>(API_ENDPOINTS.myOrders);
    return Array.isArray(orders) ? orders : [];
  } catch (error) {
    if (
      error instanceof ApiError &&
      (error.status === 404 || error.status === 500)
    ) {
      return [];
    }

    throw error;
  }
}

export function createOrder(quantity: number, address: string) {
  return apiRequest<Order>(API_ENDPOINTS.orders, {
    method: "POST",
    body: { quantity, address },
  });
}

export function deleteOrder(orderId: number | string) {
  return apiRequest<void>(`${API_ENDPOINTS.orders}/${orderId}`, {
    method: "DELETE",
  });
}

export function getTodayOrdersForAdmin() {
  return apiRequest<AdminOrder[]>(API_ENDPOINTS.adminOrdersToday);
}

export function getAdminReportOrders(filters: AdminReportFilters = {}) {
  const params = new URLSearchParams();

  if (filters.status && filters.status !== "TODOS") {
    params.set("status", filters.status);
  }
  if (filters.clienteName) {
    params.set("clienteName", filters.clienteName);
  }
  if (filters.repartidorName) {
    params.set("repartidorName", filters.repartidorName);
  }
  if (filters.dateFrom) {
    params.set("dateFrom", filters.dateFrom);
  }
  if (filters.dateTo) {
    params.set("dateTo", filters.dateTo);
  }

  const query = params.toString();
  return apiRequest<AdminOrder[]>(
    `${API_ENDPOINTS.adminReportOrders}${query ? `?${query}` : ""}`
  );
}

export function getOrdersForRepartidor() {
  return apiRequest<AdminOrder[]>(API_ENDPOINTS.repartidorOrders);
}

export function deliverRepartidorOrder(orderId: number | string) {
  return apiRequest<Order>(`${API_ENDPOINTS.repartidorOrders}/${orderId}/deliver`, {
    method: "PATCH",
  });
}

export function rejectRepartidorOrder(
  orderId: number | string,
  rejectionReason: string
) {
  return apiRequest<Order>(`${API_ENDPOINTS.repartidorOrders}/${orderId}/reject`, {
    method: "PATCH",
    body: { rejectionReason },
  });
}
