import { View, Text, Pressable, StyleSheet, Image } from "react-native";
// import { Ionicons } from "@expo/vector-icons";
import type { ImageSourcePropType } from "react-native";


interface Props {
  width: number;
  title: string;
  icon: ImageSourcePropType;
  color: string;
  onPress: () => void;
}

//reusable card componenet that displays app icon and title
//displays icons located under assets\icons
function Card({ width, title, icon, color, onPress }: Props) {
    
  return (
    <View style={[{width}, styles.grid]}>
      <Pressable
        android_ripple={{ color: "#ccc" }} //effect on press
        style={({ pressed }) => [
            styles.button,
            pressed ? styles.buttonPressed : null,
        ]}
        onPress={onPress}
        >
        <View style={[styles.icons, { backgroundColor: color }]}>
            <Image
            source={icon}
            style={styles.iconImage} 
            resizeMode="contain"
            />
        </View>
        <Text style={styles.title}>{title}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({

    grid: {
        // flex: 1,
        // width: "44%",
        margin: 12,
        height: 150,
        backgroundColor: "#FFFFFF",
        borderRadius: 12,
        elevation: 2,
    },
    title: {
        textAlign: "center",
        fontSize: 16,
        marginTop: 12,
    },
    button: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    icons: {
        width: 85, 
        height: 85,
        justifyContent: "center",
        alignItems: "center",
        borderRadius: 15
    },
    iconImage: {
        tintColor: "white",
        width: 40,
        height: 40,
    },
    buttonPressed: {
        opacity: 0.5,
    },

})

export default Card;