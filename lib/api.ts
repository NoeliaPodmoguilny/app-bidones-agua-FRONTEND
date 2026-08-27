import AsyncStorage from "@react-native-async-storage/async-storage";
import { API_BASE_URL, STORAGE_KEYS } from "@/utils/constants";

type ApiOptions = {
  method?: "GET" | "POST" | "PATCH" | "DELETE";
  body?: unknown;
  auth?: boolean;
};


export class ApiError extends Error {
  status: number;
  data: unknown;

  constructor(message: string, status: number, data: unknown) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.data = data;
  }
}

function buildAuthorizationHeader(jwt: string) {
  const trimmedJwt = jwt.trim();
  return trimmedJwt.startsWith("Bearer ") ? trimmedJwt : `Bearer ${trimmedJwt}`;
}

export async function apiRequest<T>(
  endpoint: string,
  { method = "GET", body, auth = true }: ApiOptions = {}
): Promise<T> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  if (auth) {
    const jwt = await AsyncStorage.getItem(STORAGE_KEYS.userToken);

    if (!jwt) {
      throw new Error("No hay una sesion activa. Inicia sesion nuevamente.");
    }

    headers.Authorization = buildAuthorizationHeader(jwt);
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
  });

  const text = await response.text();
  // const data = text ? JSON.parse(text) : null;

let data = null;

try {
  data = text ? JSON.parse(text) : null;
} catch {
  data = text;
}
  if (!response.ok) {
    throw new ApiError(
      data?.message || "No se pudo completar la operacion",
      response.status,
      data
    );
  }

  return data as T;
}
