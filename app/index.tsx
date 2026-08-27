import { useAuth } from "@/contexts/AuthContext";
import { Redirect } from "expo-router";
import { ActivityIndicator, View } from "react-native";
import { Colors } from "@/utils/constants";

export default function Index() {
  const { isLoading, isSignedIn, user } = useAuth();

  if (isLoading) {
    return (
      <View className="flex-1 items-center justify-center" style={{ backgroundColor: Colors.light }}>
        <ActivityIndicator size="large" color={Colors.primary} />
      </View>
    );
  }

  if (!isSignedIn) {
    return <Redirect href="/(auth)/login" />;
  }

  if (user?.userType === "ADMIN") {
    return <Redirect href="/(admin)/dashboard" />;
  }

  if (user?.userType === "REPARTIDOR") {
    return <Redirect href="/(delivery)/orders" />;
  }

  return <Redirect href="/(client)/orders" />;
}
