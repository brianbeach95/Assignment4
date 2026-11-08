import { View, Text, StyleSheet } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";

import type { RootStackParamList } from "../navTypes";
import { APPS } from "../data/dummy_data";
import { useLayoutEffect } from "react";

type Props = NativeStackScreenProps<RootStackParamList, "Detail">;

function DetailScreen({route, navigation}: Props) {
  //find app using id passed in navigation
  const appId = route.params.appId;
  const selectedApp = APPS.find((app) => app.id === appId);
  //updates nav header to show correct app name
  useLayoutEffect(() => {
        navigation.setOptions({
            title: selectedApp?.title ?? "Detail",
        });
    }, [navigation, selectedApp]);

  return (
    <View style={styles.container}>
        <Text style={styles.message}>
            {selectedApp?.message}
        </Text>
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