import { View, Text, StyleSheet } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";

import type { RootStackParamList } from "../navTypes";
import { APPS } from "../data/dummy_data";
import { useLayoutEffect } from "react";

import * as Notifications from "expo-notifications";
import { Alert, Button, Platform } from "react-native";

type Props = NativeStackScreenProps<RootStackParamList, "Detail">;

function DetailScreen({ route, navigation }: Props) {
  //find app using id passed in navigation
  const appId = route.params.appId;
  const selectedApp = APPS.find((app) => app.id === appId);
  //updates nav header to show correct app name
  useLayoutEffect(() => {
    navigation.setOptions({
      title: selectedApp?.title ?? "Detail",
    });
  }, [navigation, selectedApp]);

  async function requestNotificationPermissions() {
    // if (Platform.OS === "android") {
    //   await Notifications.setNotificationChannelAsync("default", {
    //     name: "Default",
    //     importance: Notifications.AndroidImportance.MAX,
    //   });
    // }

    const { status } = await Notifications.requestPermissionsAsync();

    if (status !== "granted") {
      Alert.alert("Notification permission was not granted.");
      return false;
    }

    return true;
  }

  async function scheduleNotification() {
  const hasPermission = await requestNotificationPermissions();

  if (!hasPermission) {
    return;
  }

  await Notifications.scheduleNotificationAsync({
    content: {
      title: selectedApp?.title ?? "App Notification",
      body: selectedApp?.message ?? "This is a local notification.",
      sound: true,
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
      seconds: 5,
      // channelId: "default",
    },
  });
}

  return (
  <View style={styles.container}>
    <Text style={styles.message}>
      {selectedApp?.message}
    </Text>

    <View style={{ marginTop: 20 }}>
      <Button
        title="Schedule Notification"
        onPress={scheduleNotification}
      />
    </View>
  </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    padding: 24,
    justifyContent: "center",
    alignItems: "center",
  },
  message: {
    fontSize: 22,
    fontWeight: "500",
    textAlign: "center",
    color: "#333333",
  },
});

export default DetailScreen;
