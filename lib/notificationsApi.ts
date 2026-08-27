import { apiRequest } from "@/lib/api";
import { API_ENDPOINTS } from "@/utils/constants";
import type { Notification } from "@/types";

export function getMyNotifications() {
  return apiRequest<Notification[]>(API_ENDPOINTS.myNotifications);
}

export function markAllNotificationsAsRead() {
  return apiRequest<void>(API_ENDPOINTS.readAllNotifications, {
    method: "PATCH",
  });
}

export function markNotificationAsRead(notificationId: number | string) {
  return apiRequest<void>(`${API_ENDPOINTS.notifications}/${notificationId}/read`, {
    method: "PATCH",
  });
}
