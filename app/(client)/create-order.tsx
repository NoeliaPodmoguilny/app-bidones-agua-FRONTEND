import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useRouter } from "expo-router";
import { createOrder } from "@/lib/ordersApi";
import { Colors, ORDER_LIMITS } from "@/utils/constants";
import { Ionicons } from "@expo/vector-icons";

export default function CreateOrderScreen() {
  const router = useRouter();
  const [quantity, setQuantity] = useState("1");
  const [address, setAddress] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleCreateOrder = async () => {
    const quantityNum = parseInt(quantity, 10);

    if (isNaN(quantityNum) || quantityNum < ORDER_LIMITS.minQuantity) {
      Alert.alert(
        "Error",
        `La cantidad mínima es ${ORDER_LIMITS.minQuantity}`
      );
      return;
    }

    if (!address.trim() || address.length < ORDER_LIMITS.minAddress) {
      Alert.alert(
        "Error",
        `El domicilio debe tener al menos ${ORDER_LIMITS.minAddress} caracteres`
      );
      return;
    }

    if (address.length > ORDER_LIMITS.maxAddress) {
      Alert.alert(
        "Error",
        `El domicilio no puede exceder ${ORDER_LIMITS.maxAddress} caracteres`
      );
      return;
    }

    setIsSubmitting(true);
    try {
      await createOrder(quantityNum, address.trim());

      Alert.alert(
        "Éxito",
        "Tu pedido fue creado exitosamente. El administrador lo revisará pronto."
      );
      router.replace("/(client)/orders");
    } catch (error) {
      Alert.alert(
        "Error",
        error instanceof Error
          ? error.message
          : "No pudimos procesar tu pedido"
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleIncrement = () => {
    const current = parseInt(quantity, 10);
    if (current < ORDER_LIMITS.maxQuantity) {
      setQuantity((current + 1).toString());
    }
  };

  const handleDecrement = () => {
    const current = parseInt(quantity, 10);
    if (current > ORDER_LIMITS.minQuantity) {
      setQuantity((current - 1).toString());
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      className="flex-1"
      style={{ backgroundColor: Colors.light }}
    >
      <ScrollView
        contentContainerClassName="flex-grow px-6 py-6"
        showsVerticalScrollIndicator={false}
      >
        {/* Quantity Section */}
        <View className="mb-8">
          <Text className="text-lg font-bold mb-4" style={{ color: Colors.dark }}>
            Cantidad de bidones
          </Text>

          <View
            className="flex-row items-center justify-between rounded-lg p-4 mb-3"
            style={{ backgroundColor: "white", borderColor: Colors.secondary, borderWidth: 1 }}
          >
            <TouchableOpacity
              onPress={handleDecrement}
              disabled={parseInt(quantity, 10) <= ORDER_LIMITS.minQuantity}
              className="p-2"
            >
              <Ionicons
                name="remove-circle"
                size={32}
                color={
                  parseInt(quantity, 10) <= ORDER_LIMITS.minQuantity
                    ? Colors.neutral[300]
                    : Colors.primary
                }
              />
            </TouchableOpacity>

            <Text
              className="text-4xl font-bold"
              style={{ color: Colors.primary }}
            >
              {quantity}
            </Text>

            <TouchableOpacity
              onPress={handleIncrement}
              disabled={parseInt(quantity, 10) >= ORDER_LIMITS.maxQuantity}
              className="p-2"
            >
              <Ionicons
                name="add-circle"
                size={32}
                color={
                  parseInt(quantity, 10) >= ORDER_LIMITS.maxQuantity
                    ? Colors.neutral[300]
                    : Colors.primary
                }
              />
            </TouchableOpacity>
          </View>

          <Text className="text-xs" style={{ color: Colors.neutral[500] }}>
            Máximo: {ORDER_LIMITS.maxQuantity} bidones
          </Text>
        </View>

        {/* Address Section */}
        <View className="mb-8">
          <Text className="text-lg font-bold mb-4" style={{ color: Colors.dark }}>
            Domicilio de entrega
          </Text>

          <TextInput
            placeholder="Calle, número, apartamento, referencias..."
            value={address}
            onChangeText={setAddress}
            multiline
            numberOfLines={5}
            editable={!isSubmitting}
            className="border rounded-lg p-4 text-base"
            style={{
              borderColor: Colors.secondary,
              backgroundColor: "white",
              textAlignVertical: "top",
            }}
            placeholderTextColor={Colors.neutral[400]}
          />

          <Text className="text-xs mt-2" style={{ color: Colors.neutral[500] }}>
            {address.length}/{ORDER_LIMITS.maxAddress} caracteres
          </Text>
        </View>

        {/* Summary */}
        <View
          className="rounded-lg p-4 mb-8"
          style={{ backgroundColor: Colors.neutral[100] }}
        >
          <Text className="font-semibold mb-2" style={{ color: Colors.dark }}>
            Resumen
          </Text>
          <View className="flex-row justify-between mb-1">
            <Text style={{ color: Colors.neutral[600] }}>Cantidad:</Text>
            <Text style={{ color: Colors.dark }}>{quantity} bidones</Text>
          </View>
          <View className="flex-row justify-between">
            <Text style={{ color: Colors.neutral[600] }}>Estado:</Text>
            <Text style={{ color: Colors.status.pending }}>Pendiente de revisar</Text>
          </View>
        </View>

        {/* Submit Button */}
        <TouchableOpacity
          onPress={handleCreateOrder}
          disabled={isSubmitting}
          className="py-4 rounded-lg flex-row items-center justify-center mb-4"
          style={{ backgroundColor: Colors.primary }}
        >
          {isSubmitting ? (
            <ActivityIndicator color="white" />
          ) : (
            <>
              <Ionicons name="checkmark-done" size={20} color="white" />
              <Text className="text-white font-bold text-lg ml-2">
                Realizar pedido
              </Text>
            </>
          )}
        </TouchableOpacity>

        {/* Cancel Button */}
        <TouchableOpacity
          onPress={() => router.back()}
          disabled={isSubmitting}
          className="py-3 rounded-lg"
          style={{ backgroundColor: Colors.neutral[200] }}
        >
          <Text
            className="text-center font-semibold text-base"
            style={{ color: Colors.dark }}
          >
            Cancelar
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
