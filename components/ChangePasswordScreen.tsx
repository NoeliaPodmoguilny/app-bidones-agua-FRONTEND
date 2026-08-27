import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { changeMyPassword } from "@/lib/accountApi";
import { Colors } from "@/utils/constants";

export default function ChangePasswordScreen() {
  const router = useRouter();
  
  // Estados de los valores
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Estados independientes para mostrar/ocultar cada contraseña
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSubmit = async () => {
    if (!currentPassword || !newPassword || !confirmPassword) {
      Alert.alert("Error", "Completa todos los campos");
      return;
    }

    if (newPassword.length < 6) {
      Alert.alert("Error", "La nueva contraseña debe tener al menos 6 caracteres");
      return;
    }

    if (newPassword !== confirmPassword) {
      Alert.alert("Error", "Las contraseñas nuevas no coinciden");
      return;
    }

    setIsSubmitting(true);
    try {
      await changeMyPassword(currentPassword, newPassword);
      Alert.alert("Exito", "Contraseña actualizada correctamente", [
        {
          text: "OK",
          onPress: () => router.back(),
        },
      ]);
    } catch (error) {
      Alert.alert(
        "Error",
        error instanceof Error
          ? error.message
          : "No pudimos actualizar la contraseña"
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <ScrollView
      className="flex-1"
      style={{ backgroundColor: Colors.light }}
      contentContainerClassName="px-6 py-8"
    >
      <View className="mb-6">
        <Text className="text-3xl font-bold" style={{ color: Colors.primary }}>
          Cambiar contraseña
        </Text>
        <Text className="mt-2" style={{ color: Colors.neutral[600] }}>
          Usa tu contraseña actual para confirmar el cambio.
        </Text>
      </View>

      {/* CONTRASEÑA ACTUAL */}
      <View className="mb-5">
        <Text className="font-semibold mb-2" style={{ color: Colors.dark }}>
          Contraseña actual
        </Text>
        <View 
          className="flex-row items-center border rounded-lg px-2 bg-white"
          style={{ borderColor: Colors.secondary }}
        >
          <TextInput
            value={currentPassword}
            onChangeText={setCurrentPassword}
            editable={!isSubmitting}
            secureTextEntry={!showCurrentPassword}
            className="flex-1 py-3 px-2"
            placeholder="*********"
          />
          <TouchableOpacity 
            onPress={() => setShowCurrentPassword(!showCurrentPassword)}
            className="p-2" // Aumenta el área táctil para mejor UX
          >
            <Ionicons
              name={showCurrentPassword ? "eye" : "eye-off"}
              size={24}
              color={Colors.accent}
            />
          </TouchableOpacity>
        </View>
      </View>

      {/* NUEVA CONTRASEÑA */}
      <View className="mb-5">
        <Text className="font-semibold mb-2" style={{ color: Colors.dark }}>
          Nueva contraseña
        </Text>
        <View 
          className="flex-row items-center border rounded-lg px-2 bg-white"
          style={{ borderColor: Colors.secondary }}
        >
          <TextInput
            value={newPassword}
            onChangeText={setNewPassword}
            editable={!isSubmitting}
            secureTextEntry={!showNewPassword}
            className="flex-1 py-3 px-2"
            placeholder="*********"
          />
          <TouchableOpacity 
            onPress={() => setShowNewPassword(!showNewPassword)}
            className="p-2"
          >
            <Ionicons
              name={showNewPassword ? "eye" : "eye-off"}
              size={24}
              color={Colors.accent}
            />
          </TouchableOpacity>
        </View>
      </View>

      {/* CONFIRMAR CONTRASEÑA */}
      <View className="mb-8">
        <Text className="font-semibold mb-2" style={{ color: Colors.dark }}>
          Confirmar nueva contraseña
        </Text>
        <View 
          className="flex-row items-center border rounded-lg px-2 bg-white"
          style={{ borderColor: Colors.secondary }}
        >
          <TextInput
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            editable={!isSubmitting}
            secureTextEntry={!showConfirmPassword}
            className="flex-1 py-3 px-2"
            placeholder="*********"
          />
          <TouchableOpacity 
            onPress={() => setShowConfirmPassword(!showConfirmPassword)}
            className="p-2"
          >
            <Ionicons
              name={showConfirmPassword ? "eye" : "eye-off"}
              size={24} 
              color={Colors.accent}
            />
          </TouchableOpacity>
        </View>
      </View>

      <TouchableOpacity
        onPress={handleSubmit}
        disabled={isSubmitting}
        className="py-4 rounded-lg flex-row items-center justify-center"
        style={{ backgroundColor: Colors.primary }}
      >
        {isSubmitting ? (
          <ActivityIndicator color="white" />
        ) : (
          <>
            <Ionicons name="key" size={20} color="white" />
            <Text className="text-white font-bold text-lg ml-2">
              Guardar cambio
            </Text>
          </>
        )}
      </TouchableOpacity>
    </ScrollView>
  );
}