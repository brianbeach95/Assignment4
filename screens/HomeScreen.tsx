import { FlatList, View, StyleSheet, useWindowDimensions } from "react-native";
import Card from "../components/Card";
import { APPS } from "../data/dummy_data";
import type {NativeStackScreenProps} from "@react-navigation/native-stack";
import type {RootStackParamList} from "../navTypes"

type Props = NativeStackScreenProps<RootStackParamList, "Home">;

function HomeScreen({navigation}: Props) {
  const {width} = useWindowDimensions(); //get current screen width to calculate card sizes
  const cardWidth = (width - 40 - 48) / 2; //account for flatlist padding and card margins to fit two columns

  function renderAppItem(itemData: { item: (typeof APPS)[number] }) {

    //navigates to detail screen when clicking icon
    function pressHandler() {
      navigation.navigate("Detail", {
        appId: itemData.item.id,
      })
    }

    return (
      <Card
        width={cardWidth}
        title={itemData.item.title}
        icon={itemData.item.icon}
        color={itemData.item.color}
        onPress={pressHandler}
      />
    );
  }

  //displays apps in two column grid
    return (
    <View style={styles.container}>
        <FlatList
        data={APPS}
        keyExtractor={(item) => item.id}
        renderItem={renderAppItem}
        numColumns={2}
        contentContainerStyle={styles.grid}
        />
    </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F5F5F5",
    },
    grid: {
        padding: 20,
    }
});

export default HomeScreen;