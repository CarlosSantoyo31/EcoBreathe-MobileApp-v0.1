import { useNavigation } from "@react-navigation/native";
import { useFonts } from "expo-font";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function LogOut() {
   const navigation = useNavigation();

   const [fontsLoaded] = useFonts({
      Raleway: require("../../assets/fonts/Raleway-Regular.ttf"),
      RalewaySemiBold: require("../../assets/fonts/Raleway-SemiBold.ttf"),
      RalewayBold: require("../../assets/fonts/Raleway-Bold.ttf"),
      Sensations: require("../../assets/fonts/Sansation-Regular.ttf"),
   });

   if (!fontsLoaded) {
      return null;
   }

   return (
      <SafeAreaView style={styles.mainContainer}>
         <View style={styles.container}>
            <Image
               source={require("../../assets/images/logo.png")}
               style={styles.logo}
            />

            <Text style={styles.title}>EcoBreathe</Text>
            <Text style={styles.subtitle}>
               Monitorea y controla la calidad del aire en tiempo real.
            </Text>

            <Pressable
               style={styles.button}
               onPress={() => navigation.navigate("home")}
            >
               <Text style={styles.buttonText}>Iniciar Filtro</Text>
            </Pressable>

            <Text style={styles.footer}>v1.0 • EcoBreathe</Text>
         </View>
      </SafeAreaView>
   );
}

const styles = StyleSheet.create({
   mainContainer: {
      flex: 1,
      backgroundColor: "#eeeeee",
   },
   container: {
      flex: 1,
      justifyContent: "space-around",
      alignItems: "center",
      paddingVertical: 60,
   },
   logo: {
      width: 120,
      height: 120,
      resizeMode: "contain",
   },
   title: {
      color: "green",
      fontSize: 36,
      fontFamily: "RalewaySemiBold",
      textAlign: "center",
   },
   subtitle: {
      fontSize: 20,
      textAlign: "center",
      fontFamily: "Raleway",
      color: "#444",
      width: "80%",
   },

   button: {
      backgroundColor: "#0B6D34",
      borderRadius: 8,
      padding: 18,
      width: "80%",
   },

   buttonText: {
      color: "white",
      fontFamily: "RalewayBold",
      textAlign: "center",
      fontSize: 18,
   },

   footer: {
      fontSize: 16,
      color: "#666",
   },
});
