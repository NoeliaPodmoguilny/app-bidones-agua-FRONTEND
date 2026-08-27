import { apiRequest } from "@/lib/api";
import { API_ENDPOINTS } from "@/utils/constants";

export function changeMyPassword(
  currentPassword: string,
  newPassword: string
) {
  return apiRequest<void>(API_ENDPOINTS.changePassword, {
    method: "PATCH",
    body: { currentPassword, newPassword },
  });
}
