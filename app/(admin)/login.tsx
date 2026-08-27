import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  ActivityIndicator,
} from "react-native";
import { useRouter } from "expo-router";
import { useAuth } from "@/contexts/AuthContext";
import { Colors } from "@/utils/constants";
import { Ionicons } from "@expo/vector-icons";

export default function AdminLoginScreen() {
  const router = useRouter();
  const { login, isLoading } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleLogin = async () => {
    if (!username || !password) {
      Alert.alert("Error", "Por favor completa todos los campos");
      return;
    }

    setIsSubmitting(true);
    try {
      await login(username, password);
      router.replace("/(admin)/dashboard");
    } catch (error) {
      Alert.alert(
        "Error de inicio de sesión",
        error instanceof Error ? error.message : "Credenciales inválidas"
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <ScrollView
      className="flex-1"
      style={{ backgroundColor: Colors.light }}
      contentContainerClassName="flex-grow px-6 justify-center pb-8"
    >
      {/* Header */}
      <View className="mb-8">
        <View className="mb-4">
          <Ionicons
            name="shield-checkmark"
            size={48}
            color={Colors.primary}
          />
        </View>
        <Text className="text-4xl font-bold mb-2" style={{ color: Colors.primary }}>
          Admin
        </Text>
        <Text className="text-lg" style={{ color: Colors.neutral[600] }}>
          Panel de administración
        </Text>
      </View>

      {/* Form */}
      <View className="mb-6">
        {/* Username Input */}
        <View className="mb-5">
          <Text
            className="font-semibold mb-2"
            style={{ color: Colors.dark }}
          >
            Usuario
          </Text>
          <TextInput
            placeholder="admin"
            value={username}
            onChangeText={setUsername}
            editable={!isSubmitting}
            className="border rounded-lg px-4 py-3"
            style={{
              borderColor: Colors.secondary,
              backgroundColor: "white",
            }}
            placeholderTextColor={Colors.neutral[400]}
          />
        </View>

        {/* Password Input */}
        <View className="mb-2">
          <Text
            className="font-semibold mb-2"
            style={{ color: Colors.dark }}
          >
            Contraseña
          </Text>
          <View
            className="flex-row items-center border rounded-lg pl-4 pr-3 py-3"
            style={{ borderColor: Colors.secondary, backgroundColor: "white" }}
          >
            <TextInput
              placeholder="••••••"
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
                color={Colors.primary}
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* Hint */}
        <Text className="text-xs mb-6" style={{ color: Colors.neutral[500] }}>
          Ingresa tus credenciales de administrador
        </Text>
      </View>

      {/* Login Button */}
      <TouchableOpacity
        onPress={handleLogin}
        disabled={isSubmitting || isLoading}
        className="py-3 rounded-lg mb-4 flex-row items-center justify-center"
        style={{ backgroundColor: Colors.primary }}
      >
        {isSubmitting ? (
          <ActivityIndicator color="white" />
        ) : (
          <Text className="text-white font-bold text-center text-lg">
            Ingresar
          </Text>
        )}
      </TouchableOpacity>

      {/* Back Button */}
      <TouchableOpacity
        onPress={() => router.back()}
        disabled={isSubmitting}
        className="py-3 rounded-lg"
        style={{ backgroundColor: Colors.neutral[200] }}
      >
        <Text
          className="text-center font-semibold"
          style={{ color: Colors.dark }}
        >
          Volver
        </Text>
      </TouchableOpacity>

    
    </ScrollView>
  );
}
