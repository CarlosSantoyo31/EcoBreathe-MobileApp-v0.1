import { useNavigation } from "@react-navigation/native";
import axios from "axios";
import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeStack() {
   const navigation = useNavigation();

   const [data, setData] = useState({ "1er_sens": 0, "2do_sens": 0 });
   const [difference, setDifference] = useState();

   useEffect(() => {
      const gettingData = async () => {
         try {
            const res = await axios.get("http://192.168.1.50");
            setData(res.data);
            setDifference(res.data["1er_sens"] - res.data["2do_sens"]);
            setTimeout(gettingData, 15000); // próxima petición
         } catch (error) {
            console.log("Error de conexión, reintentando en 2s", error.message);
            setTimeout(gettingData, 2000); // reintento si falla
         }
      };

      gettingData(); // iniciar loop
   }, []); // array vacío: solo se ejecuta al montar

   return (
      <SafeAreaView style={styles.mainContainer}>
         <StatusBar style="dark" />

         <ScrollView
            contentContainerStyle={{
               flex: 1,
               justifyContent: "space-between",
            }}
         >
            <Text style={styles.title}>EcoBreathe</Text>

            <View style={styles.sensorMainContainer}>
               <View style={styles.sensorContainer}>
                  <Text style={styles.sensorText}>Sensor Entrante: </Text>
                  <Text style={[styles.sensorNumber, { color: "#FF5151" }]}>
                     {data["1er_sens"]}%
                  </Text>
               </View>

               <View style={styles.sensorContainer}>
                  <Text style={styles.sensorText}>Sensor Saliente: </Text>
                  <Text style={[styles.sensorNumber, { color: "#2791E5" }]}>
                     {data["2do_sens"]}%
                  </Text>
               </View>

               <View style={styles.sensorContainer}>
                  <Text style={styles.sensorText}>Diferencia: </Text>
                  <Text style={[styles.sensorNumber, { color: "#168B47" }]}>
                     {difference}%
                  </Text>
               </View>
            </View>

            <View style={styles.buttonContainer}>
               <Pressable
                  style={styles.button}
                  onPress={() => navigation.navigate("logout")}
               >
                  <Text style={styles.buttonText}> Apagar Filtro </Text>
               </Pressable>
            </View>
         </ScrollView>
      </SafeAreaView>
   );
}

const styles = StyleSheet.create({
   mainContainer: {
      flex: 1,
      backgroundColor: "#eeeeee",
   },

   title: {
      color: "green",
      fontSize: 36,
      textAlign: "center",
      fontFamily: "RalewaySemiBold",
      marginVertical: 20,
   },

   sensorMainContainer: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      paddingVertical: 20,
      width: "100%",
   },

   sensorContainer: {
      marginVertical: 10,
      alignItems: "center",
   },

   sensorText: {
      textAlign: "center",
      fontSize: 20,
      fontFamily: "Raleway",
      color: "#5B5050",
   },

   sensorNumber: {
      textAlign: "center",
      fontSize: 128,
      fontFamily: "Sensations",
   },

   buttonContainer: {
      alignItems: "center",
   },

   button: {
      backgroundColor: "#C00D10",
      borderRadius: 8,
      padding: 20,
      width: "90%",
   },

   buttonText: {
      color: "white",
      fontFamily: "RalewaySemiBold",
      textAlign: "center",
   },
});
