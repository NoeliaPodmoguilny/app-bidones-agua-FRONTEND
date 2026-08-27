import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  ActivityIndicator,
  Image,
} from "react-native";
import { useRouter } from "expo-router";
import { useAuth } from "@/contexts/AuthContext";
import { Colors } from "@/utils/constants";
import { Ionicons } from "@expo/vector-icons";

export default function LoginScreen() {
  const router = useRouter();
  const { login, user, isLoading } = useAuth();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleLogin = async () => {
    if (!identifier || !password) {
      Alert.alert("Error", "Por favor completa todos los campos");
      return;
    }

    setIsSubmitting(true);
    try {
      await login(identifier, password);
    } catch (error) {
      Alert.alert(
        "Error de inicio de sesion",
        error instanceof Error ? error.message : "Intenta nuevamente"
      );
      setIsSubmitting(false);
    }
  };

  React.useEffect(() => {
    if (user && isSubmitting) {
      setIsSubmitting(false);

      if (user.userType === "ADMIN") {
        router.replace("/(admin)/dashboard");
      } else if (user.userType === "REPARTIDOR") {
        router.replace("/(delivery)/orders");
      } else {
        router.replace("/(client)/orders");
      }
    }
  }, [user, isSubmitting, router]);

  return (
    <ScrollView
      className="flex-1"
      style={{ backgroundColor: Colors.light }}
      contentContainerClassName="flex-grow px-6 justify-center pb-8"
    >
      <View className="items-center mb-8">
        <Image
          source={require("../../assets/brand/agua-envasada.png")}
          resizeMode="contain"
          style={{ width: 220, height: 180, marginBottom: 8}}
        />
        <Text
          className="text-4xl font-bold text-center"
          style={{ color: Colors.primary }}
        >
          Bidones
        </Text>
        <Text
          className="text-lg font-bold tracking-normal"
          style={{ color: Colors.accent }}
        >
          Agua envasada
        </Text>
      </View>

      <Text className="text-lg mb-8" style={{ color: Colors.neutral[600] }}>
        Ingresa a tu cuenta
      </Text>

      <View className="mb-6">
        <View className="mb-5">
          <Text className="font-semibold mb-2" style={{ color: Colors.dark }}>
            Teléfono o usuario
          </Text>
          <TextInput
            placeholder="1234567890"
            value={identifier}
            onChangeText={setIdentifier}
            keyboardType="default"
            autoCapitalize="none"
            editable={!isSubmitting}
            className="border rounded-lg px-4 py-3 font-normal"
            style={{
              borderColor: Colors.secondary,
              backgroundColor: "white",
            }}
            placeholderTextColor={Colors.neutral[400]}
          />
        </View>

        <View className="mb-2">
          <Text className="font-semibold mb-2" style={{ color: Colors.dark }}>
            Contraseña
          </Text>
          <View
            className="flex-row items-center border rounded-lg pl-4 pr-3 py-3"
            style={{ borderColor: Colors.secondary, backgroundColor: "white" }}
          >
            <TextInput
              placeholder="******"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
              editable={!isSubmitting}
              className="flex-1"
              placeholderTextColor={Colors.neutral[400]}
            />
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
              <Ionicons
                name={showPassword ? "eye" : "eye-off"}
                size={24}
                color={Colors.accent}
              />
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <TouchableOpacity
        onPress={handleLogin}
        disabled={isSubmitting || isLoading}
        className="py-3 rounded-lg mb-4 flex-row items-center justify-center"
        style={{ backgroundColor: Colors.accent }}
      >
        {isSubmitting ? (
          <ActivityIndicator color="white" />
        ) : (
          <Text className="text-white font-bold text-center text-lg">
            Ingresar
          </Text>
        )}
      </TouchableOpacity>

      <View
        className="mt-8 p-3 rounded-lg items-center"
        style={{ backgroundColor: Colors.neutral[100] }}
      >
        <TouchableOpacity onPress={() => router.push("/register-admin")}>
          <Text
            className="text-lg text-center underline font-medium"
            style={{ color: Colors.primary }}
          >
            Para dar de alta tu usuario ADMIN haz click aquí
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
