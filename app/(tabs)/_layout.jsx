import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeStack from "./home";
import LogOut from "./start";

const Stack = createNativeStackNavigator();

export default function Navigation() {
    return (
        <Stack.Navigator screenOptions={{
            headerShown: false
        }}>
            <Stack.Screen name="logout" component={LogOut}  />
            <Stack.Screen name="home" component={HomeStack}  />
        </Stack.Navigator>
    )
}