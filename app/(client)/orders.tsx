import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Alert,
  ActivityIndicator,
  RefreshControl,
  FlatList,
} from "react-native";
import { useRouter, useFocusEffect } from "expo-router";
import { deleteOrder, getMyOrders } from "@/lib/ordersApi";
import { Colors } from "@/utils/constants";
import { Ionicons } from "@expo/vector-icons";
import type { Order } from "@/types";

function OrderCard({
  order,
  onDelete,
  isDeleting,
}: {
  order: Order;
  onDelete: (orderId: number) => void;
  isDeleting: number | null;
}) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "PENDIENTE":
      case "pending":
        return Colors.status.pending;
      case "ENTREGADO":
      case "delivered":
        return Colors.status.accepted;
      case "RECHAZADO":
      case "rejected":
        return Colors.status.rejected;
      default:
        return Colors.neutral[500];
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "PENDIENTE":
      case "pending":
        return "Pendiente";
      case "ENTREGADO":
      case "delivered":
        return "Entregado";
      case "RECHAZADO":
      case "rejected":
        return "Rechazado";
      default:
        return status;
    }
  };

  return (
    <View
      className="rounded-lg p-4 mb-3"
      style={{ backgroundColor: "white", borderLeftWidth: 4, borderLeftColor: getStatusColor(order.status) }}
    >
      <View className="flex-row justify-between items-start mb-3">
        <View>
          <Text className="text-lg font-bold" style={{ color: Colors.dark }}>
            {order.quantity} bidones
          </Text>
          <Text className="text-sm" style={{ color: Colors.neutral[500] }}>
            {new Date(order.createdAt).toLocaleDateString()}
          </Text>
        </View>
        <View className="px-1 py-1">
          <Text
            className="text-sm font-bold"
            style={{ color: getStatusColor(order.status) }}
          >
            {getStatusText(order.status)}
          </Text>
        </View>
      </View>

      <Text className="text-sm mb-3" style={{ color: Colors.neutral[700] }}>
        {order.address}
      </Text>

      {order.rejectionReason && (
        <View
          className="rounded p-3 mb-3"
          style={{ backgroundColor: Colors.status.rejected + "15" }}
        >
          <Text
            className="text-xs font-semibold mb-1"
            style={{ color: Colors.status.rejected }}
          >
            Motivo del rechazo:
          </Text>
          <Text
            className="text-xs"
            style={{ color: Colors.status.rejected }}
          >
            {order.rejectionReason}
          </Text>
        </View>
      )}

      {(order.status === "PENDIENTE" || order.status === "pending") && (
        <TouchableOpacity
          onPress={() => {
            Alert.alert(
              "Eliminar pedido",
              "¿Estás seguro de que deseas eliminar este pedido?",
              [
                { text: "Cancelar", style: "cancel" },
                {
                  text: "Eliminar",
                  style: "destructive",
                  onPress: () => onDelete(order.id),
                },
              ]
            );
          }}
          disabled={isDeleting === order.id}
          className="flex-row items-center justify-center py-2"
        >
          {isDeleting === order.id ? (
            <ActivityIndicator color={Colors.status.rejected} size="small" />
          ) : (
            <>
              <Ionicons
                name="trash-outline"
                size={16}
                color={Colors.status.rejected}
              />
              <Text
                className="text-sm font-semibold ml-2"
                style={{ color: Colors.status.rejected }}
              >
                Eliminar
              </Text>
            </>
          )}
        </TouchableOpacity>
      )}
    </View>
  );
}

export default function OrdersScreen() {
  const router = useRouter();
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isDeletingId, setIsDeletingId] = useState<number | null>(null);

  const loadOrders = async () => {
    try {
      const ordersList = await getMyOrders();
      setOrders(
        [...ordersList].sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        )
      );
    } catch (error) {
      console.error("Error loading orders:", error);
      Alert.alert("Error", "No pudimos cargar tus pedidos");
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

  const handleDeleteOrder = async (orderId: number) => {
    setIsDeletingId(orderId);
    try {
      await deleteOrder(orderId);
      setOrders(orders.filter((o) => o.id !== orderId));
      Alert.alert("Éxito", "Tu pedido fue eliminado");
    } catch {
      Alert.alert("Error", "No pudimos eliminar tu pedido");
    } finally {
      setIsDeletingId(null);
    }
  };

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await loadOrders();
  };

  if (isLoading) {
    return (
      <View className="flex-1 items-center justify-center" style={{ backgroundColor: Colors.light }}>
        <ActivityIndicator size="large" color={Colors.primary} />
      </View>
    );
  }

  return (
    <View className="flex-1" style={{ backgroundColor: Colors.light }}>
      {orders.length === 0 ? (
        <ScrollView
          refreshControl={
            <RefreshControl
              refreshing={isRefreshing}
              onRefresh={handleRefresh}
              tintColor={Colors.primary}
            />
          }
          contentContainerClassName="flex-grow justify-center items-center px-6"
        >
          <Ionicons
            name="document-text-outline"
            size={64}
            color={Colors.neutral[300]}
            style={{ marginBottom: 16 }}
          />
          <Text
            className="text-xl font-semibold text-center mb-2"
            style={{ color: Colors.neutral[600] }}
          >
            No tienes pedidos aún
          </Text>
          <Text
            className="text-sm text-center mb-8"
            style={{ color: Colors.neutral[500] }}
          >
            Crea tu primer pedido para que nuestro equipo lo procese
          </Text>

          <TouchableOpacity
            onPress={() => router.push("/(client)/create-order")}
            className="py-3 px-6 rounded-lg"
            style={{ backgroundColor: Colors.primary }}
          >
            <Text className="text-white font-bold">Nuevo Pedido</Text>
          </TouchableOpacity>
        </ScrollView>
      ) : (
        <>
          <FlatList
            data={orders}
            keyExtractor={(item) => String(item.id)}
            renderItem={({ item }) => (
              <OrderCard
                order={item}
                onDelete={handleDeleteOrder}
                isDeleting={isDeletingId}
              />
            )}
            contentContainerStyle={{ padding: 16, paddingBottom: 100 }}
            refreshControl={
              <RefreshControl
                refreshing={isRefreshing}
                onRefresh={handleRefresh}
                tintColor={Colors.primary}
              />
            }
          />

          {/* Floating Action Button */}
          <TouchableOpacity
            onPress={() => router.push("/(client)/create-order")}
            className="absolute bottom-6 right-6 w-14 h-14 rounded-full items-center justify-center shadow-lg"
            style={{ backgroundColor: Colors.primary }}
          >
            <Ionicons name="add" size={32} color="white" />
          </TouchableOpacity>
        </>
      )}
    </View>
  );
}
