import React, { useState } from "react";
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  RefreshControl,
} from "react-native";
import { useFocusEffect } from "expo-router";
import {
  getMyNotifications,
  markAllNotificationsAsRead,
} from "@/lib/notificationsApi";
import { Colors } from "@/utils/constants";
import { Ionicons } from "@expo/vector-icons";
import type { Notification } from "@/types";

function NotificationItem({ notification }: { notification: Notification }) {
  const getIcon = (type: string) => {
    switch (type) {
      case "ORDEN_PENDIENTE":
      case "order_pending":
        return "time-outline";
      case "ORDEN_ENTREGADA":
      case "order_delivered":
        return "checkmark-circle-outline";
      case "ORDEN_RECHAZADA":
      case "order_rejected":
        return "close-circle-outline";
      default:
        return "notifications-outline";
    }
  };

  const getColor = (type: string) => {
    switch (type) {
      case "ORDEN_PENDIENTE":
      case "order_pending":
        return Colors.status.pending;
      case "ORDEN_ENTREGADA":
      case "order_delivered":
        return Colors.status.accepted;
      case "ORDEN_RECHAZADA":
      case "order_rejected":
        return Colors.status.rejected;
      default:
        return Colors.primary;
    }
  };

  return (
    <View
      className="flex-row items-start p-4 mb-2 rounded-lg"
      style={{
        backgroundColor: notification.read ? Colors.neutral[50] : "white",
        borderLeftWidth: 4,
        borderLeftColor: getColor(notification.type),
      }}
    >
      <View className="mr-3 mt-1">
        <Ionicons
          name={getIcon(notification.type)}
          size={24}
          color={getColor(notification.type)}
        />
      </View>

      <View className="flex-1">
        <Text
          className="font-bold mb-1"
          style={{ color: Colors.dark }}
        >
          {notification.title}
        </Text>
        <Text
          className="text-sm mb-2"
          style={{ color: Colors.neutral[600] }}
        >
          {notification.message}
        </Text>
        <Text
          className="text-xs"
          style={{ color: Colors.neutral[500] }}
        >
          {new Date(notification.createdAt).toLocaleString()}
        </Text>
      </View>

      {!notification.read && (
        <View
          className="w-2 h-2 rounded-full ml-2"
          style={{ backgroundColor: Colors.primary }}
        />
      )}
    </View>
  );
}

export default function NotificationsScreen() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const loadNotifications = async () => {
    try {
      const notificationsList = await getMyNotifications();
      const sortedNotifications = [...notificationsList].sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );

      setNotifications(sortedNotifications);

      if (sortedNotifications.some((notification) => !notification.read)) {
        await markAllNotificationsAsRead();
        setNotifications(
          sortedNotifications.map((notification) => ({
            ...notification,
            read: true,
          }))
        );
      }
    } catch (error) {
      console.error("Error loading notifications:", error);
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  };

  useFocusEffect(
    React.useCallback(() => {
      loadNotifications();
    }, [])
  );

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await loadNotifications();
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
      {notifications.length === 0 ? (
        <View className="flex-1 items-center justify-center px-6">
          <Ionicons
            name="notifications-off-outline"
            size={64}
            color={Colors.neutral[300]}
            style={{ marginBottom: 16 }}
          />
          <Text
            className="text-xl font-semibold text-center mb-2"
            style={{ color: Colors.neutral[600] }}
          >
            Sin notificaciones
          </Text>
          <Text
            className="text-sm text-center"
            style={{ color: Colors.neutral[500] }}
          >
            Aquí verás actualizaciones sobre tus pedidos
          </Text>
        </View>
      ) : (
        <FlatList
          data={notifications}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => <NotificationItem notification={item} />}
          contentContainerStyle={{ padding: 12 }}
          refreshControl={
            <RefreshControl
              refreshing={isRefreshing}
              onRefresh={handleRefresh}
              tintColor={Colors.primary}
            />
          }
        />
      )}
    </View>
  );
}
