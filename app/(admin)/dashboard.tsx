import React, { useMemo, useState, useRef } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  Alert,
  ActivityIndicator,
  RefreshControl,
  TextInput,
  ScrollView,
  Platform,
} from "react-native";
import { useRouter } from "expo-router";
import { useAuth } from "@/contexts/AuthContext";
import { ApiError } from "@/lib/api";
import { getAdminReportOrders } from "@/lib/ordersApi";
import {
  getAdminReportClientes,
  getAdminReportRepartidores,
} from "@/lib/usersApi";
import { Colors } from "@/utils/constants";
import { Ionicons } from "@expo/vector-icons";
import DateTimePicker from "@react-native-community/datetimepicker"; // <-- NUEVO IMPORT
import type { AdminOrder, OrderStatus, User } from "@/types";

type ReportTab = "orders" | "clientes" | "repartidores";
type StatusFilter = "TODOS" | OrderStatus;

const statusOptions: { label: string; value: StatusFilter }[] = [
  { label: "Todos", value: "TODOS" },
  { label: "Pendientes", value: "PENDIENTE" },
  { label: "Entregados", value: "ENTREGADO" },
  { label: "Rechazados", value: "RECHAZADO" },
];

function isPending(status: string) {
  return status === "PENDIENTE" || status === "pending";
}

function isDelivered(status: string) {
  return status === "ENTREGADO" || status === "delivered";
}

function getStatusColor(status: string) {
  if (isDelivered(status)) return Colors.status.accepted;
  if (status === "RECHAZADO" || status === "rejected") {
    return Colors.status.rejected;
  }
  return Colors.status.pending;
}

function getStatusText(status: string) {
  if (isPending(status)) return "Pendiente";
  if (isDelivered(status)) return "Entregado";
  return "Rechazado";
}

function ReportOrderCard({ order }: { order: AdminOrder }) {
  const clientName = order.clienteName || "Desconocido";
  const repartidor = order.repartidorName || "Sin repartidor";

  return (
    <View
      className="rounded-lg p-4 mb-3"
      style={{
        backgroundColor: "white",
        borderLeftWidth: 4,
        borderLeftColor: getStatusColor(order.status),
      }}
    >
      <View className="flex-row justify-between items-start mb-3">
        <View className="flex-1">
          <Text className="text-lg font-bold" style={{ color: Colors.dark }}>
            {order.quantity} bidones
          </Text>
          <Text className="text-sm" style={{ color: Colors.neutral[500] }}>
            {new Date(order.createdAt).toLocaleString('es-AR', {
              day: '2-digit',
              month: '2-digit',
              year: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
            })}
          </Text>
        </View>
        <Text className="font-bold" style={{ color: getStatusColor(order.status) }}>
          {getStatusText(order.status)}
        </Text>
      </View>

      <View className="gap-1">
        <Text style={{ color: Colors.neutral[700] }}>
          Cliente: {clientName}
        </Text>
        <Text style={{ color: Colors.neutral[700] }}>Repartidor: {repartidor}</Text>
        <Text style={{ color: Colors.neutral[700] }}>Domicilio: {order.address}</Text>
        {order.rejectionReason && (
          <Text style={{ color: Colors.status.rejected }}>
            Motivo: {order.rejectionReason}
          </Text>
        )}
      </View>
    </View>
  );
}

function UserCard({ user }: { user: User }) {
  return (
    <View className="rounded-lg p-4 mb-3" style={{ backgroundColor: "white" }}>
      <Text className="text-lg font-bold" style={{ color: Colors.dark }}>
        {user.name || "Sin nombre"}
      </Text>
      <Text style={{ color: Colors.neutral[600] }}>{user.identifier}</Text>
      {user.repartidor && (
        <Text className="mt-1" style={{ color: Colors.neutral[600] }}>
          Repartidor: {user.repartidor.name || user.repartidor.identifier}
        </Text>
      )}
    </View>
  );
}

export default function AdminDashboardScreen() {
  const router = useRouter();
  const { logout } = useAuth();
  const [activeTab, setActiveTab] = useState<ReportTab>("orders");
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [clientes, setClientes] = useState<User[]>([]);
  const [repartidores, setRepartidores] = useState<User[]>([]);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("TODOS");
  const [clientFilter, setClientFilter] = useState("");
  const [repartidorFilter, setRepartidorFilter] = useState("");

  // NUEVOS ESTADOS PARA LAS FECHAS (Guardamos objetos Date o null)
  const [dateFrom, setDateFrom] = useState<Date | null>(null);
  const [dateTo, setDateTo] = useState<Date | null>(null);

  // ESTADOS PARA CONTROLAR LOS PICKERS NATIVOS
  const [showPickerFrom, setShowPickerFrom] = useState(false);
  const [showPickerTo, setShowPickerTo] = useState(false);

  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const initialActiveTab = useRef(true);

  const sortedOrders = useMemo(
    () =>
      [...orders].sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      ),
    [orders]
  );

  const loadClientes = async (showLoader = false) => {
    if (showLoader) setIsLoading(true);
    try {
      const clientesList = await getAdminReportClientes();
      setClientes(clientesList);
    } catch (error) {
      console.warn("No se pudieron cargar clientes:", error);
    } finally {
      if (showLoader) setIsLoading(false);
      setIsRefreshing(false);
    }
  };

  const loadClientesQuick = async () => {
    setIsRefreshing(true);
    await loadClientes();
  };

  const loadRepartidores = async (showLoader = false) => {
    if (showLoader) setIsLoading(true);
    try {
      const repartidoresList = await getAdminReportRepartidores();
      setRepartidores(repartidoresList);
    } catch (error) {
      console.warn("No se pudieron cargar repartidores:", error);
    } finally {
      if (showLoader) setIsLoading(false);
      setIsRefreshing(false);
    }
  };

  const loadRepartidoresQuick = async () => {
    setIsRefreshing(true);
    await loadRepartidores();
  };

  // Función auxiliar para formatear la fecha a YYYY-MM-DD para la API de forma segura
  const formatDateToYYYYMMDD = (date: Date | null): string | undefined => {
    if (!date) return undefined;
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  // Función auxiliar para mostrar la fecha bonita en pantalla (DD/MM/YYYY)
  const formatDateDisplay = (date: Date | null, placeholder: string) => {
    if (!date) return placeholder;
    return date.toLocaleDateString('es-AR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  };

  const fetchOrders = async (
    overrides: Partial<{
      status: StatusFilter;
      clienteName?: string;
      repartidorName?: string;
      dateFrom?: string;
      dateTo?: string;
    }> = {},
    showLoader = false
  ) => {
    if (showLoader) setIsLoading(true);
    try {
      const filters = {
        status: (overrides.status ?? statusFilter) as any,
        clienteName:
          overrides.clienteName ?? (clientFilter.trim() || undefined),
        repartidorName:
          overrides.repartidorName ?? (repartidorFilter.trim() || undefined),
        dateFrom: overrides.dateFrom ?? formatDateToYYYYMMDD(dateFrom),
        dateTo: overrides.dateTo ?? formatDateToYYYYMMDD(dateTo),
      };

      const ordersList = await getAdminReportOrders(filters as any);
      setOrders(ordersList);
    } catch (error) {
      console.error("Error loading order report:", error);
      if (error instanceof ApiError) {
        console.error("Order report details:", {
          status: error.status,
          data: error.data,
        });
      }
      Alert.alert(
        "Error",
        error instanceof ApiError && error.data
          ? String((error.data as any).message || JSON.stringify(error.data))
          : "No pudimos cargar el reporte"
      );
    } finally {
      if (showLoader) setIsLoading(false);
      setIsRefreshing(false);
    }
  };

  const loadReport = (showLoader = false) => fetchOrders({}, showLoader);

  const refresh = async () => {
    setIsRefreshing(true);
    if (activeTab === "clientes") {
      await loadClientes();
    } else if (activeTab === "repartidores") {
      await loadRepartidores();
    } else {
      await fetchOrders({}, true);
    }
  };

  React.useEffect(() => {
    loadReport(true);
  }, []);

  React.useEffect(() => {
    if (initialActiveTab.current) {
      initialActiveTab.current = false;
      return;
    }

    if (activeTab === "clientes" && clientes.length === 0) {
      loadClientes(true);
    } else if (activeTab === "clientes" && clientes.length > 0) {
      loadClientesQuick();
    } else if (activeTab === "repartidores" && repartidores.length === 0) {
      loadRepartidores(true);
    } else if (activeTab === "repartidores" && repartidores.length > 0) {
      loadRepartidoresQuick();
    }
  }, [activeTab]);

  React.useEffect(() => {
    if (activeTab !== "orders") return;

    const timer = setTimeout(() => {
      setIsRefreshing(true);
      fetchOrders({}, false);
    }, 500);

    return () => clearTimeout(timer);
  }, [clientFilter, repartidorFilter]);

  const handleLogout = async () => {
    Alert.alert("Cerrar sesion", "Estas seguro de que deseas cerrar sesion?", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Cerrar sesion",
        style: "destructive",
        onPress: async () => {
          try {
            await logout();
            router.replace("/(auth)/login");
          } catch {
            Alert.alert("Error", "No pudimos cerrar sesion");
          }
        },
      },
    ]);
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

  const pendingCount = orders.filter((order) => isPending(order.status)).length;
  const deliveredCount = orders.filter((order) => isDelivered(order.status)).length;
  const rejectedCount = orders.filter(
    (order) => order.status === "RECHAZADO" || order.status === "rejected"
  ).length;

  return (
    <View className="flex-1" style={{ backgroundColor: Colors.light }}>
      <View className="p-4" style={{ backgroundColor: Colors.primary }}>
        <View className="flex-row justify-between items-center">
          <View>
            <Text className="text-white text-sm">Reporte general</Text>
            <Text 
              className={`text-2xl font-bold ${pendingCount <= 0 ? "text-gray-300" : "text-red-500"}`}
            >
              {pendingCount} pedidos pendientes
            </Text>
          </View>
          <View className="flex-row gap-2">
            <TouchableOpacity
              onPress={() => router.push("/(admin)/create-repartidor")}
              className="p-2 rounded-lg"
              style={{ backgroundColor: Colors.secondary }}
            >
              <Ionicons name="person-add" size={24} color="white" />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={handleLogout}
              className="p-2 rounded-lg"
              style={{ backgroundColor: Colors.neutral[800] }}
            >
              <Ionicons name="log-out" size={24} color="white" />
            </TouchableOpacity>
          </View>
        </View>

        <View className="flex-row gap-2 mt-4">
          <View className="flex-1">
            <Text className="text-white text-xs">Pendientes</Text>
            <Text className="text-white text-xl font-bold">{pendingCount}</Text>
          </View>
          <View className="flex-1">
            <Text className="text-white text-xs">Entregados</Text>
            <Text className="text-white text-xl font-bold">{deliveredCount}</Text>
          </View>
          <View className="flex-1">
            <Text className="text-white text-xs">Rechazados</Text>
            <Text className="text-white text-xl font-bold">{rejectedCount}</Text>
          </View>
        </View>
      </View>

      <View className="px-4 pt-4">
        <View className="flex-row gap-2 mb-4">
          {[
            { label: "Pedidos", value: "orders" as ReportTab },
            { label: "Clientes", value: "clientes" as ReportTab },
            { label: "Repartidores", value: "repartidores" as ReportTab },
          ].map((tab) => (
            <TouchableOpacity
              key={tab.value}
              onPress={() => setActiveTab(tab.value)}
              className="px-3 py-2 rounded-lg"
              style={{
                backgroundColor:
                  activeTab === tab.value ? Colors.primary : Colors.neutral[100],
              }}
            >
              <Text
                className="font-semibold"
                style={{
                  color: activeTab === tab.value ? "white" : Colors.dark,
                }}
              >
                {tab.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
        <View className="h-[1px] bg-gray-300 w-full mb-2" />

        {activeTab === "orders" && (
          <View className="mb-3">
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <View className="flex-row gap-2 mb-3">
                {statusOptions.map((option) => (
                  <TouchableOpacity
                    key={option.value}
                    onPress={() => {
                      setStatusFilter(option.value);
                      setIsRefreshing(true);
                      fetchOrders({ status: option.value }, false);
                    }}
                    className="px-3 py-2 rounded-lg"
                    style={{
                      backgroundColor:
                        statusFilter === option.value
                          ? Colors.primary
                          : Colors.neutral[100],
                    }}
                  >
                    <Text
                      className="font-semibold"
                      style={{
                        color:
                          statusFilter === option.value ? "white" : Colors.dark,
                      }}
                    >
                      {option.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </ScrollView>

            <View className="gap-2">
              <TextInput
                value={clientFilter}
                onChangeText={setClientFilter}
                placeholder="Filtrar por cliente"
                className="border rounded-lg px-3 py-2"
                style={{ borderColor: Colors.secondary, backgroundColor: "white" }}
              />
              <TextInput
                value={repartidorFilter}
                onChangeText={setRepartidorFilter}
                placeholder="Filtrar por repartidor"
                className="border rounded-lg px-3 py-2"
                style={{ borderColor: Colors.secondary, backgroundColor: "white" }}
              />

              {/* SECCIÓN DE FECHAS CON SELECTORES TÁCTILES (UI MEJORADA) */}
              <View className="flex-row gap-2">
                {/* Botón Fecha Desde */}
                <TouchableOpacity
                  onPress={() => setShowPickerFrom(true)}
                  className="flex-1 border rounded-lg px-3 py-2 flex-row justify-between items-center"
                  style={{ borderColor: Colors.secondary, backgroundColor: "white" }}
                >
                  <Text style={{ color: dateFrom ? Colors.dark : Colors.neutral[400] }}>
                    {formatDateDisplay(dateFrom, "Desde: -")}
                  </Text>
                  <Ionicons name="calendar-outline" size={18} color={Colors.neutral[500]} />
                </TouchableOpacity>

                {/* Botón Fecha Hasta */}
                <TouchableOpacity
                  onPress={() => setShowPickerTo(true)}
                  className="flex-1 border rounded-lg px-3 py-2 flex-row justify-between items-center"
                  style={{ borderColor: Colors.secondary, backgroundColor: "white" }}
                >
                  <Text style={{ color: dateTo ? Colors.dark : Colors.neutral[400] }}>
                    {formatDateDisplay(dateTo, "Hasta: -")}
                  </Text>
                  <Ionicons name="calendar-outline" size={18} color={Colors.neutral[500]} />
                </TouchableOpacity>
              </View>

              {/* Limpiar fechas (Opcional pero muy útil para UX) */}
              {(dateFrom || dateTo) && (
                <TouchableOpacity
                  onPress={() => {
                    setDateFrom(null);
                    setDateTo(null);
                    setIsRefreshing(true);
                    fetchOrders({ dateFrom: undefined, dateTo: undefined }, false);
                  }}
                  className="self-end py-1 px-2"
                >
                  <Text className="text-xs font-semibold" style={{ color: Colors.primary }}>
                    Limpiar fechas ✕
                  </Text>
                </TouchableOpacity>
              )}

              {/* RENDERIZADO DEL DATETIME PICKER NATIVO */}
              {showPickerFrom && (
                <DateTimePicker
                  value={dateFrom || new Date()}
                  mode="date"
                  display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                  onChange={(event, selectedDate) => {
                    setShowPickerFrom(false);
                    if (selectedDate) {
                      setDateFrom(selectedDate);
                    }
                  }}
                />
              )}

              {showPickerTo && (
                <DateTimePicker
                  value={dateTo || new Date()}
                  mode="date"
                  display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                  onChange={(event, selectedDate) => {
                    setShowPickerTo(false);
                    if (selectedDate) {
                      setDateTo(selectedDate);
                    }
                  }}
                />
              )}

              <TouchableOpacity
                onPress={() => {
                  setIsRefreshing(true);
                  fetchOrders({
                    dateFrom: formatDateToYYYYMMDD(dateFrom),
                    dateTo: formatDateToYYYYMMDD(dateTo),
                  }, false);
                }}
                className="py-3 rounded-lg items-center"
                style={{ backgroundColor: Colors.primary }}
              >
                <Text className="text-white font-bold">Aplicar fechas</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </View>

      {activeTab === "orders" && (
        <FlatList
          data={sortedOrders}
          keyExtractor={(item, index) => String(item.id ?? index)}
          renderItem={({ item }) => <ReportOrderCard order={item} />}
          contentContainerStyle={{ padding: 12, paddingBottom: 40 }}
          refreshControl={
            <RefreshControl refreshing={isRefreshing} onRefresh={refresh} />
          }
          ListEmptyComponent={
            <View className="items-center justify-center py-16">
              <Ionicons name="document-text-outline" size={56} color={Colors.neutral[300]} />
              <Text className="mt-4" style={{ color: Colors.neutral[600] }}>
                No hay pedidos para mostrar
              </Text>
            </View>
          }
        />
      )}

      {activeTab === "clientes" && (
        <FlatList
          data={clientes}
          keyExtractor={(item) => String(item.id ?? item.identifier)}
          renderItem={({ item }) => <UserCard user={item} />}
          contentContainerStyle={{ padding: 12, paddingBottom: 40 }}
          refreshControl={
            <RefreshControl refreshing={isRefreshing} onRefresh={refresh} />
          }
        />
      )}

      {activeTab === "repartidores" && (
        <FlatList
          data={repartidores}
          keyExtractor={(item) => String(item.id ?? item.identifier)}
          renderItem={({ item }) => <UserCard user={item} />}
          contentContainerStyle={{ padding: 12, paddingBottom: 40 }}
          refreshControl={
            <RefreshControl refreshing={isRefreshing} onRefresh={refresh} />
          }
        />
      )}
    </View>
  );
}