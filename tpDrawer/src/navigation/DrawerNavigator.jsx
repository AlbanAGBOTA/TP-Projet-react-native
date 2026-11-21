import { createDrawerNavigator } from "@react-navigation/drawer";
import { ProfilScreen } from "../screens/ProfilScreen";
import TabNavigator from "./TabNavigator";
import { Ionicons } from "@expo/vector-icons";

// Permet de créer une navigation par tiroir (menu latéral)

const Drawer = createDrawerNavigator();
export default function DrawerNavigator() {
    return (
        <Drawer.Navigator initialRouteName="TechStore">
            <Drawer.Screen
                name="TechStore"
                component={TabNavigator}
                options={{
                    drawerIcon: ({ color, size }) => (
                        <Ionicons
                            name="home-outline"
                            size={size}
                            color={color}
                        />
                    ),
                }}
            />
            <Drawer.Screen
                name="Profil"
                component={ProfilScreen}
                options={{
                    drawerIcon: ({ color, size }) => (
                        <Ionicons
                            name="person-outline"
                            size={size}
                            color={color}
                        />
                    ),
                }}
            />
        </Drawer.Navigator>
    );
}
