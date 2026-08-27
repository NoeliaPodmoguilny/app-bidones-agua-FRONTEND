import { apiRequest } from "@/lib/api";
import { API_ENDPOINTS } from "@/utils/constants";
import type { User } from "@/types";

export type CreateManagedUserRequest = {
  name: string;
  identifier: string;
  password: string;
};

export function createRepartidor(request: CreateManagedUserRequest) {
  return apiRequest<User>(API_ENDPOINTS.adminRepartidores, {
    method: "POST",
    body: request,
  });
}

export function createCliente(request: CreateManagedUserRequest) {
  return apiRequest<User>(API_ENDPOINTS.repartidorClientes, {
    method: "POST",
    body: request,
  });
}

export function getAdminReportClientes() {
  return apiRequest<User[]>(API_ENDPOINTS.adminReportClientes);
}

export function getAdminReportRepartidores() {
  return apiRequest<User[]>(API_ENDPOINTS.adminReportRepartidores);
}
