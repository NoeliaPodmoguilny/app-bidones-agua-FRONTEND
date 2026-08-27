import { Stack } from "expo-router";
import { Colors } from "@/utils/constants";

export default function AdminLayout() {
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
        name="login"
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="dashboard"
        options={{
          title: "Panel Admin",
        }}
      />
      <Stack.Screen
        name="create-repartidor"
        options={{
          title: "Nuevo Repartidor",
        }}
      />
    </Stack>
  );
}
