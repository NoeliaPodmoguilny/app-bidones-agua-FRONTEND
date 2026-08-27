import AsyncStorage from "@react-native-async-storage/async-storage";
import Constants from "expo-constants";
import * as Device from "expo-device";
import * as Notifications from "expo-notifications";
import { Platform } from "react-native";
import { EXPO_PROJECT_ID, STORAGE_KEYS } from "@/utils/constants";

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

function isValidProjectId(projectId: string | undefined | null) {
  return Boolean(projectId && UUID_REGEX.test(projectId));
}

function getProjectId() {
  const projectIds = [
    EXPO_PROJECT_ID,
    Constants.easConfig?.projectId,
    Constants.expoConfig?.extra?.eas?.projectId,
  ];

  return projectIds.find(isValidProjectId);
}

export async function registerForPushNotificationsAsync() {
  if (Platform.OS === "web") {
    return null;
  }

  if (!Device.isDevice) {
    console.warn("Las notificaciones push requieren un dispositivo fisico.");
    return null;
  }

  if (Platform.OS === "android") {
    await Notifications.setNotificationChannelAsync("default", {
      name: "default",
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: "#0066CC",
    });
  }

  const existingPermission = await Notifications.getPermissionsAsync();
  let finalStatus = existingPermission.status;

  if (finalStatus !== "granted") {
    const requestedPermission = await Notifications.requestPermissionsAsync();
    finalStatus = requestedPermission.status;
  }

  if (finalStatus !== "granted") {
    return null;
  }

  const projectId = getProjectId();

  if (!projectId) {
    console.warn(
      "No se pudo obtener el projectId de Expo"
    );
    return null;
  }

  const tokenResponse = await Notifications.getExpoPushTokenAsync(
    { projectId }
  );
  const pushToken = tokenResponse.data;

  await AsyncStorage.setItem(STORAGE_KEYS.pushToken, pushToken);

  return pushToken;
}
