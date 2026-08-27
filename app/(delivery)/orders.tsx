import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Modal,
  RefreshControl,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useFocusEffect, useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import {
  deliverRepartidorOrder,
  getOrdersForRepartidor,
  rejectRepartidorOrder,
} from "@/lib/ordersApi";
import { Colors } from "@/utils/constants";
import type { AdminOrder } from "@/types";

function isPending(status: string) {
  return status === "PENDIENTE" || status === "pending";
}

function statusColor(status: string) {
  if (status === "ENTREGADO" || status === "delivered") return Colors.status.accepted;
  if (status === "RECHAZADO" || status === "rejected") return Colors.status.rejected;
  return Colors.status.pending;
}

export default function DeliveryOrdersScreen() {
  const router = useRouter();
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isProcessing, setIsProcessing] = useState<number | null>(null);
  const [rejectingOrderId, setRejectingOrderId] = useState<number | null>(null);
  const [rejectionReason, setRejectionReason] = useState("");

  const loadOrders = async () => {
    try {
      const data = await getOrdersForRepartidor();
      setOrders(
        [...data].sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        )
      );
    } catch (error) {
      Alert.alert(
        "Error",
        error instanceof Error ? error.message : "No pudimos cargar pedidos"
      );
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  };

  useFocusEffect(
    React.useCallback(() => {
      loadOrders();
    }, [])
  );

  const handleDeliver = async (orderId: number) => {
    setIsProcessing(orderId);
    try {
      await deliverRepartidorOrder(orderId);
      setOrders((current) =>
        current.map((order) =>
          order.id === orderId ? { ...order, status: "ENTREGADO" } : order
        )
      );
    } catch (error) {
      Alert.alert(
        "Error",
        error instanceof Error ? error.message : "No pudimos entregar el pedido"
      );
    } finally {
      setIsProcessing(null);
    }
  };

  const handleReject = async () => {
    if (!rejectingOrderId) return;
    if (!rejectionReason.trim()) {
      Alert.alert("Error", "Ingresa un motivo");
      return;
    }

    setIsProcessing(rejectingOrderId);
    try {
      await rejectRepartidorOrder(rejectingOrderId, rejectionReason.trim());
      setOrders((current) =>
        current.map((order) =>
          order.id === rejectingOrderId
            ? {
                ...order,
                status: "RECHAZADO",
                rejectionReason: rejectionReason.trim(),
              }
            : order
        )
      );
      setRejectingOrderId(null);
      setRejectionReason("");
    } catch (error) {
      Alert.alert(
        "Error",
        error instanceof Error ? error.message : "No pudimos rechazar el pedido"
      );
    } finally {
      setIsProcessing(null);
    }
  };

  if (isLoading) {
    return (
      <View
        className="flex-1 items-center justify-center"
        style={{ backgroundColor: Colors.light }}
      >
        <ActivityIndicator size="large" color={Colors.primary} />
      </View>
    );
  }

  return (
    <View className="flex-1" style={{ backgroundColor: Colors.light }}>
      <View className="p-4 flex-row justify-between items-center">
        <Text className="text-xl font-bold" style={{ color: Colors.dark }}>
          Pedidos asignados
        </Text>
        <TouchableOpacity
          onPress={() => router.push("/(delivery)/clients")}
          className="px-3 py-2 rounded-lg flex-row items-center"
          style={{ backgroundColor: Colors.primary }}
        >
          <Ionicons name="person-add" size={18} color="white" />
          <Text className="text-white font-semibold ml-2">Cliente</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={orders}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={{ padding: 12, paddingBottom: 40 }}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={() => {
              setIsRefreshing(true);
              loadOrders();
            }}
          />
        }
        ListEmptyComponent={
          <View className="items-center justify-center py-16">
            <Ionicons name="checkmark-done-circle-outline" size={56} color={Colors.neutral[300]} />
            <Text className="mt-4 text-base" style={{ color: Colors.neutral[600] }}>
              No hay pedidos asignados
            </Text>
          </View>
        }
        renderItem={({ item }) => {
          const clientName = item.clientName || item.user?.name || "Cliente";
          const clientIdentifier =
            item.clientIdentifier || item.user?.identifier || "N/A";

          return (
            <View
              className="rounded-lg p-4 mb-3"
              style={{
                backgroundColor: "white",
                borderLeftWidth: 4,
                borderLeftColor: statusColor(item.status),
              }}
            >
              <View className="flex-row justify-between mb-2">
                <Text className="text-lg font-bold" style={{ color: Colors.dark }}>
                  {item.quantity} bidones
                </Text>
                <Text className="font-semibold" style={{ color: statusColor(item.status) }}>
                  {item.status}
                </Text>
              </View>
              <Text style={{ color: Colors.neutral[700] }}>{clientName}</Text>
              <Text className="mb-2" style={{ color: Colors.neutral[500] }}>
                {clientIdentifier}
              </Text>
              <Text className="mb-3" style={{ color: Colors.neutral[700] }}>
                {item.address}
              </Text>
              <Text className="text-xs mb-3" style={{ color: Colors.neutral[500] }}>
                {new Date(item.createdAt).toLocaleString()}
              </Text>

              {isPending(item.status) && (
                <View className="flex-row gap-2">
                  <TouchableOpacity
                    onPress={() => handleDeliver(item.id)}
                    disabled={isProcessing === item.id}
                    className="flex-1 py-2 rounded-lg items-center"
                    style={{ backgroundColor: Colors.status.accepted }}
                  >
                    <Text className="text-white font-semibold">Entregar</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => setRejectingOrderId(item.id)}
                    disabled={isProcessing === item.id}
                    className="flex-1 py-2 rounded-lg items-center"
                    style={{ backgroundColor: Colors.status.rejected }}
                  >
                    <Text className="text-white font-semibold">Rechazar</Text>
                  </TouchableOpacity>
                </View>
              )}
            </View>
          );
        }}
      />

      <Modal
        visible={rejectingOrderId !== null}
        transparent
        animationType="fade"
        onRequestClose={() => setRejectingOrderId(null)}
      >
        <View
          className="flex-1 items-center justify-center px-6"
          style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <View className="rounded-lg p-6 w-full" style={{ backgroundColor: "white" }}>
            <Text className="text-lg font-bold mb-4" style={{ color: Colors.dark }}>
              Motivo del rechazo
            </Text>
            <TextInput
              value={rejectionReason}
              onChangeText={setRejectionReason}
              placeholder="Escribe el motivo..."
              multiline
              className="border rounded-lg p-3 mb-4"
              style={{ borderColor: Colors.secondary, minHeight: 100 }}
            />
            <View className="flex-row gap-3">
              <TouchableOpacity
                onPress={() => setRejectingOrderId(null)}
                className="flex-1 py-3 rounded-lg items-center"
                style={{ backgroundColor: Colors.neutral[200] }}
              >
                <Text>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={handleReject}
                className="flex-1 py-3 rounded-lg items-center"
                style={{ backgroundColor: Colors.status.rejected }}
              >
                <Text className="text-white font-semibold">Rechazar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}
