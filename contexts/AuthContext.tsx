import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useContext, useEffect, useState } from "react";
import { API_BASE_URL, API_ENDPOINTS, STORAGE_KEYS } from "@/utils/constants";
import { registerForPushNotificationsAsync } from "@/lib/pushNotifications";
import { updateMyPushToken } from "@/lib/pushNotificationsApi";
import type { AuthContextType, AuthResponse, User } from "@/types";

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const bootstrapAsync = async () => {
      try {
        const sessionString = await AsyncStorage.getItem(
          STORAGE_KEYS.userSession
        );
        const jwt = await AsyncStorage.getItem(STORAGE_KEYS.userToken);

        if (sessionString && jwt) {
          setUser(JSON.parse(sessionString));
        }
      } catch (error) {
        console.error("Error al restaurar la sesion:", error);
      } finally {
        setIsLoading(false);
      }
    };

    bootstrapAsync();
  }, []);

  useEffect(() => {
    if (!user) return;

    const registerDevicePushToken = async () => {
      try {
        const pushToken = await registerForPushNotificationsAsync();

        if (pushToken) {
          await updateMyPushToken(pushToken);
        }
      } catch (error) {
        console.error("Error al registrar push token:", error);
      }
    };

    registerDevicePushToken();
  }, [user]);

  const persistAuthSession = async (authData: AuthResponse) => {
    if (!authData.status) {
      throw new Error(authData.message || "No se pudo iniciar sesion");
    }

    await AsyncStorage.setItem(STORAGE_KEYS.userToken, authData.jwt);
    await AsyncStorage.setItem(
      STORAGE_KEYS.userSession,
      JSON.stringify(authData.user)
    );

    setUser(authData.user);
  };

  const login = async (identifier: string, password: string) => {
    try {
      const response = await fetch(`${API_BASE_URL}${API_ENDPOINTS.login}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier, password }),
      });

      const data: AuthResponse = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Credenciales incorrectas");
      }

      await persistAuthSession(data);
    } catch (error) {
      console.error("Login error:", error);
      throw error;
    }
  };

  const logout = async () => {
    try {
      await AsyncStorage.removeItem(STORAGE_KEYS.userSession);
      await AsyncStorage.removeItem(STORAGE_KEYS.userToken);
      await AsyncStorage.removeItem(STORAGE_KEYS.pushToken);
      setUser(null);
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  const value: AuthContextType = {
    user,
    isLoading,
    isSignedIn: user !== null,
    login,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
  );
}

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth debe ser usado dentro de un AuthProvider");
  }
  return context;
}
