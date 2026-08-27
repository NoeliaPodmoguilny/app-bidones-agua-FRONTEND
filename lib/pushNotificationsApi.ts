import { apiRequest } from "@/lib/api";
import { API_ENDPOINTS } from "@/utils/constants";

export function updateMyPushToken(pushToken: string) {
  return apiRequest<void>(API_ENDPOINTS.pushToken, {
    method: "PATCH",
    body: { pushToken },
  });
}
