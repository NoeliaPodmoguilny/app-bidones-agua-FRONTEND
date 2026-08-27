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
import { Colors } from "@/utils/constants";
import { Ionicons } from "@expo/vector-icons";
import { API_BASE_URL, API_ENDPOINTS } from "@/utils/constants"; 

export default function RegisterAdminScreen() {
  const router = useRouter();
  
  const [name, setName] = useState("");
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleRegister = async () => {
    //  Validar campos vacíos
    if (!name || !identifier || !password || !confirmPassword) {
      Alert.alert("Error", "Por favor completa todos los campos");
      return;
    }

    //  Validar que las contraseñas coincidan
    if (password !== confirmPassword) {
      Alert.alert("Error", "Las contraseñas no coinciden");
      return;
    }

    setIsSubmitting(true);

    // Estructura JSON 
    const payload = {
      userType: "ADMIN",
      name,
      identifier,
      password,
    };

    try {
      const response = await fetch(`${API_BASE_URL}${API_ENDPOINTS.registerAdmin}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      // Validar si el backend devolvió un error HTTP
      if (!response.ok) {
        let errorMessage = "No se pudo registrar el administrador";
        try {
          const errorData = await response.json();
          errorMessage = errorData.message || errorMessage;
        } catch (e) {
          // Si la respuesta no viene en JSON
        }
        throw new Error(errorMessage);
      }

      // Confirmación de éxito y redirección al login
      Alert.alert(
        "¡Éxito!",
        "El usuario admin se guardó correctamente.",
        [
          {
            text: "Aceptar",
            onPress: () => router.replace("/"), 
          },
        ]
      );
    } catch (error) {
      Alert.alert(
        "Error de registro",
        error instanceof Error ? error.message : "Ocurrió un error inesperado al conectar con el servidor"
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
      <View className="mb-6">
        <TouchableOpacity
          onPress={() => router.back()}
          className="flex-row items-center mb-4"
        >
          <Ionicons name="arrow-back" size={24} color={Colors.primary} />
          <Text className="ml-2 font-semibold" style={{ color: Colors.primary }}>
            Volver al Login
          </Text>
        </TouchableOpacity>

        <Text className="text-3xl font-bold mb-2" style={{ color: Colors.primary }}>
          Nuevo Administrador
        </Text>
        <Text className="text-base" style={{ color: Colors.neutral[600] }}>
          Completa los datos para dar de alta tu cuenta de ADMIN.
        </Text>
      </View>

      <View className="mb-6">
        {/* Nombre */}
        <View className="mb-4">
          <Text className="font-semibold mb-2" style={{ color: Colors.dark }}>
            Nombre completo
          </Text>
          <TextInput
            placeholder="Juan Pérez"
            value={name}
            onChangeText={setName}
            editable={!isSubmitting}
            className="border rounded-lg px-4 py-3 font-normal bg-white"
            style={{ borderColor: Colors.secondary }}
            placeholderTextColor={Colors.neutral[400]}
          />
        </View>

        {/* Usuario / Identificador */}
        <View className="mb-4">
          <Text className="font-semibold mb-2" style={{ color: Colors.dark }}>
            Usuario o Teléfono
          </Text>
          <TextInput
            placeholder="admin_user o 123456789"
            value={identifier}
            onChangeText={setIdentifier}
            autoCapitalize="none"
            editable={!isSubmitting}
            className="border rounded-lg px-4 py-3 font-normal bg-white"
            style={{ borderColor: Colors.secondary }}
            placeholderTextColor={Colors.neutral[400]}
          />
        </View>

        {/* Contraseña */}
        <View className="mb-4">
          <Text className="font-semibold mb-2" style={{ color: Colors.dark }}>
            Contraseña
          </Text>
          <View
            className="flex-row items-center border rounded-lg pl-4 pr-3 py-3 bg-white"
            style={{ borderColor: Colors.secondary }}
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

        {/* Confirmar Contraseña */}
        <View className="mb-2">
          <Text className="font-semibold mb-2" style={{ color: Colors.dark }}>
            Repetir Contraseña
          </Text>
          <View
            className="flex-row items-center border rounded-lg pl-4 pr-3 py-3 bg-white"
            style={{ borderColor: Colors.secondary }}
          >
            <TextInput
              placeholder="******"
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              secureTextEntry={!showConfirmPassword}
              editable={!isSubmitting}
              className="flex-1"
              placeholderTextColor={Colors.neutral[400]}
            />
            <TouchableOpacity
              onPress={() => setShowConfirmPassword(!showConfirmPassword)}
            >
              <Ionicons
                name={showConfirmPassword ? "eye" : "eye-off"}
                size={24}
                color={Colors.accent}
              />
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Botón de Registro */}
      <TouchableOpacity
        onPress={handleRegister}
        disabled={isSubmitting}
        className="py-3 rounded-lg flex-row items-center justify-center"
        style={{ backgroundColor: Colors.accent }}
      >
        {isSubmitting ? (
          <ActivityIndicator color="white" />
        ) : (
          <Text className="text-white font-bold text-center text-lg">
            Registrar Administrador
          </Text>
        )}
      </TouchableOpacity>
    </ScrollView>
  );
}