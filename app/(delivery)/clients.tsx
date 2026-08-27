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
import { createCliente } from "@/lib/usersApi";
import { Colors } from "@/utils/constants";

export default function CreateClientScreen() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleCreateClient = async () => {
    if (!name.trim() || !identifier.trim() || !password.trim()) {
      Alert.alert("Error", "Completa todos los campos");
      return;
    }

    setIsSubmitting(true);
    try {
      await createCliente({
        name: name.trim(),
        identifier: identifier.trim(),
        password,
      });
      Alert.alert("Exito", "Cliente creado correctamente");
      router.replace("/(delivery)/orders");
    } catch (error) {
      Alert.alert(
        "Error",
        error instanceof Error ? error.message : "No pudimos crear el cliente"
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
          Alta de cliente
        </Text>
        <Text className="mt-2" style={{ color: Colors.neutral[600] }}>
          Este cliente quedara asignado a tu reparto.
        </Text>
      </View>

      <View className="mb-5">
        <Text className="font-semibold mb-2" style={{ color: Colors.dark }}>
          Nombre y apellido
        </Text>
        <TextInput
          value={name}
          onChangeText={setName}
          editable={!isSubmitting}
          placeholder="Juan Perez"
          className="border rounded-lg px-4 py-3"
          style={{ borderColor: Colors.secondary, backgroundColor: "white" }}
        />
      </View>

      <View className="mb-5">
        <Text className="font-semibold mb-2" style={{ color: Colors.dark }}>
          Teléfono
        </Text>
        <TextInput
          value={identifier}
          onChangeText={setIdentifier}
          editable={!isSubmitting}
          placeholder="3644123456"
          autoCapitalize="none"
          className="border rounded-lg px-4 py-3"
          style={{ borderColor: Colors.secondary, backgroundColor: "white" }}
        />
      </View>

      <View className="mb-8">
        <Text className="font-semibold mb-2" style={{ color: Colors.dark }}>
          Contraseña inicial
        </Text>
        <View
          className="flex-row items-center border rounded-lg px-2 bg-white"
          style={{ borderColor: Colors.secondary }}
        >
          <TextInput
            value={password}
            onChangeText={setPassword}
            editable={!isSubmitting}
            placeholder="*********"
            secureTextEntry={!showConfirmPassword}
            className="flex-1 py-3 px-2"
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
        onPress={handleCreateClient}
        disabled={isSubmitting}
        className="py-4 rounded-lg flex-row items-center justify-center"
        style={{ backgroundColor: Colors.primary }}
      >
        {isSubmitting ? (
          <ActivityIndicator color="white" />
        ) : (
          <>
            <Ionicons name="person-add" size={20} color="white" />
            <Text className="text-white font-bold text-lg ml-2">
              Crear cliente
            </Text>
          </>
        )}
      </TouchableOpacity>
    </ScrollView>
  );
}
