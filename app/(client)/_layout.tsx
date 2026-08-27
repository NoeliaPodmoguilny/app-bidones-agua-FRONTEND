import { Stack, useRouter } from "expo-router";
import { Colors } from "@/utils/constants";
import { TouchableOpacity, Alert } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useAuth } from "@/contexts/AuthContext";

export default function ClientLayout() {
  const { logout } = useAuth();
  const router = useRouter();

  const handleLogout = () => {
    Alert.alert(
      "Cerrar sesión",
      "¿Estás seguro de que deseas cerrar sesión?",
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Cerrar sesión",
          style: "destructive",
          onPress: async () => {
            try {
              await logout();
              router.replace("/(auth)/login");
            } catch {
              Alert.alert("Error", "No pudimos cerrar sesión");
            }
          },
        },
      ]
    );
  };

  const HeaderActions = () => (
    <>
      <TouchableOpacity
        onPress={() => router.push("/(client)/change-password")}
        style={{ marginRight: 16 }}
      >
        <Ionicons name="key" size={22} color="white" />
      </TouchableOpacity>
      <TouchableOpacity onPress={handleLogout} style={{ marginRight: 16 }}>
        <Ionicons name="log-out" size={24} color="white" />
      </TouchableOpacity>
    </>
  );

  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: Colors.primary,
        },
        headerTintColor: "white",
        headerTitleStyle: {
          fontWeight: "bold",
        },
      }}
    >
      <Stack.Screen
        name="orders"
        options={{
          title: "Mis Pedidos",
          headerRight: () => <HeaderActions />, 
        }}
      />
      <Stack.Screen
        name="create-order"
        options={{
          title: "Nuevo Pedido",
        }}
      />
      <Stack.Screen
        name="notifications"
        options={{
          title: "Notificaciones",
        }}
      />
      <Stack.Screen
        name="change-password"
        options={{
          title: "Cambiar Contraseña",
        }}
      />
    </Stack>
  );
}