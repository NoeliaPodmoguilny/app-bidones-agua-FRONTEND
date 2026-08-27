import { Stack, useRouter } from "expo-router";
import { Alert, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useAuth } from "@/contexts/AuthContext";
import { Colors } from "@/utils/constants";

export default function DeliveryLayout() {
  const { logout } = useAuth();
  const router = useRouter();

  const handleLogout = () => {
    Alert.alert("Cerrar sesion", "Estas seguro de que deseas cerrar sesion?", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Cerrar sesion",
        style: "destructive",
        onPress: async () => {
          try {
            await logout();
            router.replace("/(auth)/login");
          } catch {
            Alert.alert("Error", "No pudimos cerrar sesion");
          }
        },
      },
    ]);
  };

  // Agrupamos las acciones del header en un componente
  const HeaderActions = () => (
    <>
      <TouchableOpacity
        onPress={() => router.push("/(delivery)/change-password")}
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
        headerStyle: { backgroundColor: Colors.primary },
        headerTintColor: "white",
        headerTitleStyle: { fontWeight: "bold" },
        // Ya no ponemos headerRight aquí para que no sea global
      }}
    >
      <Stack.Screen 
        name="orders" 
        options={{ 
          title: "Pedidos",
          headerRight: () => <HeaderActions />,
        }} 
      />
      <Stack.Screen 
        name="clients" 
        options={{ 
          title: "Nuevo Cliente" 
        }} 
      />
      <Stack.Screen
        name="change-password"
        options={{ 
          title: "Cambiar Contraseña" 
        }}
      />
    </Stack>
  );
}